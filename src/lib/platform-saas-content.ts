export const platformContact = {
  company: "Relax Fix Global Trading FZC LLC",
  demo: "https://wa.me/971588219130",
  management: "+971 56 229 0270",
  email: "ayman@relaxfixuae.com",
} as const;

export const platformSeo = {
  ar: {
    title: "Command Center Hub | منصة باشتراك لأكاديميات الرياضة والسباحة",
    description: `Command Center Hub منصة برمجية ناشئة باشتراك شهري (B2B SaaS) لأكاديميات الرياضة والسباحة من تطوير ${platformContact.company}.`,
  },
  en: {
    title: "Command Center Hub | SaaS for Sports and Swimming Academies",
    description: `Command Center Hub is an early-stage B2B SaaS platform for sports and swimming academies. Built by ${platformContact.company}.`,
  },
} as const;

export const platformPlans = [
  { name: "Starter", monthly: "990", founding: "690" },
  { name: "Growth", monthly: "1,890", founding: "1,290" },
  { name: "Multi-Branch", monthly: "3,490", founding: null },
] as const;

export const platformCopy = {
  ar: {
    audience: "وصول مبكر للأكاديميات المؤسسة",
    headline: "منصة باشتراك شهري لأكاديميات الرياضة والسباحة",
    intro: "طوّرت شركة",
    summary:
      "هذه المنصة البرمجية الناشئة (B2B SaaS) ليتمكن فريقك من إعداد المحتوى باللغتين ومراجعة التصاميم وجدولة النشر بعد موافقة المالك.",
    demo: "احجز عرضًا توضيحيًا عبر واتساب",
    inquiry:
      "مرحبًا، أرغب في حجز عرض توضيحي لمنصة Command Center Hub والاستفسار عن باقات الاشتراك لأكاديميتي.",
    architecture: "بنية المنصة ووحداتها البرمجية الأساسية",
    modules: [
      [
        "استوديو المحتوى",
        "يقترح مسودات بالعربية والإنجليزية بمساعدة الذكاء الاصطناعي انطلاقًا من تفاصيل البرنامج.",
      ],
      ["استوديو التصميم", "يُنشئ ملصقات تلقائيًا بمقاس 4:5 ويطبّق ضوابط الهوية البصرية والامتثال."],
      ["مكتبة الوسائط", "تتحقق من حالة الموافقة على استخدام الصور قبل ربطها بالمنشورات."],
      ["اعتماد المالك", "يشترط موافقة المالك يدويًا قبل الجدولة ويحفظ سجلًا للقرارات."],
      [
        "قائمة النشر المجدول",
        "تفحص المنصة المواعيد دوريًا وترسل المنشورات المعتمدة إلى فيسبوك وإنستغرام عبر Meta.",
      ],
    ],
    plans: "باقات الاشتراك الشهري",
    growthBadge: "صباحًا ومساءً",
    currency: "درهم",
    month: "شهريًا",
    from: "ابتداءً من",
    offer: "عرض الأكاديميات المؤسسة",
    terms:
      "لأول 3 أكاديميات، يسري سعر العرض لأول 3 أشهر في باقتي Starter وGrowth، ثم يُطبّق السعر الشهري المعتاد.",
    onboarding: "مساعدة اختيارية في الإعداد والتدريب",
    setup:
      "تتراوح رسوم المساعدة من 750 إلى 1,000 درهم لمرة واحدة. تُعفى أول 3 أكاديميات مؤسسة من هذه الرسوم.",
    features: {
      Starter: [
        "8–10 منشورات شهريًا باللغتين تحمل هوية الأكاديمية",
        "اعتماد المالك قبل الجدولة",
        "جدولة تلقائية على فيسبوك وإنستغرام",
        "فرع واحد",
      ],
      Growth: [
        "14–20 منشورًا شهريًا باللغتين وبهويتك، صباحًا ومساءً",
        "4 فيديوهات ريلز قصيرة",
        "قوالب تصميم متنوعة",
        "ملخص شهري",
        "دعم عبر واتساب",
      ],
      "Multi-Branch": [
        "فرعان أو أكثر",
        "هوية بصرية لكل فرع",
        "إعدادات Coach Brain مخصصة",
        "أولوية في الدعم",
      ],
    },
    quote: "نحدّد السعر حسب عدد الفروع.",
    ask: "استفسر عن الباقة",
    caseLabel: "العميل الأول · المشرف، أبوظبي",
    academy: "أكاديمية ريلاكس فيكس للسباحة",
    example: `الأكاديمية هي أول جهة تستخدم Command Center Hub فعليًا في عملياتها اليومية. يُعدّ فريقها منشورات برامج السباحة باللغتين، ويراجع المالك النص والتصميم قبل الجدولة. الأكاديمية عميل للمنصة، وتتولى شركة ${platformContact.company} تطوير البرمجيات.`,
    stages: ["إعداد الهوية", "محتوى باللغتين", "اعتماد المالك", "النشر التلقائي"],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      [
        "هل أحتاج إلى مهارات تقنية؟",
        "لا. يمكنك مراجعة المحتوى الأسبوعي وتعديله واعتماده من لوحة التحكم.",
      ],
      [
        "هل يُنشر أي محتوى دون موافقتي؟",
        "لا. تمنع المنصة جدولة المنشور ونشره قبل اعتماد مالك الأكاديمية.",
      ],
      ["كم من الوقت أحتاج أسبوعيًا؟", "يعتمد الوقت على عدد المنشورات والتعديلات المطلوبة."],
      [
        "كيف نبدأ وكيف تتم الفوترة للأكاديميات المؤسسة؟",
        `تصدر الفاتورة من ${platformContact.company}. عند الانضمام إلى برنامج الوصول المبكر، تحتاج الأكاديمية إلى شعارها وصورها وبيانات التواصل وصلاحيات الصفحات. لا يلزم الدفع بالبطاقة عبر الموقع.`,
      ],
    ],
    management: "الإدارة",
    operator: "تطوير شركة",
  },
  en: {
    audience: "Early access for founding academies",
    headline: "Subscription software for sports and swimming academies",
    intro: "Built by",
    summary:
      "this early-stage B2B SaaS platform lets your team draft bilingual posts, review artwork and schedule publishing after owner approval.",
    demo: "Book a demo on WhatsApp",
    inquiry:
      "Hello, I’d like to book a Command Center Hub demo and ask about subscription plans for my academy.",
    architecture: "Platform Architecture & Core Software Modules",
    modules: [
      ["Content studio", "AI helps draft Arabic and English posts from your programme details."],
      [
        "Visual studio",
        "Automatically creates 4:5 branded posters and applies brand and compliance checks.",
      ],
      ["Media library", "Checks consent status before linking photos to posts."],
      [
        "Owner approval",
        "Requires manual owner approval before scheduling and records decisions in an audit trail.",
      ],
      [
        "Publishing queue",
        "An automated pulse checks for scheduled posts and sends approved content to Facebook and Instagram through Meta.",
      ],
    ],
    plans: "Monthly software subscriptions",
    growthBadge: "Morning & evening",
    currency: "AED",
    month: "/ month",
    from: "From",
    offer: "Founding Offer",
    terms:
      "The first 3 academies get the founding rate on Starter or Growth for the first 3 months. Standard monthly pricing applies after that.",
    onboarding: "Optional Assisted Onboarding",
    setup:
      "The one-time fee of AED 750–1,000 covers setup and training. It is waived for the first 3 Founding Academies.",
    features: {
      Starter: [
        "8–10 branded bilingual posts per month",
        "Owner approval before scheduling",
        "Automated Facebook and Instagram scheduling",
        "1 branch",
      ],
      Growth: [
        "14–20 branded bilingual posts per month, mornings and evenings",
        "4 short Reels",
        "Varied design templates",
        "Monthly summary",
        "WhatsApp support",
      ],
      "Multi-Branch": [
        "2+ branches",
        "Brand identity for each branch",
        "Dedicated Coach Brain configuration",
        "Priority support",
      ],
    },
    quote: "Custom quote based on branch count.",
    ask: "Ask about this plan",
    caseLabel: "Customer #1 · Al Mushrif, Abu Dhabi",
    academy: "Relax Fix Swimming Academy",
    example: `${platformContact.company} built Command Center Hub and launched its first production deployment at Relax Fix Swimming Academy. The academy uses it daily to draft bilingual posts and review artwork before the owner approves scheduling.`,
    stages: ["Brand Setup", "Bilingual Content", "Owner Approval", "Automated Publishing"],
    faqTitle: "Frequently asked questions",
    faq: [
      [
        "Do I need technical skills?",
        "No. You can review, edit and approve weekly posts in the dashboard.",
      ],
      [
        "Does anything publish without my approval?",
        "No. The academy owner must approve each post before the platform can schedule or publish it.",
      ],
      [
        "How much time does it take per week?",
        "Review time depends on the number of posts and the edits you make.",
      ],
      [
        "How do onboarding and billing work for early academies?",
        `${platformContact.company} issues the invoice. Early access requires your logo, photos, contact details and page permissions. No online card payment is required.`,
      ],
    ],
    management: "Management",
    operator: "Software by",
  },
} as const;
