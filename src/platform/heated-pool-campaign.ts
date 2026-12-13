import type { ProgramCampaign } from "./program-campaigns.ts";
import {
  BOOKING_WHATSAPP_DISPLAY,
  MANAGEMENT_WHATSAPP_DISPLAY,
  PUBLIC_BRAND,
} from "./public-business-config.ts";

export const heatedPoolCampaign: ProgramCampaign = {
  id: "al-mushrif-heated-pool",
  paths: {
    ar: "/al-mushrif-heated-pool",
    en: "/en/al-mushrif-heated-pool",
  },
  seo: {
    ar: {
      title: `مسبح المشرف الداخلي الدافئ ومعايير السلامة | أبوظبي — ${PUBLIC_BRAND.ar}`,
      description:
        "مسبح نصف أولمبي داخلي مدفأ مع حبال مسارات واضحة داخل ICS Al Mushrif في أبوظبي، مع تدريب هادئ ومنظم للأطفال والبالغين وأصحاب الهمم (تدريب مائي ورياضي فقط)، ومواعيد معتمدة وتقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "المسبح الداخلي الدافئ — المشرف",
      imageAlt: "مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "المسبح الداخلي الدافئ ومعايير السلامة — المشرف",
      serviceDescription:
        "تدريب سباحة هادئ ومنظم داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif، للأطفال والبالغين وأصحاب الهمم (تدريب مائي ورياضي فقط).",
    },
    en: {
      title: `Al Mushrif Heated Indoor Pool & Safety Standards | Abu Dhabi — ${PUBLIC_BRAND.en}`,
      description:
        "A warm indoor heated semi-Olympic pool with clear lane ropes at ICS Al Mushrif, Abu Dhabi, with calm structured coaching for children, adults and People of Determination (aquatic and sports training only), approved hours, a 3-question assessment and WhatsApp booking.",
      breadcrumb: "Heated Indoor Pool — Al Mushrif",
      imageAlt: "Heated indoor swimming pool in Al Mushrif, Abu Dhabi",
      serviceName: "Heated Indoor Pool & Safety Standards — Al Mushrif",
      serviceDescription:
        "Calm, structured swimming coaching in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif, for children, adults and People of Determination (aquatic and sports training only).",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · مسبح داخلي مدفأ",
      title: "المسبح الداخلي الدافئ ومعايير السلامة — المشرف",
      body: "مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات واضحة داخل ICS Al Mushrif في أبوظبي. نقدّم تدريبًا هادئًا ومنظمًا للأطفال والبالغين وأصحاب الهمم (تدريب مائي ورياضي فقط)، مع مواعيد معتمدة وتقييم أولي سريع عبر واتساب.",
      pills: [
        "مسبح نصف أولمبي داخلي مدفأ",
        "حبال مسارات واضحة",
        "أطفال · بالغون · أصحاب الهمم",
      ],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Heated indoor pool",
      title: "Heated Indoor Pool & Safety Standards — Al Mushrif",
      body: "A warm, covered, heated semi-Olympic pool with clear lane ropes at ICS Al Mushrif in Abu Dhabi. Coaching is calm and structured for children, adults and People of Determination (aquatic and sports training only), with approved hours and a quick initial assessment on WhatsApp.",
      pills: [
        "Warm indoor semi-Olympic pool",
        "Clear lane ropes",
        "Kids · Adults · People of Determination",
      ],
    },
  },
  highlights: {
    ar: [
      {
        title: "مسبح داخلي مدفأ في المشرف",
        body: "مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات واضحة داخل ICS Al Mushrif في أبوظبي.",
      },
      {
        title: "إيقاع تدريب هادئ ومنظم",
        body: "نبدأ من مستوى الراحة في الماء، ثم نبني الثقة والحركة والتقنية بخطوات واضحة دون استعجال.",
      },
      {
        title: "للأطفال والبالغين وأصحاب الهمم",
        body: "تدريب سباحة رياضي فقط. لأصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم.",
      },
    ],
    en: [
      {
        title: "A heated indoor pool in Al Mushrif",
        body: "A warm, covered, heated semi-Olympic pool with clear lane ropes at ICS Al Mushrif in Abu Dhabi.",
      },
      {
        title: "A calm, structured coaching pace",
        body: "We start from comfort in the water, then build confidence, movement and technique in clear steps without rushing.",
      },
      {
        title: "For children, adults and People of Determination",
        body: "Sports swimming coaching only. For People of Determination: safe, structured one-to-one aquatic and sports training.",
      },
    ],
  },
  standards: {
    eyebrow: {
      ar: "معايير السلامة",
      en: "Safety standards",
    },
    title: {
      ar: "خطوات واضحة قبل وأثناء التدريب",
      en: "Clear steps before and during coaching",
    },
    body: {
      ar: "هذه هي المعايير التشغيلية المرتبطة بالمسبح والتدريب. يراجع الفريق المسار المناسب وتوفر المسبح والموعد قبل تأكيد أي حجز.",
      en: "These are the operating standards connected to the pool and coaching. The team reviews the suitable path, pool availability and appointment time before any booking is confirmed.",
    },
    items: [
      {
        title: {
          ar: "دخول المسبح بتوجيه المدرب",
          en: "Coach-led pool entry",
        },
        body: {
          ar: "لا يدخل المتدرب المسبح قبل تعليمات المدرب.",
          en: "A learner does not enter the pool before the coach’s instructions.",
        },
      },
      {
        title: {
          ar: "فصل واضح للمسارات",
          en: "Clear lane separation",
        },
        body: {
          ar: "حبال المسارات الواضحة تساعد على تنظيم حركة التدريب داخل المسبح.",
          en: "Clear lane ropes help keep coaching movement organised inside the pool.",
        },
      },
      {
        title: {
          ar: "تدرج هادئ ومنظم",
          en: "A calm, structured progression",
        },
        body: {
          ar: "يبدأ الإيقاع من راحة المتدرب، وتُضاف الخطوات والتحديات تدريجيًا.",
          en: "The pace starts from the learner’s comfort, and steps or challenges are added gradually.",
        },
      },
      {
        title: {
          ar: "مراجعة الجدول قبل التأكيد",
          en: "The schedule is reviewed before confirmation",
        },
        body: {
          ar: "المواعيد المعروضة عامة، ويُراجع توفر المسبح والتعارضات قبل تأكيد الموعد.",
          en: "The hours shown are general; pool availability and conflicts are reviewed before an appointment is confirmed.",
        },
      },
      {
        title: {
          ar: "نقطة بداية مناسبة لكل فئة",
          en: "A suitable starting point for each group",
        },
        body: {
          ar: "الأطفال والبالغون وأصحاب الهمم يبدأون من نقاط مناسبة، مع تدريب مائي ورياضي فقط لأصحاب الهمم.",
          en: "Children, adults and People of Determination start from suitable points, with aquatic and sports training only for People of Determination.",
        },
      },
    ],
  },
  faq: [
    {
      question: {
        ar: "أين يقع المسبح وما مواصفاته؟",
        en: "Where is the pool and what are its features?",
      },
      answer: {
        ar: "داخل ICS Al Mushrif في أبوظبي: مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات واضحة.",
        en: "Inside ICS Al Mushrif in Abu Dhabi: a warm, covered, heated semi-Olympic pool with clear lane ropes.",
      },
    },
    {
      question: {
        ar: "لمن يتوفر التدريب؟",
        en: "Who is the coaching available for?",
      },
      answer: {
        ar: "للأطفال والبالغين وأصحاب الهمم. لأصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم فقط.",
        en: "Children, adults and People of Determination. For People of Determination: safe, structured one-to-one aquatic and sports training only.",
      },
    },
    {
      question: {
        ar: "ما ساعات التوفر العامة؟",
        en: "What are the general availability hours?",
      },
      answer: {
        ar: "السبت والأحد من 10:00 صباحًا إلى 10:00 مساءً، ومن الاثنين إلى الجمعة من 4:00 عصرًا إلى 9:00 مساءً. هذه ساعات عامة ويُراجع توفر المسبح قبل تأكيد الموعد.",
        en: "Saturday and Sunday from 10:00 AM to 10:00 PM, and Monday to Friday from 4:00 PM to 9:00 PM. These are general hours; pool availability is reviewed before an appointment is confirmed.",
      },
    },
    {
      question: {
        ar: "ماذا تشمل معايير السلامة؟",
        en: "What do the safety standards cover?",
      },
      answer: {
        ar: "تبدأ الحصة بتعليمات المدرب قبل دخول المسبح، مع فصل واضح للمسارات وتدرج هادئ ومنظم. يراجع الفريق المسار والتوفر قبل تأكيد الموعد.",
        en: "The session starts with the coach’s instructions before pool entry, with clear lane separation and a calm, structured progression. The team reviews the path and availability before confirming the appointment.",
      },
    },
    {
      question: {
        ar: "هل تُعرض أسعار ثابتة على الموقع؟",
        en: "Are static prices shown on the website?",
      },
      answer: {
        ar: "لا نعرض أسعارًا ثابتة على الموقع. تُراجع تفاصيل المسار والموعد مباشرة مع الفريق قبل تأكيد أي حجز.",
        en: "We do not publish static prices on the website. The details suitable for the path and appointment are reviewed directly with the team before any booking is confirmed.",
      },
    },
    {
      question: {
        ar: "ماذا يحدث بعد الأسئلة الثلاثة؟",
        en: "What happens after the three questions?",
      },
      answer: {
        ar: "تظهر توصية أولية وزر واحد لواتساب الحجز. تحتوي الرسالة إجاباتك الثلاث، ويراجع الفريق التفاصيل قبل تأكيد الموعد.",
        en: "You will see an initial recommendation and one booking WhatsApp button. The message contains your three answers, and the team reviews the details before confirming the appointment.",
      },
    },
    {
      question: {
        ar: "كيف أتواصل مع الإدارة؟",
        en: "How do I contact management?",
      },
      answer: {
        ar: `يمكنك الاتصال بهاتف الإدارة على ${MANAGEMENT_WHATSAPP_DISPLAY}. أما حجز التقييم فيتم عبر واتساب الحجز على ${BOOKING_WHATSAPP_DISPLAY}.`,
        en: `You can call the management phone at ${MANAGEMENT_WHATSAPP_DISPLAY}. Assessment booking is handled on booking WhatsApp at ${BOOKING_WHATSAPP_DISPLAY}.`,
      },
    },
  ],
  managementPhone: true,
  assessment: {
    title: {
      ar: "اعرف الخطوة الأنسب في 3 خطوات",
      en: "Find the suitable next step in 3 steps",
    },
    body: {
      ar: "اختر الفئة العمرية ومستوى الراحة في الماء والهدف. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد لواتساب الحجز.",
      en: "Choose the age group, comfort in the water and goal. After three taps, you will see an initial recommendation and one booking WhatsApp button.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "الفئة", en: "Group" },
        title: { ar: "ما الفئة العمرية للمتدرب؟", en: "What is the learner’s age group?" },
        options: [
          { value: "child", label: { ar: "طفل", en: "Child" } },
          { value: "adult", label: { ar: "بالغ", en: "Adult" } },
          { value: "pod", label: { ar: "من أصحاب الهمم", en: "People of Determination" } },
        ],
      },
      {
        key: "comfort",
        shortLabel: { ar: "الراحة", en: "Comfort" },
        title: {
          ar: "ما مستوى الراحة في الماء؟",
          en: "What is the comfort level in the water?",
        },
        options: [
          { value: "new", label: { ar: "أول تجربة في الماء", en: "First water experience" } },
          { value: "beginner", label: { ar: "مبتدئ", en: "Beginner" } },
          { value: "basics", label: { ar: "يعرف الأساسيات", en: "Knows the basics" } },
        ],
      },
      {
        key: "goal",
        shortLabel: { ar: "الهدف", en: "Goal" },
        title: {
          ar: "ما الهدف الأساسي؟",
          en: "What is the main goal?",
        },
        options: [
          { value: "confidence", label: { ar: "بناء الثقة", en: "Build confidence" } },
          { value: "learn", label: { ar: "تعلم السباحة", en: "Learn to swim" } },
          { value: "technique", label: { ar: "تحسين التقنية", en: "Improve technique" } },
        ],
      },
    ],
    ageNotes: {
      child: {
        ar: "المسار مناسب للأطفال مع تدرج هادئ وواضح.",
        en: "This path is suitable for children with a calm, clear progression.",
      },
      adult: {
        ar: "المسار مناسب للبالغين من أي نقطة بداية.",
        en: "This path is suitable for adults starting from any point.",
      },
      pod: {
        ar: "لأصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم فقط.",
        en: "For People of Determination: safe, structured one-to-one aquatic and sports training only.",
      },
    },
    comfortNotes: {
      new: {
        ar: "نبدأ بتعرف هادئ على الماء وبناء الراحة قبل أي تحدٍ.",
        en: "We begin with a calm introduction to the water and build comfort before any challenge.",
      },
      beginner: {
        ar: "نبني الأساسيات: التنفس والطفو والحركة المنظمة.",
        en: "We build the fundamentals: breathing, floating and structured movement.",
      },
      basics: {
        ar: "نبني على الأساسيات ونضيف التحكم والتقنية تدريجيًا.",
        en: "We build on the basics and add control and technique gradually.",
      },
    },
    goalTitles: {
      confidence: {
        ar: "مسار الثقة المائية",
        en: "Water-Confidence Path",
      },
      learn: {
        ar: "مسار تعلم السباحة",
        en: "Learn-to-Swim Path",
      },
      technique: {
        ar: "مسار التقنية واللياقة",
        en: "Technique & Fitness Path",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني للمسبح الداخلي الدافئ في المشرف.",
      en: "I would like to book a free initial assessment for the heated indoor pool in Al Mushrif.",
    },
  },
};
