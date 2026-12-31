// ============================================================================
// BALAGH | بَلاغ — Report Details, Signed Image URL, Notes & Audit Trail (ES6+)
// ============================================================================

import {
  REPORT_STATUSES,
  escapeHtml,
  formatDateTime,
  isReportOverdue,
  renderStatusBadgeHtml,
  sanitizeText,
} from './app.js';
import { requireAdminSession, signOutAdmin } from './auth.js';
import { applyLanguage, getDict, getLanguage, toggleLanguage } from './i18n.js';
import { getSupabaseClient } from './supabase.js';

const BUCKET_NAME = 'report-attachments';

async function initReportDetailsPage() {
  const session = await requireAdminSession();
  if (!session) return;

  const supabase = getSupabaseClient();
  const params = new URLSearchParams(window.location.search);
  const reportId = params.get('id');

  let report = null;
  let notes = [];
  let activity = [];
  let signedUrl = null;

  const renderAll = () => {
    const dict = getDict();
    const lang = getLanguage();

    if (!report) return;

    document.getElementById('detail-ref-number').textContent = report.reference_number;
    document.getElementById('detail-status-badge').innerHTML = renderStatusBadgeHtml(report.status);
    document
      .getElementById('detail-overdue-badge')
      ?.classList.toggle('hidden', !isReportOverdue(report));

    document.getElementById('detail-category').textContent = dict.categories[report.category].label;
    document.getElementById('detail-location').textContent = report.location;
    document.getElementById('detail-created').textContent = formatDateTime(report.created_at, lang);
    document.getElementById('detail-assigned').textContent =
      report.assigned_to || dict.admin.unassigned;
    document.getElementById('detail-description').textContent = report.description;

    document.getElementById('detail-reporter-name').textContent = report.full_name;
    const phoneEl = document.getElementById('detail-reporter-phone');
    if (phoneEl) {
      phoneEl.textContent = report.phone;
      phoneEl.href = `tel:${report.phone}`;
    }
    const emailWrap = document.getElementById('detail-reporter-email-wrap');
    const emailEl = document.getElementById('detail-reporter-email');
    if (report.email && emailEl && emailWrap) {
      emailEl.textContent = report.email;
      emailEl.href = `mailto:${report.email}`;
      emailWrap.classList.remove('hidden');
    } else {
      emailWrap?.classList.add('hidden');
    }

    // Status dropdown
    const statusSelect = document.getElementById('detail-status-select');
    if (statusSelect) {
      statusSelect.innerHTML = REPORT_STATUSES.map(
        (st) =>
          `<option value="${st}" ${report.status === st ? 'selected' : ''}>${escapeHtml(
            dict.statuses[st],
          )}</option>`,
      ).join('');
    }
    const assignedInput = document.getElementById('detail-assigned-input');
    if (assignedInput) assignedInput.value = report.assigned_to || '';

    // Internal Notes
    const notesEl = document.getElementById('detail-notes-list');
    if (notesEl) {
      if (notes.length === 0) {
        notesEl.innerHTML = `<p style="font-size:.88rem;color:var(--color-text-subtle);">${escapeHtml(
          dict.admin.noNotes,
        )}</p>`;
      } else {
        notesEl.innerHTML = notes
          .map(
            (n) => `
            <div class="note-box">
              <div style="display:flex;justify-content:space-between;gap:.5rem;font-size:.75rem;color:var(--color-text-subtle);margin-bottom:.35rem;">
                <span style="font-weight:700;color:var(--color-primary);">${escapeHtml(
                  n.admin?.full_name || n.admin?.email || 'Admin',
                )}</span>
                <span>${escapeHtml(formatDateTime(n.created_at, lang))}</span>
              </div>
              <p style="font-size:.88rem;white-space:pre-wrap;color:var(--color-text);">${escapeHtml(
                n.note,
              )}</p>
            </div>`,
          )
          .join('');
      }
    }

    // Activity History
    const activityEl = document.getElementById('detail-activity-list');
    if (activityEl) {
      if (activity.length === 0) {
        activityEl.innerHTML = `<p style="font-size:.88rem;color:var(--color-text-subtle);">${escapeHtml(
          dict.admin.noActivity,
        )}</p>`;
      } else {
        const formatAction = (action) => {
          if (action.startsWith('assigned:')) {
            const val = action.slice('assigned:'.length);
            return `${dict.admin.activityActions.assigned} (${
              val === 'unassigned' ? dict.admin.unassigned : val
            })`;
          }
          return dict.admin.activityActions[action] || action;
        };

        activityEl.innerHTML = `<ol class="timeline">${activity
          .map(
            (a) => `
            <li class="timeline-item">
              <span class="timeline-dot"></span>
              <p style="font-size:.88rem;font-weight:700;color:var(--color-primary);">${escapeHtml(
                formatAction(a.action),
              )}</p>
              ${
                a.old_status && a.new_status && a.old_status !== a.new_status
                  ? `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;margin-top:.35rem;">
                       ${renderStatusBadgeHtml(a.old_status)}
                       <span style="color:var(--color-text-subtle);">→</span>
                       ${renderStatusBadgeHtml(a.new_status)}
                     </div>`
                  : ''
              }
              <p style="font-size:.75rem;color:var(--color-text-subtle);margin-top:.25rem;">
                ${escapeHtml(a.admin?.full_name || dict.admin.systemActor)} • ${escapeHtml(
                  formatDateTime(a.created_at, lang),
                )}
              </p>
            </li>`,
          )
          .join('')}</ol>`;
      }
    }
  };

  // Setup chrome
  applyLanguage(getLanguage());
  const nameEl = document.getElementById('admin-profile-name');
  const emailEl = document.getElementById('admin-profile-email');
  if (nameEl) nameEl.textContent = session.profile.full_name;
  if (emailEl) emailEl.textContent = session.profile.email;

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => toggleLanguage(renderAll));
  });
  document.getElementById('admin-signout-btn')?.addEventListener('click', () => signOutAdmin());

  const sidebar = document.getElementById('admin-sidebar');
  const backdrop = document.getElementById('admin-sidebar-backdrop');
  document
    .getElementById('admin-mobile-menu-btn')
    ?.addEventListener('click', () => {
      sidebar?.classList.add('open');
      backdrop?.classList.add('open');
    });
  document.getElementById('admin-sidebar-close')?.addEventListener('click', () => {
    sidebar?.classList.remove('open');
    backdrop?.classList.remove('open');
  });
  backdrop?.addEventListener('click', () => {
    sidebar?.classList.remove('open');
    backdrop?.classList.remove('open');
  });

  const showFeedback = (msg) => {
    const box = document.getElementById('detail-feedback');
    const txt = document.getElementById('detail-feedback-msg');
    if (txt) txt.textContent = msg;
    box?.classList.remove('hidden');
  };

  const showError = (msg) => {
    const box = document.getElementById('detail-error');
    const txt = document.getElementById('detail-error-msg');
    if (txt) txt.textContent = msg;
    box?.classList.remove('hidden');
  };

  async function loadDetail() {
    const loader = document.getElementById('detail-loader');
    const content = document.getElementById('detail-content');
    const notFound = document.getElementById('detail-not-found');
    loader?.classList.remove('hidden');

    if (!reportId) {
      loader?.classList.add('hidden');
      notFound?.classList.remove('hidden');
      return;
    }

    try {
      const { data: rep, error: repErr } = await supabase
        .from('reports')
        .select('*')
        .eq('id', reportId)
        .maybeSingle();

      if (repErr) throw repErr;
      if (!rep) {
        loader?.classList.add('hidden');
        notFound?.classList.remove('hidden');
        return;
      }

      const [notesRes, actRes] = await Promise.all([
        supabase
          .from('report_notes')
          .select('*, admin:profiles(id, full_name, email)')
          .eq('report_id', reportId)
          .order('created_at', { ascending: false }),
        supabase
          .from('report_activity')
          .select('*, admin:profiles(id, full_name, email)')
          .eq('report_id', reportId)
          .order('created_at', { ascending: false }),
      ]);

      if (notesRes.error) throw notesRes.error;
      if (actRes.error) throw actRes.error;

      report = rep;
      notes = notesRes.data || [];
      activity = actRes.data || [];

      content?.classList.remove('hidden');
      renderAll();

      // Load signed attachment URL if present
      const noPhoto = document.getElementById('detail-no-photo');
      const photoLoading = document.getElementById('detail-photo-loading');
      const photoWrap = document.getElementById('detail-photo-wrap');
      const photoErr = document.getElementById('detail-photo-error');
      const photoImg = document.getElementById('detail-photo-img');
      const photoLink = document.getElementById('detail-photo-link');

      if (!report.image_path) {
        noPhoto?.classList.remove('hidden');
        photoLoading?.classList.add('hidden');
        photoWrap?.classList.add('hidden');
        photoErr?.classList.add('hidden');
      } else {
        noPhoto?.classList.add('hidden');
        photoLoading?.classList.remove('hidden');
        photoWrap?.classList.add('hidden');
        photoErr?.classList.add('hidden');

        const { data: signedData, error: signedErr } = await supabase.storage
          .from(BUCKET_NAME)
          .createSignedUrl(report.image_path, 300);

        photoLoading?.classList.add('hidden');
        if (signedErr || !signedData?.signedUrl) {
          photoErr?.classList.remove('hidden');
        } else {
          signedUrl = signedData.signedUrl;
          if (photoImg) photoImg.src = signedUrl;
          if (photoLink) photoLink.href = signedUrl;
          photoWrap?.classList.remove('hidden');
        }
      }
    } catch {
      showError(getDict().reportForm.genericError);
    } finally {
      loader?.classList.add('hidden');
    }
  }

  // Update status
  document.getElementById('update-status-btn')?.addEventListener('click', async () => {
    if (!report) return;
    const newStatus = document.getElementById('detail-status-select')?.value;
    if (!newStatus || newStatus === report.status) return;

    const btn = document.getElementById('update-status-btn');
    btn.disabled = true;
    try {
      const { error: upErr } = await supabase
        .from('reports')
        .update({ status: newStatus })
        .eq('id', report.id);
      if (upErr) throw upErr;

      const { error: actErr } = await supabase.from('report_activity').insert({
        report_id: report.id,
        admin_id: session.profile.id,
        action: 'status_changed',
        old_status: report.status,
        new_status: newStatus,
      });
      if (actErr) throw actErr;

      showFeedback(getDict().admin.updatedSuccess);
      await loadDetail();
    } catch {
      showError(getDict().reportForm.genericError);
    } finally {
      btn.disabled = false;
    }
  });

  // Assign personnel
  document.getElementById('assign-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!report) return;
    const raw = sanitizeText(document.getElementById('detail-assigned-input')?.value);
    const normalized = raw.length > 0 ? raw : null;

    const btn = document.getElementById('save-assign-btn');
    btn.disabled = true;
    try {
      const { error: upErr } = await supabase
        .from('reports')
        .update({ assigned_to: normalized })
        .eq('id', report.id);
      if (upErr) throw upErr;

      const { error: actErr } = await supabase.from('report_activity').insert({
        report_id: report.id,
        admin_id: session.profile.id,
        action: normalized ? `assigned:${normalized}` : 'assigned:unassigned',
        old_status: report.status,
        new_status: report.status,
      });
      if (actErr) throw actErr;

      showFeedback(getDict().admin.updatedSuccess);
      await loadDetail();
    } catch {
      showError(getDict().reportForm.genericError);
    } finally {
      btn.disabled = false;
    }
  });

  // Add internal note
  document.getElementById('add-note-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!report) return;
    const dict = getDict();
    const noteErr = document.getElementById('detail-note-error');
    const noteText = sanitizeText(document.getElementById('detail-note-input')?.value);

    if (noteText.length < 1) {
      if (noteErr) {
        noteErr.textContent = dict.validation.noteRequired;
        noteErr.classList.remove('hidden');
      }
      return;
    }
    if (noteText.length > 2000) {
      if (noteErr) {
        noteErr.textContent = dict.validation.noteMax;
        noteErr.classList.remove('hidden');
      }
      return;
    }
    noteErr?.classList.add('hidden');

    const btn = document.getElementById('add-note-btn');
    btn.disabled = true;
    try {
      const { error: noteInsertErr } = await supabase.from('report_notes').insert({
        report_id: report.id,
        admin_id: session.profile.id,
        note: noteText,
      });
      if (noteInsertErr) throw noteInsertErr;

      const { error: actErr } = await supabase.from('report_activity').insert({
        report_id: report.id,
        admin_id: session.profile.id,
        action: 'note_added',
        old_status: report.status,
        new_status: report.status,
      });
      if (actErr) throw actErr;

      document.getElementById('detail-note-input').value = '';
      showFeedback(dict.admin.noteAddedSuccess);
      await loadDetail();
    } catch {
      showError(dict.reportForm.genericError);
    } finally {
      btn.disabled = false;
    }
  });

  await loadDetail();
}

if (typeof document !== 'undefined' && document.body?.dataset.page === 'admin-detail') {
  initReportDetailsPage();
}
