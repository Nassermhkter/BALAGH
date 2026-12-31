// ============================================================================
// BALAGH | بَلاغي — قاموس المنصة العربية (ES6+)
// ============================================================================

const STORAGE_KEY = 'balagh_language';

export const translations = {
  ar: {
    brand: {
      name: 'BALAGH',
      arabicName: 'بَلاغي',
      tagline: 'منصة بلاغي',
      institution: 'إدارة المرافق والعمليات المؤسسية',
    },
    nav: {
      home: 'الرئيسية',
      submitReport: 'تقديم بلاغ',
      contact: 'اتصل بنا',
      adminPortal: 'بوابة الإدارة',
      switchLanguage: 'English',
    },
    hero: {
      badge: 'منصة البلاغات والصيانة المؤسسية',
      title: 'أبلغ عن أعطال المرافق بوضوح، وتابع المعالجة بكفاءة.',
      subtitle:
        'يربط نظام بَلاغي المستفيدين بفرق الصيانة مباشرة عبر مسار عمل منظم وشفاف — بدءاً من رفع البلاغ فورياً وحتى التحقق من اكتمال الإصلاح.',
      primaryCta: 'تقديم بلاغ',
      secondaryCta: 'اتصل بنا',
      hlAccountLabel: 'تسجيل الحساب',
      hlAccountValue: 'غير مطلوب للمبلّغين',
      hlTrackingLabel: 'المتابعة',
      hlTrackingValue: 'رقم مرجعي فريد',
      hlCoverageLabel: 'التغطية',
      hlCoverageValue: '9 فئات صيانة معتمدة',
    },
    howItWorks: {
      eyebrow: 'آلية العمل',
      title: 'كيف يعمل نظام بَلاغي',
      subtitle:
        'دورة عمل مؤسسية واضحة من أربع مراحل تضمن توثيق كل عطل وتوجيهه ومعالجته بمسؤولية.',
      step1Title: 'تقديم البلاغ',
      step1Desc:
        'أكمل نموذج البلاغ بتحديد الموقع الدقيق والفئة والوصف مع إمكانية إرفاق صورة — دون الحاجة لتسجيل الدخول.',
      step2Title: 'استلام الرقم المرجعي',
      step2Desc:
        'يُنشئ النظام فوراً رقماً مرجعياً فريداً وتاريخ تقديم رسمي لأغراض التوثيق والمتابعة.',
      step3Title: 'المراجعة والتوجيه',
      step3Desc:
        'يراجع المشرفون البلاغ ويعاينون الصور المرفقة بشكل آمن، ثم يُسند البلاغ إلى الفريق الفني المختص.',
      step4Title: 'التنفيذ والإغلاق',
      step4Desc:
        'يتم توثيق كل تغيير في الحالة أو إجراء إداري في سجل نشاط متكامل حتى اعتماد الحل النهائي.',
    },
    categoriesSection: {
      eyebrow: 'نطاق الخدمات',
      title: 'فئات بلاغات الصيانة',
      subtitle:
        'اختر الفئة الأنسب لطبيعة العطل لتتمكن فرق التشغيل من توجيه المختص المناسب مباشرة.',
    },
    categories: {
      electrical: {
        label: 'الكهرباء',
        description: 'الإضاءة، ومقابس الطاقة، والقواطع الكهربائية، وأعطال التمديدات.',
      },
      plumbing: {
        label: 'السباكة',
        description: 'تسربات المياه، وانسداد الصرف الصحي، والصنابير، والأطقم الصحية.',
      },
      furniture: {
        label: 'الأثاث',
        description: 'المكاتب، والكراسي، والخزائن، والأرفف، وإصلاح التجهيزات المكتبية.',
      },
      doors_windows: {
        label: 'الأبواب والنوافذ',
        description: 'الأقفال، والمفصلات، والألواح الزجاجية، والمقابض، وأجهزة الإغلاق.',
      },
      air_conditioning: {
        label: 'التكييف',
        description: 'وحدات التبريد، ومنظمات الحرارة، والتهوية، وضعف تدفق الهواء.',
      },
      cleaning: {
        label: 'النظافة',
        description: 'الانسكابات، ومتطلبات التعقيم، وإزالة المخلفات، وصيانة المرافق العامة.',
      },
      internet_network: {
        label: 'الإنترنت والشبكات',
        description: 'تغطية الواي فاي، ومنافذ الشبكة، والموزعات، وانقطاع الاتصال.',
      },
      equipment: {
        label: 'المعدات والأجهزة',
        description: 'أجهزة العرض، والطابعات، ومعدات المختبرات، والأجهزة المشتركة.',
      },
      other: {
        label: 'أخرى',
        description: 'أي ملاحظة تشغيلية أو متعلقة بالسلامة غير مدرجة أعلاه.',
      },
    },
    processInfo: {
      eyebrow: 'معايير الخدمة',
      title: 'استقبال منظم وحوكمة موثوقة',
      subtitle:
        'مصمم للعمل التشغيلي اليومي الموثوق مع خصوصية صارمة للبيانات وتتبع دقيق لتغيرات الحالة.',
      card1Title: 'حفظ آمن للمرفقات',
      card1Desc:
        'تُخزن الصور المرفوعة في مستودع خاص محمي، ولا يصل إليها سوى المشرفين المخولين عبر روابط موقعة ومؤقتة.',
      card2Title: 'سجل تدقيق متكامل',
      card2Desc:
        'يُسجل كل تغيير في الحالة أو تعيين فني أو ملاحظة إدارية بالوقت والمستخدم لضمان الرقابة التشغيلية.',
      card3Title: 'وصول مباشر للجميع',
      card3Desc:
        'يمكن للطلبة والموظفين والزوار الإبلاغ عن الأعطال الطارئة أو الدورية خلال أقل من دقيقتين من أي جهاز.',
    },
    footer: {
      description:
        'بوابة مؤسسية موحدة للإبلاغ عن مشاكل الصيانة ومتابعة أعمال المرافق بوضوح وموثوقية.',
      quickLinks: 'روابط البوابة',
      contactTitle: 'مكتب إدارة المرافق',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      addressLabel: 'العنوان',
      emailValue: 'facilities@balagh.org',
      phoneValue: '+966 11 555 0140',
      addressValue: 'مجمع الإدارة الرئيسي، المبنى رقم 1، جناح المرافق والعمليات',
      hoursValue: 'الأحد – الخميس، 08:00 ص – 04:00 م',
      rights: 'منصة بلاغي للصيانة. جميع الحقوق محفوظة.',
    },
    reportForm: {
      eyebrow: 'نموذج استقبال البلاغات',
      title: 'تقديم بلاغ صيانة',
      subtitle:
        'يرجى تزويدنا بتفاصيل الموقع والمشكلة بدقة. لا يلزم إنشاء حساب، وسيصدر لك رقم مرجعي فوري.',
      submissionDateLabel: 'تاريخ التقديم',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: عبد الله المنصور',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: 'مثال: 05XXXXXXXX',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      emailPlaceholder: 'name@example.com',
      categoryLabel: 'فئة المشكلة',
      categoryPlaceholder: 'اختر فئة البلاغ',
      locationLabel: 'الموقع / المبنى / الغرفة',
      locationPlaceholder: 'مثال: مبنى الهندسة ب، الدور الثاني، قاعة 204',
      descriptionLabel: 'الوصف التفصيلي',
      descriptionPlaceholder:
        'صف المشكلة بوضوح، ومتى بدأت، وأي تأثير على السلامة أو سير العمل...',
      photoLabel: 'إرفاق صورة (اختياري)',
      photoHint: 'الصيغ المدعومة: JPG وJPEG وPNG وWEBP. الحد الأقصى لحجم الملف: 5 ميجابايت.',
      photoButton: 'اختيار صورة',
      photoChange: 'تغيير الصورة',
      photoRemove: 'إزالة الصورة',
      uploadingLabel: 'جاري رفع الصورة بأمان...',
      submittingLabel: 'جاري إرسال البلاغ...',
      submitButton: 'إرسال البلاغ',
      requiredNote: 'الحقول المشار إليها بعلامة * مطلوبة.',
      configError:
        'إعدادات الربط الخلفي غير مكتملة. انسخ js/config.example.js إلى js/config.js (أو اضبط متغيرات البيئة في Vercel) مع SUPABASE_URL و SUPABASE_ANON_KEY.',
      submitErrorTitle: 'تعذر إرسال البلاغ',
      genericError: 'حدث خطأ غير متوقع أثناء إرسال البلاغ. يرجى المحاولة مرة أخرى.',
      uploadError: 'تعذر رفع الصورة المرفقة. يرجى التحقق من الملف والمحاولة مجدداً.',
      confirmationBadge: 'تم تسجيل البلاغ',
      confirmationTitle: 'تم استلام بلاغ الصيانة بنجاح',
      confirmationSubtitle:
        'احتفظ بالرقم المرجعي أدناه للمتابعة مع مكتب إدارة المرافق والصيانة.',
      referenceLabel: 'الرقم المرجعي للبلاغ',
      copyButton: 'نسخ الرقم',
      copied: 'تم النسخ',
      summaryTitle: 'ملخص البلاغ المرسل',
      submittedAt: 'تاريخ ووقت التسجيل',
      submitAnother: 'تقديم بلاغ آخر',
      backHome: 'العودة إلى الرئيسية',
    },
    contactPage: {
      eyebrow: 'الدعم والاستفسارات',
      title: 'تواصل مع إدارة المرافق',
      subtitle:
        'هل لديك استفسار عام أو طلب تنسيق عاجل أو ملاحظة حول خدمات المرافق؟ تواصل مع فريقنا مباشرة.',
      infoTitle: 'قنوات التواصل المباشر',
      hoursLabel: 'ساعات العمل',
      emergencyTitle: 'تنبيه للحالات الطارئة',
      emergencyBody:
        'في حالات المخاطر الكهربائية النشطة أو تسربات المياه الكبيرة أو مخاطر السلامة الفورية، يرجى الاتصال بالخط الساخن للمرافق مباشرة إضافةً إلى رفع البلاغ.',
      formTitle: 'إرسال رسالة',
      formSubtitle: 'يرد المكتب الإداري على الاستفسارات خلال ساعات العمل الرسمية.',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'مثال: استفسار حول جدول صيانة المبنى ج',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب استفسارك أو رسالتك بالتفصيل...',
      sendButton: 'إرسال الرسالة',
      sendingButton: 'جاري الإرسال...',
      successTitle: 'تم إرسال الرسالة بنجاح',
      successBody:
        'شكراً لتواصلك معنا. تم تسجيل رسالتك لدى فريق إدارة المرافق للمتابعة.',
      sendAnother: 'إرسال رسالة أخرى',
      errorTitle: 'تعذر إرسال الرسالة',
    },
    statuses: {
      new: 'جديد',
      under_review: 'قيد المراجعة',
      in_progress: 'قيد التنفيذ',
      resolved: 'تم الحل',
      rejected: 'مرفوض',
    },
    validation: {
      fullNameMin: 'يجب أن لا يقل الاسم الكامل عن حرفين.',
      fullNameMax: 'لا يمكن أن يتجاوز الاسم الكامل 120 حرفاً.',
      phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (6 أرقام على الأقل).',
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      categoryRequired: 'يرجى اختيار فئة المشكلة.',
      locationMin: 'يرجى إدخال المبنى أو الطابق أو رقم الغرفة.',
      locationMax: 'لا يمكن أن يتجاوز الموقع 200 حرف.',
      descriptionMin: 'يرجى كتابة وصف لا يقل عن 10 أحرف لتوضيح المشكلة.',
      descriptionMax: 'لا يمكن أن يتجاوز الوصف 4000 حرف.',
      subjectMin: 'يجب أن لا يقل الموضوع عن حرفين.',
      subjectMax: 'لا يمكن أن يتجاوز الموضوع 200 حرف.',
      messageMin: 'يجب أن لا تقل الرسالة عن 10 أحرف.',
      messageMax: 'لا يمكن أن تتجاوز الرسالة 4000 حرف.',
      noteRequired: 'يرجى كتابة الملاحظة الداخلية قبل الحفظ.',
      noteMax: 'لا يمكن أن تتجاوز الملاحظة 2000 حرف.',
      invalid_type: 'صيغة الملف غير مدعومة. يُسمح فقط بصور JPG وJPEG وPNG وWEBP.',
      file_too_large: 'يتجاوز حجم الصورة الحد الأقصى المسموح به وهو 5 ميجابايت.',
    },
    admin: {
      portalTitle: 'إدارة بلاغي',
      portalSubtitle: 'لوحة عمليات الصيانة والبلاغات',
      loginBadge: 'دخول مقيد',
      loginTitle: 'تسجيل دخول المشرفين',
      loginSubtitle:
        'سجّل الدخول بحساب المشرف المعتمد. التسجيل العام لحسابات الإدارة غير متاح.',
      emailLabel: 'البريد الإلكتروني للمشرف',
      passwordLabel: 'كلمة المرور',
      signInBtn: 'الدخول إلى لوحة التحكم',
      signingIn: 'جاري التحقق من الصلاحيات...',
      invalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      unauthorizedRole: 'هذا الحساب لا يملك صلاحية مشرف. تم رفض الوصول.',
      backToSite: 'العودة إلى البوابة العامة',
      navOverview: 'نظرة عامة',
      navReports: 'إدارة البلاغات',
      navMessages: 'رسائل التواصل',
      navPublicSite: 'الموقع العام',
      signOut: 'تسجيل الخروج',
      overviewTitle: 'نظرة عامة على العمليات',
      overviewSubtitle: 'مؤشرات مباشرة لبلاغات الصيانة ومعدلات الإنجاز.',
      refresh: 'تحديث البيانات',
      kpiTotal: 'إجمالي البلاغات',
      kpiNew: 'البلاغات الجديدة',
      kpiInProgress: 'قيد التنفيذ',
      kpiCompleted: 'البلاغات المكتملة',
      kpiOverdue: 'المتأخرة (+72 ساعة)',
      recentReports: 'أحدث البلاغات',
      viewAllReports: 'عرض جميع البلاغات',
      byCategory: 'البلاغات حسب الفئة',
      monthlyChart: 'التوزيع الشهري للبلاغات',
      resolutionStats: 'إحصائيات الإنجاز',
      resolutionRate: 'نسبة الإغلاق والحل',
      avgResolutionTime: 'متوسط وقت الحل',
      underReviewCount: 'قيد المراجعة',
      rejectedCount: 'المرفوضة',
      hoursUnit: 'ساعة',
      noData: 'لا توجد بيانات بلاغات مسجلة حتى الآن.',
      reportsTitle: 'إدارة البلاغات',
      reportsSubtitle: 'ابحث وصفِّ وعيّن المسؤولين وعاين الصور المرفقة وحدّث حالة البلاغات.',
      exportCsv: 'تصدير CSV',
      searchPlaceholder: 'ابحث بالرقم المرجعي، الاسم، الهاتف، أو الموقع...',
      allCategories: 'جميع الفئات',
      allStatuses: 'جميع الحالات',
      dateFrom: 'من تاريخ',
      dateTo: 'إلى تاريخ',
      sortNewest: 'الأحدث أولاً',
      sortOldest: 'الأقدم أولاً',
      sortStatus: 'الحالة',
      sortCategory: 'الفئة',
      clearFilters: 'إعادة ضبط الفلاتر',
      showingCount: 'عرض {count} من أصل {total} بلاغ',
      colReference: 'الرقم المرجعي',
      colReporter: 'المبلّغ',
      colCategory: 'الفئة',
      colLocation: 'الموقع',
      colStatus: 'الحالة',
      colAssignedTo: 'المسؤول المعين',
      colSubmitted: 'تاريخ التقديم',
      colActions: 'الإجراءات',
      unassigned: 'غير معيّن',
      overdueTag: 'متأخر',
      openDetails: 'معاينة',
      deleteButton: 'حذف',
      emptyTitle: 'لا توجد بلاغات مطابقة',
      emptySubtitle: 'جرّب مسح كلمات البحث أو تعديل فلاتر التاريخ والحالة.',
      deleteConfirmTitle: 'حذف بلاغ الصيانة؟',
      deleteConfirmBody:
        'سيتم حذف البلاغ {ref} وملاحظاته الداخلية وسجل نشاطه والصورة المرفقة نهائياً. لا يمكن التراجع عن هذا الإجراء.',
      cancel: 'إلغاء',
      confirmDelete: 'حذف نهائي',
      deleting: 'جاري الحذف...',
      backToList: 'العودة إلى قائمة البلاغات',
      reporterInfo: 'بيانات المبلّغ',
      issueDetails: 'تفاصيل المشكلة',
      attachedPhoto: 'الصورة المرفقة',
      noPhoto: 'لم يتم إرفاق صورة مع هذا البلاغ.',
      loadingPhoto: 'جاري إنشاء رابط معاينة آمن...',
      photoError: 'تعذر تحميل معاينة الصورة المرفقة.',
      openFullImage: 'عرض بالحجم الكامل',
      managementPanel: 'إدارة الحالة والتعيين',
      currentStatus: 'الحالة الحالية',
      updateStatus: 'تحديث الحالة',
      assignedToLabel: 'الموظف أو الفريق المسؤول',
      assignedPlaceholder: 'مثال: فريق الكهرباء أ — م. طارق',
      saveAssignment: 'حفظ التعيين',
      saving: 'جاري الحفظ...',
      internalNotes: 'الملاحظات الإدارية الداخلية',
      notePlaceholder: 'أضف ملاحظة فحص داخلية، قطع الغيار المطلوبة، أو مستجدات التنسيق...',
      addNote: 'إضافة ملاحظة',
      noNotes: 'لا توجد ملاحظات داخلية مسجلة بعد.',
      activityHistory: 'سجل تغييرات الحالة والنشاط',
      noActivity: 'لا توجد إدخالات نشاط مسجلة بعد.',
      systemActor: 'نظام استقبال البلاغات العام',
      updatedSuccess: 'تم تحديث البلاغ بنجاح.',
      noteAddedSuccess: 'تمت إضافة الملاحظة الداخلية.',
      notFound: 'البلاغ غير موجود أو لا تملك صلاحية الاطلاع عليه.',
      messagesTitle: 'رسائل التواصل الواردة',
      messagesSubtitle: 'الاستفسارات المرسلة من صفحة اتصل بنا العامة.',
      messagesEmpty: 'لم يتم استلام أي رسائل تواصل حتى الآن.',
      markRead: 'تحديد كمقروءة',
      archive: 'أرشفة',
      msgUnread: 'غير مقروءة',
      msgRead: 'مقروءة',
      msgArchived: 'مؤرشفة',
      activityActions: {
        report_created: 'تم تقديم البلاغ عبر البوابة العامة',
        status_changed: 'تم تحديث حالة البلاغ',
        assigned: 'تم تحديث المسؤول المعين',
        note_added: 'تمت إضافة ملاحظة إدارية داخلية',
      },
    },
  },
};

export function getLanguage() { return 'ar'; }

export function getDict(lang = getLanguage()) {
  return translations[lang] || translations.ar;
}

function resolveKeyPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

export function applyLanguage() {
  if (typeof document === 'undefined') return;
  const lang = 'ar';
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
  window.localStorage.setItem(STORAGE_KEY, 'ar');

  const dict = getDict('ar');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = resolveKeyPath(dict, key);
    if (typeof value === 'string') {
      el.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = resolveKeyPath(dict, key);
    if (typeof value === 'string') {
      el.setAttribute('placeholder', value);
    }
  });
}

export function toggleLanguage(onChanged) { applyLanguage('ar'); if (typeof onChanged === 'function') onChanged('ar'); return 'ar'; }
