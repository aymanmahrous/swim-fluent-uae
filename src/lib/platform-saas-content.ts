export const platformContact = {
  company: "Relax Fix Global Trading FZC LLC",
  demo: "https://wa.me/971588219130",
  management: "+971 56 229 0270",
  email: "ayman@relaxfixuae.com",
} as const;

export const platformSeo = {
  ar: {
    title: "Command Center Hub | إدارة محتوى الأكاديميات الرياضية",
    description:
      "نتولى إعداد منشورات أكاديميتك بالعربية والإنجليزية وتصميمها وجدولتها. تراجع كل منشور وتقرر ما يُنشر.",
  },
  en: {
    title: "Command Center Hub | Managed content for sports academies",
    description:
      "We write, design and schedule your academy’s posts in Arabic and English. You review each post and decide what goes live.",
  },
} as const;

export const platformPlans = [
  { name: "Starter", monthly: "990", founding: "690" },
  { name: "Growth", monthly: "1,890", founding: "1,290" },
  { name: "Multi-Branch", monthly: "3,490", founding: null },
] as const;

export const platformCopy = {
  ar: {
    audience: "خدمة مُدارة للأكاديميات الرياضية",
    demo: "احجز عرضًا توضيحيًا عبر واتساب",
    inquiry:
      "مرحبًا، أرغب في حجز عرض توضيحي لخدمة Command Center Hub والاستفسار عن الباقات لأكاديميتي.",
    workflow: "من الفكرة إلى النشر",
    steps: [
      "يُنشئ استوديو المحتوى مسودات تلقائيًا بالعربية والإنجليزية من تفاصيل برامجك.",
      "نصمّم الملصقات بقوالب تحمل شعار الأكاديمية وألوانها.",
      "يراجع مالك الأكاديمية النص والتصميم ويطلب التعديلات أو يعتمد المنشور.",
      "نجدول المنشورات المعتمدة وننشرها في المواعيد المتفق عليها.",
    ],
    services: "باقات إدارة المحتوى",
    popular: "الأكثر طلبًا",
    currency: "درهم",
    month: "شهريًا",
    from: "ابتداءً من",
    offer: "عرض الأكاديميات المؤسسة",
    terms:
      "لأول 3 أكاديميات، يسري سعر العرض لأول 3 أشهر في باقتي Starter وGrowth، ثم يُطبّق السعر الشهري المعتاد.",
    setup:
      "رسوم الإعداد والتدريب لمرة واحدة من 750 إلى 1,000 درهم. نُعفي أول 3 أكاديميات مؤسسة من هذه الرسوم.",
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
        "إعداد مخصص لنظام Coach Brain",
        "أولوية في الدعم وإعداد وتدريب شاملان",
      ],
    },
    quote: "نحدّد السعر حسب عدد الفروع.",
    ask: "استفسر عن الباقة",
    caseLabel: "دراسة حالة فعلية في المشرف، أبوظبي",
    academy: "أكاديمية ريلاكس فيكس للسباحة",
    example:
      "تستخدم الأكاديمية نظام Command Center Hub لإعداد منشورات برامج السباحة بالعربية والإنجليزية. يراجع المالك تفاصيل البرنامج في الملصق والنص قبل اعتماد المنشور للجدولة.",
    stages: ["إعداد الهوية", "محتوى باللغتين", "اعتماد المالك", "النشر التلقائي"],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      ["هل أحتاج إلى مهارات تقنية؟", "لا. نتولى الإعداد وإدارة العمل الأسبوعي بالكامل."],
      [
        "هل يُنشر أي محتوى دون موافقتي؟",
        "لا. لا نجدول أي منشور أو ننشره قبل اعتماد مالك الأكاديمية.",
      ],
      ["كم من الوقت أحتاج أسبوعيًا؟", "حوالي 10 دقائق لمراجعة المنشورات واعتمادها."],
      [
        "كيف نبدأ وكيف تتم الفوترة للأكاديميات المؤسسة؟",
        `تصدر الفاتورة من ${platformContact.company}. تشاركنا الشعار والصور وبيانات التواصل وتمنحنا صلاحيات الوصول إلى الصفحات. نبدأ خلال الأسبوع الأول دون الحاجة إلى الدفع بالبطاقة عبر الموقع.`,
      ],
    ],
    management: "الإدارة",
    operator: "تشغّل الخدمة شركة",
  },
  en: {
    audience: "Managed content for sports academies",
    demo: "Book a demo on WhatsApp",
    inquiry:
      "Hello, I’d like to book a Command Center Hub demo and ask about plans for my academy.",
    workflow: "From brief to publication",
    steps: [
      "The automated content studio drafts Arabic and English posts from your programme details.",
      "We design posters using templates with your academy’s logo and colours.",
      "The academy owner reviews the copy and artwork, requests edits or approves the post.",
      "We schedule approved posts and publish them at the agreed times.",
    ],
    services: "Managed service plans",
    popular: "Most Popular",
    currency: "AED",
    month: "/ month",
    from: "From",
    offer: "Founding Offer",
    terms:
      "The first 3 academies get the founding rate on Starter or Growth for the first 3 months. Standard monthly pricing applies after that.",
    setup:
      "The one-time setup and onboarding fee of AED 750–1,000 is waived for the first 3 Founding Academies.",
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
        "Dedicated Coach Brain setup",
        "Priority support and full onboarding",
      ],
    },
    quote: "Custom quote based on branch count.",
    ask: "Ask about this plan",
    caseLabel: "Live case study in Al Mushrif, Abu Dhabi",
    academy: "Relax Fix Swimming Academy",
    example:
      "The academy uses Command Center Hub to prepare swimming programme posts in Arabic and English. The owner checks programme details in both the poster and caption before approving a post for scheduling.",
    stages: ["Brand Setup", "Bilingual Content", "Owner Approval", "Automated Publishing"],
    faqTitle: "Frequently asked questions",
    faq: [
      ["Do I need technical skills?", "No. We manage the setup and weekly workflow for you."],
      [
        "Does anything publish without my approval?",
        "No. The academy owner must approve each post before we schedule or publish it.",
      ],
      [
        "How much time does it take per week?",
        "Allow about 10 minutes to review and approve posts.",
      ],
      [
        "How do onboarding and billing work for early academies?",
        `${platformContact.company} issues the invoice. Share your logo, photos and contact details, then grant page access. We launch in Week 1. No self-serve card checkout is required.`,
      ],
    ],
    management: "Management",
    operator: "Operated by",
  },
} as const;
