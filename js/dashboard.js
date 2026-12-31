function initAdminTheme() {
  const saved = localStorage.getItem('balagh-theme') || 'light';
  document.documentElement.dataset.theme = saved;
  const sync = () => document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.textContent = document.documentElement.dataset.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي';
    button.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
  });
  sync();
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('balagh-theme', next);
    sync();
  }));
}

// ============================================================================
// BALAGH | بَلاغ — Dashboard Analytics, Reports Table, CSV Export & Messages
// ============================================================================

import {
  REPORT_CATEGORIES,
  REPORT_STATUSES,
  buildReportsCsv,
  computeDashboardMetrics,
  downloadCsvFile,
  escapeHtml,
  formatDateTime,
  getCategoryIconSvg,
  isReportOverdue,
  renderStatusBadgeHtml,
} from './app.js';
import { requireAdminSession, signOutAdmin } from './auth.js';
import { applyLanguage, getDict, getLanguage, toggleLanguage } from './i18n.js';
import { getSupabaseClient } from './supabase.js';

const BUCKET_NAME = 'report-attachments';

function initAdminChrome(profile, onLangChange) {
  initAdminTheme();
  applyLanguage(getLanguage());

  const nameEl = document.getElementById('admin-profile-name');
  const emailEl = document.getElementById('admin-profile-email');
  if (nameEl) nameEl.textContent = profile.full_name;
  if (emailEl) emailEl.textContent = profile.email;

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => toggleLanguage(() => onLangChange?.()));
  });

  document.getElementById('admin-signout-btn')?.addEventListener('click', () => signOutAdmin());

  const sidebar = document.getElementById('admin-sidebar');
  const backdrop = document.getElementById('admin-sidebar-backdrop');
  const openBtn = document.getElementById('admin-mobile-menu-btn');
  const closeBtn = document.getElementById('admin-sidebar-close');

  const toggleSidebar = (open) => {
    sidebar?.classList.toggle('open', open);
    backdrop?.classList.toggle('open', open);
  };

  openBtn?.addEventListener('click', () => toggleSidebar(true));
  closeBtn?.addEventListener('click', () => toggleSidebar(false));
  backdrop?.addEventListener('click', () => toggleSidebar(false));
}

