// ============================================================================
// BALAGHI | بَلاغي — Public Report Submission & Contact Form Controller (ES6+)
// ============================================================================

import {
  REPORT_CATEGORIES,
  escapeHtml,
  formatDateOnly,
  formatDateTime,
  initPublicShell,
  validateAttachmentFile,
  validateContactPayload,
  validateReportPayload,
} from './app.js';
import { getDict, getLanguage } from './i18n.js';
import {
  isSupabaseConfigured,
  submitContactMessage,
  submitPublicReport,
  uploadReportAttachment,
} from './supabase.js';

function populateCategoryOptions(selectEl, selectedValue) {
  if (!selectEl) return;
  const dict = getDict();
  const current = selectedValue !== undefined ? selectedValue : selectEl.value;
  const placeholder = `<option value="">${escapeHtml(dict.reportForm.categoryPlaceholder)}</option>`;
  const options = REPORT_CATEGORIES.map(
    (cat) =>
      `<option value="${cat}" ${current === cat ? 'selected' : ''}>${escapeHtml(
        dict.categories[cat].label,
      )}</option>`,
  ).join('');
  selectEl.innerHTML = placeholder + options;
}

function setFieldError(id, messageKey) {
  const errEl = document.getElementById(`err-${id}`);
  const inputEl = document.getElementById(id);
  const dict = getDict();
  const message = messageKey ? dict.validation[messageKey] || messageKey : '';

  if (errEl) {
    errEl.textContent = message;
    errEl.classList.toggle('hidden', !message);
  }
  if (inputEl) {
    inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function clearReportErrors() {
  ['full_name', 'phone', 'email', 'category', 'location', 'description', 'photo'].forEach((f) =>
    setFieldError(f, ''),
  );
  const alertBox = document.getElementById('report-submit-alert');
  if (alertBox) alertBox.classList.add('hidden');
}

function showSubmitAlert(elementId, title, message) {
  const box = document.getElementById(elementId);
  if (!box) return;
  box.querySelector('[data-alert-title]').textContent = title;
  box.querySelector('[data-alert-msg]').textContent = message;
  box.classList.remove('hidden');
}

function initReportPage() {
  const form = document.getElementById('report-form');
  if (!form) return;

  const categorySelect = document.getElementById('category');
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  const initialCat = REPORT_CATEGORIES.includes(urlCat) ? urlCat : '';
  populateCategoryOptions(categorySelect, initialCat);

  const dateDisplay = document.getElementById('submission-date-value');
  const updateDateText = () => {
    if (dateDisplay) dateDisplay.textContent = formatDateOnly(new Date().toISOString(), getLanguage());
  };
  updateDateText();

  const fileInput = document.getElementById('photo-upload');
  const chooseBtn = document.getElementById('choose-photo-btn');
  const removeBtn = document.getElementById('remove-photo-btn');
  const previewWrap = document.getElementById('photo-preview-wrap');
  const previewImg = document.getElementById('photo-preview-img');
  const fileNameEl = document.getElementById('photo-file-name');
  const fileSizeEl = document.getElementById('photo-file-size');
  const progressWrap = document.getElementById('upload-progress-wrap');
  const progressFill = document.getElementById('upload-progress-fill');
  const progressPct = document.getElementById('upload-progress-pct');
  const submitBtn = document.getElementById('submit-report-btn');

  let selectedFile = null;
  let previewObjectUrl = null;
  let lastSubmittedReceipt = null;

  const resetPreview = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = null;
    }
    selectedFile = null;
    if (fileInput) fileInput.value = '';
    previewWrap?.classList.add('hidden');
    removeBtn?.classList.add('hidden');
    progressWrap?.classList.add('hidden');
    if (progressFill) progressFill.style.width = '0%';
    if (progressPct) progressPct.textContent = '0%';
    const chooseLabel = document.getElementById('choose-photo-label');
    if (chooseLabel) chooseLabel.textContent = getDict().reportForm.photoButton;
  };

  chooseBtn?.addEventListener('click', () => fileInput?.click());
  removeBtn?.addEventListener('click', () => {
    resetPreview();
    setFieldError('photo', '');
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;

    const check = validateAttachmentFile(file);
    if (!check.valid) {
      setFieldError('photo', check.error);
      fileInput.value = '';
      return;
    }

    setFieldError('photo', '');
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    selectedFile = file;
    previewObjectUrl = URL.createObjectURL(file);
    if (previewImg) previewImg.src = previewObjectUrl;
    if (fileNameEl) fileNameEl.textContent = file.name;
    if (fileSizeEl) fileSizeEl.textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
    previewWrap?.classList.remove('hidden');
    removeBtn?.classList.remove('hidden');
    const chooseLabel = document.getElementById('choose-photo-label');
    if (chooseLabel) chooseLabel.textContent = getDict().reportForm.photoChange;
  });

  const renderReceipt = (receipt) => {
    const dict = getDict();
    document.getElementById('report-form-section')?.classList.add('hidden');
    document.getElementById('report-confirmation-section')?.classList.remove('hidden');

    document.getElementById('conf-ref-code').textContent = receipt.reference_number;
    document.getElementById('conf-full-name').textContent = receipt.full_name;
    document.getElementById('conf-phone').textContent = receipt.phone;
    document.getElementById('conf-category').textContent = dict.categories[receipt.category].label;
    document.getElementById('conf-date').textContent = formatDateTime(
      receipt.created_at,
      getLanguage(),
    );
    document.getElementById('conf-location').textContent = receipt.location;
    document.getElementById('conf-description').textContent = receipt.description;
  };

  let pendingReportData = null;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearReportErrors();
    const validation = validateReportPayload({
      full_name: document.getElementById('full_name')?.value,
      phone: document.getElementById('phone')?.value,
      email: document.getElementById('email')?.value,
      category: categorySelect?.value,
      location: document.getElementById('location')?.value,
      description: document.getElementById('description')?.value,
    });
    if (!validation.valid) {
      Object.entries(validation.errors).forEach(([field, errKey]) => setFieldError(field, errKey));
      return;
    }
    pendingReportData = validation.data;
    form.classList.add('hidden');
    document.getElementById('report-send-options')?.classList.remove('hidden');
    window.scrollTo({ top: document.getElementById('report-send-options')?.offsetTop || 0, behavior: 'smooth' });
  });

  document.getElementById('cancel-report-choice')?.addEventListener('click', () => {
    pendingReportData = null;
    document.getElementById('report-send-options')?.classList.add('hidden');
    form.classList.remove('hidden');
  });

  document.getElementById('send-report-whatsapp-choice')?.addEventListener('click', () => {
    if (!pendingReportData) return;
    const data = pendingReportData;
    const category = getDict().categories[data.category]?.label || data.category;
    const message = [
      'بلاغ صيانة جديد – منصة بلاغي',
      'اسم المبلّغ: ' + data.full_name,
      'رقم هاتف المبلّغ: ' + data.phone,
      'البريد الإلكتروني: ' + (data.email || 'غير مذكور'),
      'فئة المشكلة: ' + category,
      'الموقع: ' + data.location,
      'الوصف التفصيلي: ' + data.description,
      'تاريخ تقديم البلاغ: ' + formatDateTime(new Date().toISOString(), 'ar'),
      selectedFile ? 'الصورة المرفقة: ' + selectedFile.name + ' (يرجى إرفاق الصورة يدوياً داخل محادثة واتساب)' : 'الصورة المرفقة: لا توجد',
      'تم إرسال هذا البلاغ عبر واتساب، ولم يتم تسجيله في قاعدة بيانات المنصة.',
    ].join('\\n');
    const url = 'https://wa.me/967776149718?text=' + encodeURIComponent(message);
    window.location.href = url;
  });

  document.getElementById('send-report-admin-choice')?.addEventListener('click', async () => {
    if (!pendingReportData) return;
    const dict = getDict();
    if (!isSupabaseConfigured()) {
      showSubmitAlert('report-submit-alert', 'قاعدة البيانات غير متصلة', 'إرسال البلاغ إلى الإدارة غير متاح حالياً. يمكنك استخدام واتساب الآن، وسيتم تفعيل هذا الخيار بعد ربط قاعدة البيانات.');
      document.getElementById('report-send-options')?.classList.add('hidden');
      form.classList.remove('hidden');
      return;
    }
    const choiceBtn = document.getElementById('send-report-admin-choice');
    choiceBtn.disabled = true;
    const submitSpinner = document.getElementById('submit-report-spinner');
    submitSpinner?.classList.remove('hidden');
    try {
      let imagePath = null;
      if (selectedFile) {
        progressWrap?.classList.remove('hidden');
        imagePath = await uploadReportAttachment(selectedFile, (pct) => {
          if (progressFill) progressFill.style.width = `${pct}%`;
          if (progressPct) progressPct.textContent = `${pct}%`;
        });
      }
      const result = await submitPublicReport({ ...pendingReportData, image_path: imagePath });
      lastSubmittedReceipt = { ...result, ...pendingReportData, image_path: imagePath };
      document.getElementById('report-send-options')?.classList.add('hidden');
      renderReceipt(lastSubmittedReceipt);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      showSubmitAlert('report-submit-alert', dict.reportForm.submitErrorTitle, error?.message || dict.reportForm.genericError);
    } finally {
      choiceBtn.disabled = false;
      submitSpinner?.classList.add('hidden');
    }
  });

  document.getElementById('copy-ref-btn')?.addEventListener('click', async () => {
    if (!lastSubmittedReceipt) return;
    try {
      await navigator.clipboard.writeText(lastSubmittedReceipt.reference_number);
      const label = document.getElementById('copy-ref-label');
      if (label) {
        label.textContent = getDict().reportForm.copied;
        setTimeout(() => {
          label.textContent = getDict().reportForm.copyButton;
        }, 2000);
      }
    } catch {
      // Clipboard blocked in restricted context
    }
  });

  document.getElementById('print-receipt-btn')?.addEventListener('click', () => window.print());

  document.getElementById('submit-another-btn')?.addEventListener('click', () => {
    lastSubmittedReceipt = null;
    form.reset();
    resetPreview();
    clearReportErrors();
    populateCategoryOptions(categorySelect, '');
    document.getElementById('report-confirmation-section')?.classList.add('hidden');
    document.getElementById('report-form-section')?.classList.remove('hidden');
  });

  return () => {
    populateCategoryOptions(categorySelect);
    updateDateText();
    if (lastSubmittedReceipt) renderReceipt(lastSubmittedReceipt);
  };
}

