
function initThemeToggle() {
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
// BALAGHI | بَلاغي — Core Utilities, Validation, Sanitization, Icons & Shell (ES6+)
// ============================================================================

import { applyLanguage, getDict, getLanguage, toggleLanguage } from './i18n.js';

export const REPORT_CATEGORIES = [
  'electrical',
  'plumbing',
  'furniture',
  'doors_windows',
  'air_conditioning',
  'cleaning',
  'internet_network',
  'equipment',
  'other',
];

export const REPORT_STATUSES = [
  'new',
  'under_review',
  'in_progress',
  'resolved',
  'rejected',
];

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
export const OVERDUE_THRESHOLD_HOURS = 72;

/** Escape HTML special characters before inserting untrusted strings into templates. */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Strip ASCII control characters and trim whitespace. */
export function sanitizeText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function validateAttachmentFile(file) {
  if (!file) return { valid: true };
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type) || !ALLOWED_IMAGE_EXTENSIONS.includes(ext)) {
    return { valid: false, error: 'invalid_type' };
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return { valid: false, error: 'file_too_large' };
  }
  return { valid: true };
}

export function buildAttachmentStoragePath(fileName) {
  const rawExt = (String(fileName).split('.').pop() || 'jpg').toLowerCase();
  const safeExt = ALLOWED_IMAGE_EXTENSIONS.includes(rawExt) ? rawExt : 'jpg';
  const uuid =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : '00000000-0000-4000-8000-000000000000';
  return `reports/${uuid}/attachment.${safeExt}`;
}

export function validateReportPayload(raw) {
  const data = {
    full_name: sanitizeText(raw.full_name),
    phone: sanitizeText(raw.phone),
    email: sanitizeText(raw.email).toLowerCase(),
    category: sanitizeText(raw.category),
    location: sanitizeText(raw.location),
    description: sanitizeText(raw.description),
  };

  const errors = {};

  if (data.full_name.length < 2) errors.full_name = 'fullNameMin';
  else if (data.full_name.length > 120) errors.full_name = 'fullNameMax';

  if (!/^[+\d][\d\s()-]{5,29}$/.test(data.phone)) {
    errors.phone = 'phoneInvalid';
  }

  if (data.email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    errors.email = 'emailInvalid';
  }

  if (!REPORT_CATEGORIES.includes(data.category)) {
    errors.category = 'categoryRequired';
  }

  if (data.location.length < 2) errors.location = 'locationMin';
  else if (data.location.length > 200) errors.location = 'locationMax';

  if (data.description.length < 10) errors.description = 'descriptionMin';
  else if (data.description.length > 4000) errors.description = 'descriptionMax';

  return {
    valid: Object.keys(errors).length === 0,
    data,
    errors,
  };
}

export function validateContactPayload(raw) {
  const data = {
    full_name: sanitizeText(raw.full_name),
    email: sanitizeText(raw.email).toLowerCase(),
    phone: sanitizeText(raw.phone),
    subject: sanitizeText(raw.subject),
    message: sanitizeText(raw.message),
  };

  const errors = {};

  if (data.full_name.length < 2) errors.full_name = 'fullNameMin';
  else if (data.full_name.length > 120) errors.full_name = 'fullNameMax';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email) || data.email.length > 254) {
    errors.email = 'emailInvalid';
  }

  if (data.phone !== '' && !/^[+\d][\d\s()-]{5,29}$/.test(data.phone)) {
    errors.phone = 'phoneInvalid';
  }

  if (data.subject.length < 2) errors.subject = 'subjectMin';
  else if (data.subject.length > 200) errors.subject = 'subjectMax';

  if (data.message.length < 10) errors.message = 'messageMin';
  else if (data.message.length > 4000) errors.message = 'messageMax';

  return {
    valid: Object.keys(errors).length === 0,
    data,
    errors,
  };
}

export function formatDateTime(iso, locale = getLanguage()) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(iso ?? '');
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatDateOnly(iso, locale = getLanguage()) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(iso ?? '');
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function isReportOverdue(report, now = new Date()) {
  if (!report || report.status === 'resolved' || report.status === 'rejected') {
    return false;
  }
  const createdMs = new Date(report.created_at).getTime();
  if (Number.isNaN(createdMs)) return false;
  return (now.getTime() - createdMs) / (1000 * 60 * 60) > OVERDUE_THRESHOLD_HOURS;
}