async function initDashboardPage() {
  const session = await requireAdminSession();
  if (!session) return;

  const supabase = getSupabaseClient();
  let allReports = [];
  let allMessages = [];
  let activeTab = 'overview';
  let pendingDeleteReport = null;

  const refreshAllViews = () => {
    populateFilterSelects();
    renderOverview();
    renderReportsTable();
    renderMessages();
  };

  initAdminChrome(session.profile, refreshAllViews);

  // Tab navigation
  const switchTab = (tabName) => {
    activeTab = tabName;
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabName);
    });
    document.querySelectorAll('[data-admin-panel]').forEach((panel) => {
      panel.classList.toggle('hidden', panel.dataset.adminPanel !== tabName);
    });
    document.getElementById('admin-sidebar')?.classList.remove('open');
    document.getElementById('admin-sidebar-backdrop')?.classList.remove('open');
  };

  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.adminTab));
  });

  document.getElementById('overview-view-all-btn')?.addEventListener('click', () => {
    switchTab('reports');
  });

  // Load initial tab from hash if provided (#reports or #messages)
  const hashTab = window.location.hash.replace('#', '');
  if (['overview', 'reports', 'messages'].includes(hashTab)) {
    switchTab(hashTab);
  }

  function populateFilterSelects() {
    const dict = getDict();
    const catSelect = document.getElementById('filter-category');
    const stSelect = document.getElementById('filter-status');

    if (catSelect) {
      const current = catSelect.value || 'all';
      catSelect.innerHTML =
        `<option value="all">${escapeHtml(dict.admin.allCategories)}</option>` +
        REPORT_CATEGORIES.map(
          (cat) =>
            `<option value="${cat}" ${current === cat ? 'selected' : ''}>${escapeHtml(
              dict.categories[cat].label,
            )}</option>`,
        ).join('');
    }

    if (stSelect) {
      const current = stSelect.value || 'all';
      stSelect.innerHTML =
        `<option value="all">${escapeHtml(dict.admin.allStatuses)}</option>` +
        REPORT_STATUSES.map(
          (st) =>
            `<option value="${st}" ${current === st ? 'selected' : ''}>${escapeHtml(
              dict.statuses[st],
            )}</option>`,
        ).join('');
    }
  }

  function getFilteredReports() {
    const q = (document.getElementById('filter-search')?.value || '').trim().toLowerCase();
    const cat = document.getElementById('filter-category')?.value || 'all';
    const status = document.getElementById('filter-status')?.value || 'all';
    const dateFrom = document.getElementById('filter-date-from')?.value || '';
    const dateTo = document.getElementById('filter-date-to')?.value || '';
    const sortBy = document.getElementById('filter-sort')?.value || 'newest';

    const fromMs = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
    const toMs = dateTo ? new Date(`${dateTo}T23:59:59.999`).getTime() : null;

    const list = allReports.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (status !== 'all' && r.status !== status) return false;

      const createdMs = new Date(r.created_at).getTime();
      if (fromMs !== null && createdMs < fromMs) return false;
      if (toMs !== null && createdMs > toMs) return false;

      if (q) {
        const hay = [r.reference_number, r.full_name, r.phone, r.location, r.assigned_to || '']
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return new Date(b.created_at) - new Date(a.created_at);
    });

    return list;
  }

  function renderOverview() {
    const dict = getDict();
    const lang = getLanguage();
    const metrics = computeDashboardMetrics(allReports, lang);

    document.getElementById('kpi-total').textContent = String(metrics.total);
    document.getElementById('kpi-new').textContent = String(metrics.newCount);
    document.getElementById('kpi-in-progress').textContent = String(metrics.inProgressCount);
    document.getElementById('kpi-completed').textContent = String(metrics.completedCount);
    document.getElementById('kpi-overdue').textContent = String(metrics.overdueCount);

    document.getElementById('stat-resolution-rate').textContent = `${metrics.resolutionRatePct}%`;
    document.getElementById('stat-avg-time').textContent =
      metrics.avgResolutionHours !== null
        ? `${metrics.avgResolutionHours} ${dict.admin.hoursUnit}`
        : '—';
    document.getElementById('stat-under-review').textContent = String(metrics.underReviewCount);
    document.getElementById('stat-rejected').textContent = String(metrics.rejectedCount);
    document.getElementById('stat-completed').textContent = String(metrics.completedCount);

    // Monthly Chart
    const chartEl = document.getElementById('monthly-chart');
    if (chartEl) {
      if (metrics.total === 0) {
        chartEl.innerHTML = `<p style="padding:2.5rem;text-align:center;color:var(--color-text-subtle);font-size:.9rem;">${escapeHtml(
          dict.admin.noData,
        )}</p>`;
      } else {
        const maxCount = Math.max(1, ...metrics.monthlySeries.map((p) => p.count));
        chartEl.innerHTML = `<div class="chart-bars">${metrics.monthlySeries
          .map((p) => {
            const pct = Math.round((p.count / maxCount) * 100);
            const h = p.count === 0 ? '4px' : `${Math.max(10, pct)}%`;
            const op = p.count === 0 ? '0.25' : '1';
            return `
              <div class="chart-col">
                <span style="font-size:.75rem;font-weight:700;color:var(--color-primary);">${p.count}</span>
                <div class="chart-bar-wrap">
                  <div class="chart-bar" style="height:${h};opacity:${op};"></div>
                </div>
                <span style="font-size:.7rem;color:var(--color-text-subtle);">${escapeHtml(
                  p.label,
                )}</span>
              </div>`;
          })
          .join('')}</div>`;
      }
    }

    // By Category
    const catEl = document.getElementById('category-breakdown');
    if (catEl) {
      catEl.innerHTML = metrics.byCategory
        .map(
          (item) => `
          <div style="margin-bottom:.85rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:.8rem;font-weight:600;">
              <span style="display:inline-flex;align-items:center;gap:.45rem;color:var(--color-primary);">
                <span style="color:var(--color-secondary);display:inline-flex;">${getCategoryIconSvg(
                  item.category,
                )}</span>
                ${escapeHtml(dict.categories[item.category].label)}
              </span>
              <span style="color:var(--color-text-muted);">${item.count} (${item.percentage}%)</span>
            </div>
            <div class="cat-progress-track">
              <div class="cat-progress-fill" style="width:${item.percentage}%;"></div>
            </div>
          </div>`,
        )
        .join('');
    }

    // Recent Reports
    const recentEl = document.getElementById('recent-reports-list');
    if (recentEl) {
      const recent = allReports.slice(0, 6);
      if (recent.length === 0) {
        recentEl.innerHTML = `<p style="padding:2.5rem;text-align:center;color:var(--color-text-subtle);font-size:.9rem;">${escapeHtml(
          dict.admin.noData,
        )}</p>`;
      } else {
        recentEl.innerHTML = recent
          .map((r) => {
            const overdue = isReportOverdue(r);
            return `
              <a href="report-details.html?id=${encodeURIComponent(r.id)}"
                 style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem 0;border-bottom:1px solid var(--color-border);">
                <div style="min-width:0;">
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;margin-bottom:.25rem;">
                    <span dir="ltr" style="font-family:monospace;font-size:.78rem;font-weight:700;color:var(--color-secondary);">${escapeHtml(
                      r.reference_number,
                    )}</span>
                    ${renderStatusBadgeHtml(r.status)}
                    ${
                      overdue
                        ? `<span class="overdue-badge">${escapeHtml(dict.admin.overdueTag)}</span>`
                        : ''
                    }
                  </div>
                  <p style="font-size:.9rem;font-weight:700;color:var(--color-primary);">${escapeHtml(
                    dict.categories[r.category].label,
                  )} — ${escapeHtml(r.location)}</p>
                  <p style="font-size:.78rem;color:var(--color-text-subtle);">${escapeHtml(
                    r.full_name,
                  )} • ${escapeHtml(formatDateTime(r.created_at, lang))}</p>
                </div>
              </a>`;
          })
          .join('');
      }
    }
  }

  function renderReportsTable() {
    const dict = getDict();
    const lang = getLanguage();
    const filtered = getFilteredReports();

    const countEl = document.getElementById('reports-showing-count');
    if (countEl) {
      countEl.textContent = dict.admin.showingCount
        .replace('{count}', String(filtered.length))
        .replace('{total}', String(allReports.length));
    }

    const exportBtn = document.getElementById('export-csv-btn');
    if (exportBtn) exportBtn.disabled = filtered.length === 0;

    const tbody = document.getElementById('reports-table-body');
    const mobileCards = document.getElementById('reports-mobile-cards');
    const emptyBox = document.getElementById('reports-empty-state');
    const tableCard = document.getElementById('reports-table-card');

    if (filtered.length === 0) {
      emptyBox?.classList.remove('hidden');
      tableCard?.classList.add('hidden');
      return;
    }

    emptyBox?.classList.add('hidden');
    tableCard?.classList.remove('hidden');

    if (tbody) {
      tbody.innerHTML = filtered
        .map((r) => {
          const overdue = isReportOverdue(r);
          return `
            <tr>
              <td>
                <a href="report-details.html?id=${encodeURIComponent(
                  r.id,
                )}" dir="ltr" style="font-family:monospace;font-size:.78rem;font-weight:700;color:var(--color-secondary);">
                  ${escapeHtml(r.reference_number)}
                </a>
                ${
                  overdue
                    ? `<div style="margin-top:.3rem;"><span class="overdue-badge">${escapeHtml(
                        dict.admin.overdueTag,
                      )}</span></div>`
                    : ''
                }
              </td>
              <td>
                <div style="font-weight:600;color:var(--color-primary);">${escapeHtml(
                  r.full_name,
                )}</div>
                <div dir="ltr" style="font-size:.76rem;color:var(--color-text-subtle);">${escapeHtml(
                  r.phone,
                )}</div>
              </td>
              <td>${escapeHtml(dict.categories[r.category].label)}</td>
              <td style="max-width:190px;">${escapeHtml(r.location)}</td>
              <td>${renderStatusBadgeHtml(r.status)}</td>
              <td style="font-size:.8rem;color:var(--color-text-muted);">${escapeHtml(
                r.assigned_to || dict.admin.unassigned,
              )}</td>
              <td style="font-size:.78rem;color:var(--color-text-subtle);white-space:nowrap;">${escapeHtml(
                formatDateTime(r.created_at, lang),
              )}</td>
              <td style="text-align:end;white-space:nowrap;">
                <a class="btn btn-outline btn-sm" href="report-details.html?id=${encodeURIComponent(
                  r.id,
                )}">${escapeHtml(dict.admin.openDetails)}</a>
                <button type="button" class="btn btn-ghost btn-sm" data-delete-id="${escapeHtml(
                  r.id,
                )}" style="color:#E11D48;">${escapeHtml(dict.admin.deleteButton)}</button>
              </td>
            </tr>`;
        })
        .join('');
    }

    if (mobileCards) {
      mobileCards.innerHTML = filtered
        .map((r) => {
          const overdue = isReportOverdue(r);
          return `
            <div class="mobile-report-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem;">
                <div>
                  <div dir="ltr" style="font-family:monospace;font-size:.78rem;font-weight:700;color:var(--color-secondary);">${escapeHtml(
                    r.reference_number,
                  )}</div>
                  <div style="font-weight:700;color:var(--color-primary);">${escapeHtml(
                    r.full_name,
                  )}</div>
                </div>
                ${renderStatusBadgeHtml(r.status)}
              </div>
              <div style="font-size:.82rem;color:var(--color-text-muted);">
                <div>${escapeHtml(dict.categories[r.category].label)} • ${escapeHtml(
                  r.location,
                )}</div>
                <div>${escapeHtml(formatDateTime(r.created_at, lang))}</div>
                ${
                  overdue
                    ? `<span class="overdue-badge" style="margin-top:.25rem;">${escapeHtml(
                        dict.admin.overdueTag,
                      )}</span>`
                    : ''
                }
              </div>
              <div style="display:flex;gap:.5rem;">
                <a class="btn btn-outline btn-sm" style="flex:1;" href="report-details.html?id=${encodeURIComponent(
                  r.id,
                )}">${escapeHtml(dict.admin.openDetails)}</a>
                <button type="button" class="btn btn-ghost btn-sm" data-delete-id="${escapeHtml(
                  r.id,
                )}" style="color:#E11D48;">${escapeHtml(dict.admin.deleteButton)}</button>
              </div>
            </div>`;
        })
        .join('');
    }

    // Bind delete buttons
    document.querySelectorAll('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = allReports.find((item) => item.id === btn.dataset.deleteId);
        if (!target) return;
        pendingDeleteReport = target;
        const bodyEl = document.getElementById('delete-modal-body');
        if (bodyEl) {
          bodyEl.textContent = getDict().admin.deleteConfirmBody.replace(
            '{ref}',
            target.reference_number,
          );
        }
        document.getElementById('delete-modal')?.classList.remove('hidden');
      });
    });
  }

  function renderMessages() {
    const dict = getDict();
    const lang = getLanguage();
    const listEl = document.getElementById('messages-list');
    if (!listEl) return;

    if (allMessages.length === 0) {
      listEl.innerHTML = `<div class="card"><div class="card-body" style="text-align:center;padding:3rem;color:var(--color-text-subtle);">${escapeHtml(
        dict.admin.messagesEmpty,
      )}</div></div>`;
      return;
    }

    const statusMap = {
      unread: { cls: 'status-new', label: dict.admin.msgUnread },
      read: { cls: 'status-resolved', label: dict.admin.msgRead },
      archived: { cls: 'status-under_review', label: dict.admin.msgArchived },
    };

    listEl.innerHTML = allMessages
      .map((m) => {
        const st = statusMap[m.status] || statusMap.unread;
        return `
          <div class="card">
            <div class="card-body" style="display:flex;flex-direction:column;gap:.85rem;">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:.75rem;align-items:flex-start;">
                <div>
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;">
                    <h3 style="font-size:1rem;font-weight:700;color:var(--color-primary);">${escapeHtml(
                      m.subject,
                    )}</h3>
                    <span class="badge ${st.cls}">${escapeHtml(st.label)}</span>
                  </div>
                  <p style="font-size:.78rem;color:var(--color-text-subtle);margin-top:.2rem;">${escapeHtml(
                    m.full_name,
                  )} • ${escapeHtml(formatDateTime(m.created_at, lang))}</p>
                </div>
                <div style="display:flex;gap:.45rem;">
                  ${
                    m.status === 'unread'
                      ? `<button type="button" class="btn btn-outline btn-sm" data-msg-action="read" data-msg-id="${escapeHtml(
                          m.id,
                        )}">${escapeHtml(dict.admin.markRead)}</button>`
                      : ''
                  }
                  ${
                    m.status !== 'archived'
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-msg-action="archived" data-msg-id="${escapeHtml(
                          m.id,
                        )}">${escapeHtml(dict.admin.archive)}</button>`
                      : ''
                  }
                </div>
              </div>
              <p style="font-size:.9rem;white-space:pre-wrap;color:var(--color-text);">${escapeHtml(
                m.message,
              )}</p>
              <div style="display:flex;flex-wrap:wrap;gap:1rem;font-size:.8rem;color:var(--color-text-muted);border-top:1px solid var(--color-border);padding-top:.65rem;">
                <a dir="ltr" href="mailto:${escapeHtml(m.email)}">${escapeHtml(m.email)}</a>
                ${
                  m.phone
                    ? `<a dir="ltr" href="tel:${escapeHtml(m.phone)}">${escapeHtml(m.phone)}</a>`
                    : ''
                }
              </div>
            </div>
          </div>`;
      })
      .join('');

    listEl.querySelectorAll('[data-msg-action]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.msgId;
        const status = btn.dataset.msgAction;
        const { error } = await supabase
          .from('contact_messages')
          .update({ status })
          .eq('id', id);
        if (!error) {
          allMessages = allMessages.map((m) => (m.id === id ? { ...m, status } : m));
          renderMessages();
        }
      });
    });
  }

  async function loadDashboardData() {
    const loader = document.getElementById('dashboard-loader');
    const errorBox = document.getElementById('dashboard-error');
    loader?.classList.remove('hidden');
    errorBox?.classList.add('hidden');

    try {
      const [reportsRes, messagesRes] = await Promise.all([
        supabase.from('reports').select('*').order('created_at', { ascending: false }),
        supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
      ]);

      if (reportsRes.error) throw reportsRes.error;
      if (messagesRes.error) throw messagesRes.error;

      allReports = reportsRes.data || [];
      allMessages = messagesRes.data || [];
      refreshAllViews();
    } catch {
      const msgEl = document.getElementById('dashboard-error-msg');
      if (msgEl) msgEl.textContent = getDict().reportForm.genericError;
      errorBox?.classList.remove('hidden');
    } finally {
      loader?.classList.add('hidden');
      switchTab(activeTab);
    }
  }

  // Filter & Export listeners
  ['filter-search', 'filter-category', 'filter-status', 'filter-date-from', 'filter-date-to', 'filter-sort'].forEach(
    (id) => {
      document.getElementById(id)?.addEventListener('input', renderReportsTable);
      document.getElementById(id)?.addEventListener('change', renderReportsTable);
    },
  );

  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
    ['filter-search', 'filter-date-from', 'filter-date-to'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const cat = document.getElementById('filter-category');
    const st = document.getElementById('filter-status');
    const sort = document.getElementById('filter-sort');
    if (cat) cat.value = 'all';
    if (st) st.value = 'all';
    if (sort) sort.value = 'newest';
    renderReportsTable();
  });

  document.getElementById('export-csv-btn')?.addEventListener('click', () => {
    const dict = getDict();
    const filtered = getFilteredReports();
    const headers = [
      dict.admin.colReference,
      dict.admin.colReporter,
      dict.reportForm.phoneLabel,
      dict.footer.emailLabel,
      dict.admin.colCategory,
      dict.admin.colLocation,
      dict.admin.colStatus,
      dict.admin.colAssignedTo,
      dict.admin.colSubmitted,
      'Updated At',
      dict.reportForm.descriptionLabel,
    ];
    const csv = buildReportsCsv(
      filtered,
      headers,
      (cat) => dict.categories[cat].label,
      (st) => dict.statuses[st],
    );
    downloadCsvFile(csv, `balagh-reports-${new Date().toISOString().slice(0, 10)}.csv`);
  });

  document.getElementById('refresh-data-btn')?.addEventListener('click', loadDashboardData);

  // Delete modal handlers
  const closeModal = () => {
    pendingDeleteReport = null;
    document.getElementById('delete-modal')?.classList.add('hidden');
  };

  document.getElementById('cancel-delete-btn')?.addEventListener('click', closeModal);
  document.getElementById('confirm-delete-btn')?.addEventListener('click', async () => {
    if (!pendingDeleteReport) return;
    const confirmBtn = document.getElementById('confirm-delete-btn');
    confirmBtn.disabled = true;
    try {
      if (pendingDeleteReport.image_path) {
        await supabase.storage.from(BUCKET_NAME).remove([pendingDeleteReport.image_path]);
      }
      const { error } = await supabase
        .from('reports')
        .delete()
        .eq('id', pendingDeleteReport.id);
      if (error) throw error;

      allReports = allReports.filter((r) => r.id !== pendingDeleteReport.id);
      closeModal();
      refreshAllViews();
    } catch {
      closeModal();
      const msgEl = document.getElementById('dashboard-error-msg');
      if (msgEl) msgEl.textContent = getDict().reportForm.genericError;
      document.getElementById('dashboard-error')?.classList.remove('hidden');
    } finally {
      confirmBtn.disabled = false;
    }
  });

  populateFilterSelects();
  await loadDashboardData();
}

if (typeof document !== 'undefined' && document.body?.dataset.page === 'admin-dashboard') {
  initDashboardPage();
}