function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const successBox = document.getElementById('contact-success-box');
  const sendAnotherBtn = document.getElementById('contact-send-another');
  const submitBtn = document.getElementById('contact-submit-btn');

  const clearContactErrors = () => {
    ['contact_name', 'contact_email', 'contact_phone', 'contact_subject', 'contact_message'].forEach(
      (f) => setFieldError(f, ''),
    );
    document.getElementById('contact-submit-alert')?.classList.add('hidden');
  };

  sendAnotherBtn?.addEventListener('click', () => {
    successBox?.classList.add('hidden');
    form.classList.remove('hidden');
    form.reset();
    clearContactErrors();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearContactErrors();

    const dict = getDict();
    const validation = validateContactPayload({
      full_name: document.getElementById('contact_name')?.value,
      email: document.getElementById('contact_email')?.value,
      phone: document.getElementById('contact_phone')?.value,
      subject: document.getElementById('contact_subject')?.value,
      message: document.getElementById('contact_message')?.value,
    });

    const fieldMap = {
      full_name: 'contact_name',
      email: 'contact_email',
      phone: 'contact_phone',
      subject: 'contact_subject',
      message: 'contact_message',
    };

    if (!validation.valid) {
      Object.entries(validation.errors).forEach(([k, errKey]) =>
        setFieldError(fieldMap[k] || k, errKey),
      );
      return;
    }

    if (!isSupabaseConfigured()) {
      showSubmitAlert('contact-submit-alert', dict.contactPage.errorTitle, dict.reportForm.configError);
      return;
    }

    const btnText = document.getElementById('contact-submit-text');
    const spinner = document.getElementById('contact-submit-spinner');
    submitBtn.disabled = true;
    spinner?.classList.remove('hidden');
    if (btnText) btnText.textContent = dict.contactPage.sendingButton;

    try {
      await submitContactMessage(validation.data);
      form.classList.add('hidden');
      successBox?.classList.remove('hidden');
    } catch {
      showSubmitAlert('contact-submit-alert', dict.contactPage.errorTitle, dict.reportForm.genericError);
    } finally {
      submitBtn.disabled = false;
      spinner?.classList.add('hidden');
      if (btnText) btnText.textContent = getDict().contactPage.sendButton;
    }
  });
}

if (typeof document !== 'undefined') {
  const page = document.body?.dataset.page;
  if (page === 'report') {
    const refreshReport = initReportPage();
    initPublicShell(() => refreshReport?.());
  } else if (page === 'contact') {
    initContactPage();
    initPublicShell();
  }
}
