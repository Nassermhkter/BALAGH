// ============================================================================
// BALAGH | بَلاغي — Bilingual Dictionary & RTL/LTR Language Controller (ES6+)
// ============================================================================

const STORAGE_KEY = 'balagh_language';

export const translations = {
  en: {
    brand: {
      name: 'BALAGH',
      arabicName: 'بَلاغي',
      tagline: 'Smart Maintenance & Issue Reporting Portal',
      institution: 'Institutional Facilities & Operations',
    },
    nav: {
      home: 'Home',
      submitReport: 'Submit a Report',
      contact: 'Contact Us',
      adminPortal: 'Admin Portal',
      switchLanguage: 'العربية',
    },
    hero: {
      badge: 'Institutional Maintenance Portal',
      title: 'Report Facility Issues Clearly. Track Resolution Efficiently.',
      subtitle:
        'BALAGH connects building occupants directly with maintenance teams through a structured, transparent workflow — from instant submission to verified resolution.',
      primaryCta: 'Submit a Report',
      secondaryCta: 'Contact Us',
      hlAccountLabel: 'Account Required',
      hlAccountValue: 'None for Reporters',
      hlTrackingLabel: 'Tracking',
      hlTrackingValue: 'Unique Reference ID',
      hlCoverageLabel: 'Coverage',
      hlCoverageValue: '9 Maintenance Categories',
    },
    howItWorks: {
      eyebrow: 'Workflow',
      title: 'How BALAGH Works',
      subtitle:
        'A clear four-stage institutional workflow ensures every maintenance issue is documented, routed, and resolved responsibly.',
      step1Title: 'Submit Your Report',
      step1Desc:
        'Fill out the concise reporting form with exact location details, category, description, and an optional photo — no login required.',
      step2Title: 'Receive a Reference Number',
      step2Desc:
        'The system immediately generates a unique reference code and timestamp for official tracking and follow-up.',
      step3Title: 'Review & Assignment',
      step3Desc:
        'Administrators review the report, inspect attached photos securely, and assign it to the responsible technical team.',
      step4Title: 'Execution & Resolution',
      step4Desc:
        'Every status update and internal action is logged in a complete audit trail until the issue is verified as resolved.',
    },
    categoriesSection: {
      eyebrow: 'Scope of Service',
      title: 'Maintenance Reporting Categories',
      subtitle:
        'Select the category that best matches the issue so operations teams can dispatch the right specialist immediately.',
    },
    categories: {
      electrical: {
        label: 'Electrical',
        description: 'Lighting, power outlets, circuit breakers, and wiring faults.',
      },
      plumbing: {
        label: 'Plumbing',
        description: 'Water leaks, drainage blockages, faucets, and sanitary fixtures.',
      },
      furniture: {
        label: 'Furniture',
        description: 'Desks, chairs, cabinets, shelving, and workstation repairs.',
      },
      doors_windows: {
        label: 'Doors and Windows',
        description: 'Locks, hinges, glass panels, handles, and door closers.',
      },
      air_conditioning: {
        label: 'Air Conditioning',
        description: 'Cooling units, thermostats, ventilation, and airflow issues.',
      },
      cleaning: {
        label: 'Cleaning',
        description: 'Spills, sanitation needs, waste removal, and common area upkeep.',
      },
      internet_network: {
        label: 'Internet and Network',
        description: 'Wi-Fi coverage, Ethernet ports, switches, and connectivity drops.',
      },
      equipment: {
        label: 'Equipment',
        description: 'Projectors, printers, lab machinery, and shared facility devices.',
      },
      other: {
        label: 'Other',
        description: 'Any general facility or safety issue not listed above.',
      },
    },
    processInfo: {
      eyebrow: 'Service Standards',
      title: 'Structured Intake & Accountability',
      subtitle:
        'Built for reliable day-to-day operations with strict data privacy and traceable status transitions.',
      card1Title: 'Private Evidence Handling',
      card1Desc:
        'Uploaded photos are stored in an encrypted private bucket and accessed exclusively by authorized administrators via time-limited signed URLs.',
      card2Title: 'Complete Audit History',
      card2Desc:
        'Every status transition, assignment, and administrative note is timestamped and preserved for operational oversight.',
      card3Title: 'Direct Public Access',
      card3Desc:
        'Students, employees, and visitors can report urgent or routine issues in under two minutes from any mobile or desktop browser.',
    },
    footer: {
      description:
        'A unified institutional portal for reporting maintenance problems and tracking facility operations with clarity and security.',
      quickLinks: 'Portal Navigation',
      contactTitle: 'Facilities Office',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      emailValue: 'facilities@balagh.org',
      phoneValue: '+966 11 555 0140',
      addressValue: 'Main Administration Complex, Building 1, Facilities & Operations Wing',
      hoursValue: 'Sunday – Thursday, 08:00 – 16:00',
      rights: 'BALAGH Maintenance Portal. All rights reserved.',
    },
    reportForm: {
      eyebrow: 'Public Issue Intake',
      title: 'Submit a Maintenance Report',
      subtitle:
        'Provide accurate location and issue details below. No account is required, and you will receive an immediate reference number.',
      submissionDateLabel: 'Submission Date',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Abdullah Al-Mansour',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'e.g., +966 5X XXX XXXX',
      emailLabel: 'Email Address (Optional)',
      emailPlaceholder: 'name@example.com',
      categoryLabel: 'Issue Category',
      categoryPlaceholder: 'Select an issue category',
      locationLabel: 'Location / Building / Room',
      locationPlaceholder: 'e.g., Engineering Building B, Floor 2, Room 204',
      descriptionLabel: 'Detailed Description',
      descriptionPlaceholder:
        'Describe the problem clearly, when it started, and any safety impact...',
      photoLabel: 'Attach Photo (Optional)',
      photoHint: 'Accepted formats: JPG, JPEG, PNG, WEBP. Maximum file size: 5 MB.',
      photoButton: 'Choose Image',
      photoChange: 'Change Image',
      photoRemove: 'Remove Image',
      uploadingLabel: 'Uploading photograph securely...',
      submittingLabel: 'Submitting report...',
      submitButton: 'Submit Report',
      requiredNote: 'Fields marked with * are required.',
      configError:
        'Backend configuration is incomplete. Copy js/config.example.js to js/config.js (or configure Vercel env vars) with SUPABASE_URL and SUPABASE_ANON_KEY.',
      submitErrorTitle: 'Could not submit report',
      genericError: 'An unexpected error occurred while submitting your report. Please try again.',
      uploadError: 'Failed to upload the attached photograph. Please verify the file and retry.',
      confirmationBadge: 'Report Registered',
      confirmationTitle: 'Your Maintenance Report Has Been Submitted',
      confirmationSubtitle:
        'Keep your reference number for any follow-up with the facilities management office.',
      referenceLabel: 'Report Reference Number',
      copyButton: 'Copy Reference',
      copied: 'Copied',
      summaryTitle: 'Submission Summary',
      submittedAt: 'Submitted At',
      submitAnother: 'Submit Another Report',
      backHome: 'Return to Homepage',
    },
    contactPage: {
      eyebrow: 'Support & Inquiries',
      title: 'Contact Facilities Management',
      subtitle:
        'Have a general question, urgent coordination request, or feedback about facility operations? Reach our team directly.',
      infoTitle: 'Direct Contact Channels',
      hoursLabel: 'Working Hours',
      emergencyTitle: 'Urgent Safety Notice',
      emergencyBody:
        'For active electrical hazards, major water leaks, or immediate safety risks, please call the facilities hotline directly in addition to submitting a report.',
      formTitle: 'Send a Message',
      formSubtitle: 'Our administrative desk responds during official working hours.',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g., Follow-up on Building C maintenance schedule',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your inquiry or message in detail...',
      sendButton: 'Send Message',
      sendingButton: 'Sending...',
      successTitle: 'Message Sent Successfully',
      successBody:
        'Thank you for contacting us. Your inquiry has been logged for the facilities administration team.',
      sendAnother: 'Send Another Message',
      errorTitle: 'Unable to send message',
    },
    statuses: {
      new: 'New',
      under_review: 'Under Review',
      in_progress: 'In Progress',
      resolved: 'Resolved',
      rejected: 'Rejected',
    },
    validation: {
      fullNameMin: 'Full name must be at least 2 characters.',
      fullNameMax: 'Full name cannot exceed 120 characters.',
      phoneInvalid: 'Please enter a valid phone number (at least 6 digits).',
      emailInvalid: 'Please enter a valid email address.',
      categoryRequired: 'Please select an issue category.',
      locationMin: 'Please enter the building, floor, or room location.',
      locationMax: 'Location cannot exceed 200 characters.',
      descriptionMin: 'Please provide at least 10 characters describing the issue.',
      descriptionMax: 'Description cannot exceed 4000 characters.',
      subjectMin: 'Subject must be at least 2 characters.',
      subjectMax: 'Subject cannot exceed 200 characters.',
      messageMin: 'Message must be at least 10 characters.',
      messageMax: 'Message cannot exceed 4000 characters.',
      noteRequired: 'Please enter an internal note before saving.',
      noteMax: 'Note cannot exceed 2000 characters.',
      invalid_type: 'Unsupported file type. Only JPG, JPEG, PNG, and WEBP images are allowed.',
      file_too_large: 'Image exceeds the 5 MB maximum size limit.',
    },
    admin: {
      portalTitle: 'BALAGH Admin',
      portalSubtitle: 'Maintenance Operations Console',
      loginBadge: 'Restricted Access',
      loginTitle: 'Administrator Sign In',
      loginSubtitle:
        'Sign in with your authorized administrator credentials. Public registration is disabled.',
      emailLabel: 'Administrator Email',
      passwordLabel: 'Password',
      signInBtn: 'Sign In to Dashboard',
      signingIn: 'Verifying credentials...',
      invalidCredentials: 'Invalid email or password.',
      unauthorizedRole: 'Your account does not have administrator privileges. Access denied.',
      backToSite: 'Back to Public Portal',
      navOverview: 'Dashboard Overview',
      navReports: 'Reports Management',
      navMessages: 'Contact Inquiries',
      navPublicSite: 'Public Website',
      signOut: 'Sign Out',
      overviewTitle: 'Operations Overview',
      overviewSubtitle: 'Live facility maintenance metrics and resolution tracking.',
      refresh: 'Refresh Data',
      kpiTotal: 'Total Reports',
      kpiNew: 'New Reports',
      kpiInProgress: 'In Progress',
      kpiCompleted: 'Completed Reports',
      kpiOverdue: 'Overdue (>72h Open)',
      recentReports: 'Recent Reports',
      viewAllReports: 'View All Reports',
      byCategory: 'Reports by Category',
      monthlyChart: 'Monthly Reports Trend',
      resolutionStats: 'Resolution Statistics',
      resolutionRate: 'Resolution Rate',
      avgResolutionTime: 'Average Resolution Time',
      underReviewCount: 'Under Review',
      rejectedCount: 'Rejected',
      hoursUnit: 'hrs',
      noData: 'No report data recorded yet.',
      reportsTitle: 'Reports Management',
      reportsSubtitle: 'Search, filter, assign, inspect attachments, and manage report lifecycles.',
      exportCsv: 'Export CSV',
      searchPlaceholder: 'Search reference #, reporter name, phone, or location...',
      allCategories: 'All Categories',
      allStatuses: 'All Statuses',
      dateFrom: 'From Date',
      dateTo: 'To Date',
      sortNewest: 'Newest First',
      sortOldest: 'Oldest First',
      sortStatus: 'Status',
      sortCategory: 'Category',
      clearFilters: 'Reset Filters',
      showingCount: 'Showing {count} of {total} reports',
      colReference: 'Reference',
      colReporter: 'Reporter',
      colCategory: 'Category',
      colLocation: 'Location',
      colStatus: 'Status',
      colAssignedTo: 'Assigned To',
      colSubmitted: 'Submitted',
      colActions: 'Actions',
      unassigned: 'Unassigned',
      overdueTag: 'Overdue',
      openDetails: 'Inspect',
      deleteButton: 'Delete',
      emptyTitle: 'No matching reports',
      emptySubtitle: 'Try clearing search keywords or adjusting date/status filters.',
      deleteConfirmTitle: 'Delete Maintenance Report?',
      deleteConfirmBody:
        'This will permanently delete report {ref}, its internal notes, activity history, and attached photograph. This action cannot be undone.',
      cancel: 'Cancel',
      confirmDelete: 'Delete Permanently',
      deleting: 'Deleting...',
      backToList: 'Back to Reports',
      reporterInfo: 'Reporter Information',
      issueDetails: 'Issue Details',
      attachedPhoto: 'Attached Photograph',
      noPhoto: 'No photograph was attached to this report.',
      loadingPhoto: 'Generating secure signed URL...',
      photoError: 'Unable to load attachment preview.',
      openFullImage: 'Open Full Image',
      managementPanel: 'Workflow & Assignment',
      currentStatus: 'Current Status',
      updateStatus: 'Update Status',
      assignedToLabel: 'Assigned Personnel / Team',
      assignedPlaceholder: 'e.g., Electrical Team A — Eng. Tariq',
      saveAssignment: 'Save Assignment',
      saving: 'Saving...',
      internalNotes: 'Internal Administrative Notes',
      notePlaceholder: 'Add an internal inspection note, parts needed, or coordination update...',
      addNote: 'Add Note',
      noNotes: 'No internal notes recorded yet.',
      activityHistory: 'Status & Activity History',
      noActivity: 'No activity entries recorded yet.',
      systemActor: 'Public Intake System',
      updatedSuccess: 'Report updated successfully.',
      noteAddedSuccess: 'Internal note added.',
      notFound: 'Report not found or you do not have permission to view it.',
      messagesTitle: 'Contact Inquiries',
      messagesSubtitle: 'Messages submitted from the public Contact Us page.',
      messagesEmpty: 'No contact inquiries have been received yet.',
      markRead: 'Mark as Read',
      archive: 'Archive',
      msgUnread: 'Unread',
      msgRead: 'Read',
      msgArchived: 'Archived',
      activityActions: {
        report_created: 'Report submitted via public portal',
        status_changed: 'Report status updated',
        assigned: 'Assigned personnel updated',
        note_added: 'Internal administrative note added',
      },
    },
  },
  ar: {
    brand: {
      name: 'BALAGH',
      arabicName: 'بَلاغي',
      tagline: 'منصة بلاغي الذكية للإبلاغ عن الأعطال والصيانة',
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

export function getLanguage() {
  if (typeof window === 'undefined') return 'ar';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === 'en' || stored === 'ar' ? stored : 'ar';
}

export function getDict(lang = getLanguage()) {
  return translations[lang] || translations.ar;
}

function resolveKeyPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

export function applyLanguage(lang = getLanguage()) {
  if (typeof document === 'undefined') return;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  window.localStorage.setItem(STORAGE_KEY, lang);

  const dict = getDict(lang);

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

export function toggleLanguage(onChanged) {
  const next = getLanguage() === 'ar' ? 'en' : 'ar';
  applyLanguage(next);
  if (typeof onChanged === 'function') {
    onChanged(next);
  }
  return next;
}