/** Escape a CSV cell and prevent spreadsheet formula injection (=, +, -, @). */
export function escapeCsvCell(value) {
  const raw = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function buildReportsCsv(reports, headers, formatCategory, formatStatus) {
  const lines = [headers.map((h) => escapeCsvCell(h)).join(',')];
  for (const r of reports) {
    lines.push(
      [
        r.reference_number,
        r.full_name,
        r.phone,
        r.email ?? '',
        formatCategory(r.category),
        r.location,
        formatStatus(r.status),
        r.assigned_to ?? '',
        r.created_at,
        r.updated_at,
        r.description,
      ]
        .map((cell) => escapeCsvCell(cell))
        .join(','),
    );
  }
  return `\uFEFF${lines.join('\r\n')}`;
}

export function downloadCsvFile(csvContent, filename) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getCategoryIconSvg(category) {
  const paths = {
    electrical: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    plumbing:
      '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    furniture:
      '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
    doors_windows:
      '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',
    air_conditioning:
      '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    cleaning:
      '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    internet_network:
      '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
    equipment:
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    other:
      '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  };
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[category] || paths.other}</svg>`;
}

export function renderStatusBadgeHtml(status) {
  const dict = getDict();
  const label = dict.statuses[status] || status;
  return `<span class="badge status-${escapeHtml(status)}"><span class="badge-dot"></span><span>${escapeHtml(label)}</span></span>`;
}

/**
 * Pure metrics computation for Overview KPIs, category distribution,
 * 6-month trend, and resolution statistics.
 */
export function computeDashboardMetrics(reports, locale = 'en', now = new Date()) {
  const total = reports.length;
  let newCount = 0;
  let underReviewCount = 0;
  let inProgressCount = 0;
  let completedCount = 0;
  let rejectedCount = 0;
  let overdueCount = 0;

  let resolvedHoursSum = 0;
  let resolvedCountWithTime = 0;

  const catCounts = new Map();
  REPORT_CATEGORIES.forEach((c) => catCounts.set(c, 0));

  for (const r of reports) {
    if (r.status === 'new') newCount += 1;
    else if (r.status === 'under_review') underReviewCount += 1;
    else if (r.status === 'in_progress') inProgressCount += 1;
    else if (r.status === 'resolved') {
      completedCount += 1;
      const created = new Date(r.created_at).getTime();
      const updated = new Date(r.updated_at).getTime();
      if (!Number.isNaN(created) && !Number.isNaN(updated) && updated >= created) {
        resolvedHoursSum += (updated - created) / (1000 * 60 * 60);
        resolvedCountWithTime += 1;
      }
    } else if (r.status === 'rejected') {
      rejectedCount += 1;
    }

    if (isReportOverdue(r, now)) {
      overdueCount += 1;
    }

    catCounts.set(r.category, (catCounts.get(r.category) || 0) + 1);
  }

  const byCategory = REPORT_CATEGORIES.map((category) => {
    const count = catCounts.get(category) || 0;
    return {
      category,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  }).sort((a, b) => b.count - a.count);

  const monthFmt = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SA' : 'en-US', {
    month: 'short',
    year: '2-digit',
  });
  const monthBuckets = new Map();
  const monthlySeries = [];

  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    monthBuckets.set(key, 0);
    monthlySeries.push({ key, label: monthFmt.format(d), count: 0 });
  }

  for (const r of reports) {
    const d = new Date(r.created_at);
    if (Number.isNaN(d.getTime())) continue;
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    if (monthBuckets.has(key)) {
      monthBuckets.set(key, monthBuckets.get(key) + 1);
    }
  }

  monthlySeries.forEach((p) => {
    p.count = monthBuckets.get(p.key) || 0;
  });

  const closedCount = completedCount + rejectedCount;
  const resolutionRatePct = total > 0 ? Math.round((closedCount / total) * 100) : 0;
  const avgResolutionHours =
    resolvedCountWithTime > 0
      ? Math.round((resolvedHoursSum / resolvedCountWithTime) * 10) / 10
      : null;

  return {
    total,
    newCount,
    underReviewCount,
    inProgressCount,
    completedCount,
    rejectedCount,
    overdueCount,
    resolutionRatePct,
    avgResolutionHours,
    byCategory,
    monthlySeries,
  };
}

/** Initialize shared header, mobile drawer, language switcher, and homepage category grid. */
export function initPublicShell(onLanguageChange) {
  initThemeToggle();
  applyLanguage(getLanguage());

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleLanguage((newLang) => {
        renderHomeCategories();
        if (typeof onLanguageChange === 'function') onLanguageChange(newLang);
      });
    });
  });

  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderHomeCategories();
  loadPublicAchievements();
}

export function renderHomeCategories() {
  const grid = document.getElementById('home-categories-grid');
  if (!grid) return;

  const dict = getDict();
  grid.innerHTML = REPORT_CATEGORIES.map((category) => {
    const info = dict.categories[category];
    return `
      <a class="category-card" href="report.html?category=${encodeURIComponent(category)}">
        <div class="category-icon">${getCategoryIconSvg(category)}</div>
        <div>
          <h3 class="category-title">${escapeHtml(info.label)}</h3>
          <p class="category-desc">${escapeHtml(info.description)}</p>
        </div>
      </a>
    `;
  }).join('');
}

// Auto-initialize on homepage when loaded directly
if (typeof document !== 'undefined' && document.body?.dataset.page === 'home') {
  initPublicShell();
}


/** Load only published maintenance achievements for the public homepage. */
async function loadPublicAchievements() {
  const container = document.getElementById('public-achievements');
  if (!container) return;
  try {
    const { getSupabaseClient } = await import('./supabase.js');
    const { data, error } = await getSupabaseClient().from('achievements')
      .select('title,description,image_url,achievement_date')
      .eq('published', true).order('achievement_date', { ascending: false });
    if (error) throw error;
    if (!data?.length) {
      container.innerHTML = '<p class="achievements-empty">لا توجد إنجازات منشورة حالياً.</p>';
      return;
    }
    container.innerHTML = data.map((item) => `
      <article class="achievement-card">
        <img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="achievement-card-body">
          <time datetime="${escapeHtml(item.achievement_date)}">${escapeHtml(item.achievement_date)}</time>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description || '')}</p>
        </div>
      </article>`).join('');
  } catch (error) {
    container.innerHTML = '<p class="achievements-empty">تعذر تحميل الإنجازات حالياً.</p>';
    console.error('BALAGHI achievements:', error);
  }
}
