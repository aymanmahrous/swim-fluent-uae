import { heatedPoolCampaign } from "./heated-pool-campaign.ts";
import { PUBLIC_BRAND, operationalWhatsAppUrl } from "./public-business-config.ts";

export type ProgramLanguage = "ar" | "en";

export type ProgramCampaignId =
  | "kids-swimming-al-mushrif"
  | "adults-swimming-abu-dhabi"
  | "people-of-determination-swimming"
  | "private-swimming-al-mushrif"
  | "parent-swim-guide-abu-dhabi"
  | "al-mushrif-heated-pool";

export type ProgramAssessmentKey = "age" | "comfort" | "goal";

export type ProgramAssessmentAnswers = Record<ProgramAssessmentKey, string>;

type LocalizedLabel = Record<ProgramLanguage, string>;

export interface ProgramAssessmentOption {
  value: string;
  label: LocalizedLabel;
}

export interface ProgramAssessmentStep {
  key: ProgramAssessmentKey;
  shortLabel: LocalizedLabel;
  title: LocalizedLabel;
  options: readonly ProgramAssessmentOption[];
}

export interface ProgramAssessmentConfig {
  title: LocalizedLabel;
  body: LocalizedLabel;
  steps: readonly [ProgramAssessmentStep, ProgramAssessmentStep, ProgramAssessmentStep];
  ageNotes: Record<string, LocalizedLabel>;
  comfortNotes: Record<string, LocalizedLabel>;
  goalTitles: Record<string, LocalizedLabel>;
  bookingIntro: LocalizedLabel;
}

export interface ProgramSeo {
  title: string;
  description: string;
  breadcrumb: string;
  imageAlt: string;
  serviceName: string;
  serviceDescription: string;
}

export interface ProgramHighlight {
  title: string;
  body: string;
}

export interface ProgramFaqItem {
  question: LocalizedLabel;
  answer: LocalizedLabel;
}

export interface ProgramStandardItem {
  title: LocalizedLabel;
  body: LocalizedLabel;
}

export interface ProgramStandards {
  eyebrow: LocalizedLabel;
  title: LocalizedLabel;
  body: LocalizedLabel;
  items: readonly ProgramStandardItem[];
}

export interface ProgramCampaign {
  id: ProgramCampaignId;
  paths: Record<ProgramLanguage, string>;
  seo: Record<ProgramLanguage, ProgramSeo>;
  hero: Record<
    ProgramLanguage,
    {
      eyebrow: string;
      title: string;
      body: string;
      pills: readonly [string, string, string];
    }
  >;
  highlights: Record<
    ProgramLanguage,
    readonly [ProgramHighlight, ProgramHighlight, ProgramHighlight]
  >;
  faq?: readonly ProgramFaqItem[];
  standards?: ProgramStandards;
  managementPhone?: boolean;
  assessment: ProgramAssessmentConfig;
}

const recommendationClosing = {
  ar: "يبدأ المسار بتقييم أولي مجاني عبر واتساب قبل تأكيد الموعد.",
  en: "The path starts with a free initial assessment on WhatsApp before the appointment is confirmed.",
} as const;

const kidsSwimming: ProgramCampaign = {
  id: "kids-swimming-al-mushrif",
  paths: {
    ar: "/kids-swimming-al-mushrif",
    en: "/en/kids-swimming-al-mushrif",
  },
  seo: {
    ar: {
      title: `سباحة الأطفال في المشرف | تدريب سباحة للأطفال في أبوظبي — ${PUBLIC_BRAND.ar}`,
      description:
        "تدريب سباحة للأطفال في المشرف بأبوظبي داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "سباحة الأطفال — المشرف",
      imageAlt: "تدريب سباحة للأطفال في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب سباحة للأطفال في المشرف — أبوظبي",
      serviceDescription:
        "تدريب سباحة للأطفال يبدأ من مستوى الراحة في الماء ويبني الثقة والحركة والمهارة بخطوات منظمة داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: `Kids Swimming in Al Mushrif | Kids Swimming Coaching Abu Dhabi — ${PUBLIC_BRAND.en}`,
      description:
        "Kids swimming coaching in Al Mushrif, Abu Dhabi, in a warm, covered, heated semi-Olympic pool with lane ropes, with a 3-question assessment and WhatsApp booking.",
      breadcrumb: "Kids Swimming — Al Mushrif",
      imageAlt: "Kids swimming coaching in a warm indoor pool in Al Mushrif, Abu Dhabi",
      serviceName: "Kids Swimming Coaching in Al Mushrif — Abu Dhabi",
      serviceDescription:
        "Kids swimming coaching that starts from the child’s comfort in the water and builds confidence, movement and skill in structured steps at ICS Al Mushrif.",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · مسبح داخلي دافئ",
      title: "سباحة الأطفال في المشرف — ثقة ومهارة داخل مسبح دافئ",
      body: "تدريب سباحة للأطفال داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif بأبوظبي. نبدأ من مستوى راحة الطفل ونبني الثقة والحركة والمهارة بخطوات واضحة ومنظمة.",
      pills: ["مسبح نصف أولمبي مغطى ومدفأ", "تدريب منظم وهادئ", "تقييم أولي مجاني عبر واتساب"],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Warm indoor pool",
      title: "Kids Swimming in Al Mushrif — Confidence and Skill in a Warm Pool",
      body: "Kids swimming coaching in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif in Abu Dhabi. We start from the child’s comfort in the water and build confidence, movement and skill in clear, structured steps.",
      pills: [
        "Warm, covered semi-Olympic pool",
        "Calm, structured coaching",
        "Free initial assessment via WhatsApp",
      ],
    },
  },
  highlights: {
    ar: [
      {
        title: "بيئة تدريب مناسبة للأطفال",
        body: "مسبح داخلي دافئ مع حبال مسارات داخل ICS Al Mushrif، مع توجيه واضح وهادئ.",
      },
      {
        title: "تدرج من الثقة إلى المهارة",
        body: "نبدأ من راحة الطفل في الماء، ثم نبني التنفس والطفو والحركة والتقنية خطوة بخطوة.",
      },
      {
        title: "قرار مبني على نقطة البداية",
        body: "التقييم الأولي يساعد على اختيار المسار المناسب قبل تأكيد الموعد.",
      },
    ],
    en: [
      {
        title: "A suitable training environment for children",
        body: "A warm indoor pool with lane ropes at ICS Al Mushrif, with clear and calm guidance.",
      },
      {
        title: "Progression from confidence to skill",
        body: "We start with the child’s comfort in the water, then build breathing, floating, movement and technique step by step.",
      },
      {
        title: "A decision based on the starting point",
        body: "The initial assessment helps choose the suitable path before the appointment is confirmed.",
      },
    ],
  },
  assessment: {
    title: {
      ar: "اعرف مسار طفلك الأنسب في 3 خطوات",
      en: "Find the suitable path for your child in 3 steps",
    },
    body: {
      ar: "اختر عمر الطفل ومستوى الراحة في الماء والهدف. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد للحجز عبر واتساب.",
      en: "Choose the child’s age, comfort in the water and goal. After three taps, you will see an initial recommendation and one button to continue on WhatsApp.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "العمر", en: "Age" },
        title: { ar: "ما عمر الطفل؟", en: "What is the child’s age?" },
        options: [
          { value: "3-5", label: { ar: "3–5 سنوات", en: "3–5 years" } },
          { value: "6-9", label: { ar: "6–9 سنوات", en: "6–9 years" } },
          { value: "10-14", label: { ar: "10–14 سنة", en: "10–14 years" } },
        ],
      },
      {
        key: "comfort",
        shortLabel: { ar: "الراحة", en: "Comfort" },
        title: {
          ar: "ما مستوى راحة الطفل في الماء؟",
          en: "What is the child’s comfort level in the water?",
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
          ar: "ما الهدف الأساسي لطفلك؟",
          en: "What is the main goal for your child?",
        },
        options: [
          { value: "confidence", label: { ar: "بناء الثقة", en: "Build confidence" } },
          { value: "learn", label: { ar: "تعلم السباحة", en: "Learn to swim" } },
          { value: "technique", label: { ar: "المهارة واللياقة", en: "Skill & fitness" } },
        ],
      },
    ],
    ageNotes: {
      "3-5": {
        ar: "المسار مناسب للأطفال في سن 3–5 سنوات مع تدرج هادئ وواضح.",
        en: "This path suits children aged 3–5 with a calm, clear progression.",
      },
      "6-9": {
        ar: "المسار مناسب للأطفال في سن 6–9 سنوات مع خطوات منظمة وواضحة.",
        en: "This path suits children aged 6–9 with structured, clear steps.",
      },
      "10-14": {
        ar: "المسار مناسب للأطفال في سن 10–14 سنة مع تركيز على المهارة والاستقلالية.",
        en: "This path suits children aged 10–14 with a focus on skill and independence.",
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
        ar: "مسار الثقة المائية للأطفال",
        en: "Kids Water Confidence Path",
      },
      learn: {
        ar: "مسار تعلم السباحة للأطفال",
        en: "Kids Learn-to-Swim Path",
      },
      technique: {
        ar: "مسار المهارة واللياقة للأطفال",
        en: "Kids Skill & Fitness Path",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني لسباحة الأطفال في المشرف.",
      en: "I would like to book a free initial assessment for kids swimming in Al Mushrif.",
    },
  },
};

const adultsSwimming: ProgramCampaign = {
  id: "adults-swimming-abu-dhabi",
  paths: {
    ar: "/adults-swimming-abu-dhabi",
    en: "/en/adults-swimming-abu-dhabi",
  },
  seo: {
    ar: {
      title: `سباحة البالغين والخوف من الماء في أبوظبي | المشرف — ${PUBLIC_BRAND.ar}`,
      description:
        "تدريب سباحة للبالغين في المشرف بأبوظبي مع مسار هادئ ومنظم للتعامل مع الخوف من الماء وبناء الثقة، وتقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "سباحة البالغين — أبوظبي",
      imageAlt: "تدريب سباحة للبالغين في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب سباحة البالغين والخوف من الماء — أبوظبي",
      serviceDescription:
        "تدريب سباحة للبالغين يبدأ من مستوى الراحة الحالي ويبني الثقة والحركة والتقنية بخطوات منظمة داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: `Adults Swimming & Fear of Water in Abu Dhabi | Al Mushrif — ${PUBLIC_BRAND.en}`,
      description:
        "Adult swimming coaching in Al Mushrif, Abu Dhabi, with a calm structured path for fear of water and building confidence, a 3-question assessment and WhatsApp booking.",
      breadcrumb: "Adults Swimming — Abu Dhabi",
      imageAlt: "Adult swimming coaching in a warm indoor pool in Al Mushrif, Abu Dhabi",
      serviceName: "Adult Swimming and Fear of Water Coaching — Abu Dhabi",
      serviceDescription:
        "Adult swimming coaching that starts from the current comfort level and builds confidence, movement and technique in structured steps at ICS Al Mushrif.",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · تدريب للبالغين",
      title: "سباحة البالغين والخوف من الماء — ابدأ بخطوة هادئة",
      body: "تدريب سباحة للبالغين داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif بأبوظبي. مسار منظم يبدأ من مستوى راحتك الحالي، سواء كان لديك خوف من الماء أو تريد تعلم السباحة أو تحسين التقنية.",
      pills: ["للبالغين من أي نقطة بداية", "خطوات هادئة وواضحة", "مسبح داخلي دافئ"],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Adult coaching",
      title: "Adults Swimming & Fear of Water — Start with a Calm Step",
      body: "Adult swimming coaching in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif in Abu Dhabi. A structured path starts from your current comfort level, whether you feel fear around water, want to learn to swim, or want to improve technique.",
      pills: ["For adults at any starting point", "Calm, clear steps", "Warm indoor pool"],
    },
  },
  highlights: {
    ar: [
      {
        title: "الخوف نقطة بداية",
        body: "نبدأ بفهم مستوى الراحة داخل الماء، ثم نتحرك بخطوات هادئة دون ضغط.",
      },
      {
        title: "أساسيات واضحة",
        body: "التنفس والطفو والحركة والتحكم خطوة بخطوة وبإيقاع مناسب.",
      },
      {
        title: "مسار يتناسب مع هدفك",
        body: "بعد التقييم نراجع المسار المناسب: الثقة، تعلم السباحة، أو التقنية واللياقة.",
      },
    ],
    en: [
      {
        title: "Fear is a starting point",
        body: "We begin by understanding your comfort in the water, then move in calm steps without pressure.",
      },
      {
        title: "Clear fundamentals",
        body: "Breathing, floating, movement and control step by step at a suitable pace.",
      },
      {
        title: "A path that fits your goal",
        body: "After the assessment, we review the suitable path: confidence, learning to swim, or technique and fitness.",
      },
    ],
  },
  assessment: {
    title: {
      ar: "اعرف مسارك الأنسب في 3 خطوات",
      en: "Find your suitable path in 3 steps",
    },
    body: {
      ar: "اختر فئتك العمرية ومستوى راحتك في الماء وهدفك. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد للحجز عبر واتساب.",
      en: "Choose your age group, comfort in the water and goal. After three taps, you will see an initial recommendation and one button to continue on WhatsApp.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "العمر", en: "Age" },
        title: { ar: "ما فئتك العمرية؟", en: "What is your age group?" },
        options: [
          { value: "18-29", label: { ar: "18–29 سنة", en: "18–29 years" } },
          { value: "30-44", label: { ar: "30–44 سنة", en: "30–44 years" } },
          { value: "45-plus", label: { ar: "45 سنة أو أكثر", en: "45+ years" } },
        ],
      },
      {
        key: "comfort",
        shortLabel: { ar: "الراحة", en: "Comfort" },
        title: {
          ar: "كيف تصف راحتك في الماء؟",
          en: "How would you describe your comfort in the water?",
        },
        options: [
          {
            value: "fearful",
            label: { ar: "خوف أو توتر من الماء", en: "Fear or anxiety around water" },
          },
          { value: "beginner", label: { ar: "مبتدئ تمامًا", en: "Complete beginner" } },
          { value: "basics", label: { ar: "يعرف الأساسيات", en: "Knows the basics" } },
        ],
      },
      {
        key: "goal",
        shortLabel: { ar: "الهدف", en: "Goal" },
        title: { ar: "ما هدفك الأساسي؟", en: "What is your main goal?" },
        options: [
          {
            value: "confidence",
            label: { ar: "التغلب على الخوف وبناء الثقة", en: "Overcome fear and build confidence" },
          },
          { value: "learn", label: { ar: "تعلم السباحة", en: "Learn to swim" } },
          { value: "technique", label: { ar: "التقنية واللياقة", en: "Technique & fitness" } },
        ],
      },
    ],
    ageNotes: {
      "18-29": {
        ar: "المسار مناسب للبالغين في الفئة العمرية 18–29 سنة.",
        en: "This path suits adults in the 18–29 age group.",
      },
      "30-44": {
        ar: "المسار مناسب للبالغين في الفئة العمرية 30–44 سنة.",
        en: "This path suits adults in the 30–44 age group.",
      },
      "45-plus": {
        ar: "المسار مناسب للبالغين في الفئة العمرية 45 سنة أو أكثر.",
        en: "This path suits adults in the 45+ age group.",
      },
    },
    comfortNotes: {
      fearful: {
        ar: "نبدأ بخطوات هادئة وآمنة لبناء الراحة والتحكم داخل الماء دون ضغط.",
        en: "We begin with calm, safe steps to build comfort and control in the water without pressure.",
      },
      beginner: {
        ar: "نبدأ من الأساسيات بوضوح وتدرج.",
        en: "We start with the fundamentals in a clear, gradual way.",
      },
      basics: {
        ar: "نبني على الأساسيات ونحسّن التقنية تدريجيًا.",
        en: "We build on the basics and improve technique gradually.",
      },
    },
    goalTitles: {
      confidence: {
        ar: "مسار الثقة المائية للبالغين",
        en: "Adult Water Confidence Path",
      },
      learn: {
        ar: "مسار تعلم السباحة للبالغين",
        en: "Adult Learn-to-Swim Path",
      },
      technique: {
        ar: "مسار التقنية واللياقة للبالغين",
        en: "Adult Technique & Fitness Path",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني لسباحة البالغين والخوف من الماء في أبوظبي.",
      en: "I would like to book a free initial assessment for adults swimming and fear of water in Abu Dhabi.",
    },
  },
};

const peopleOfDetermination: ProgramCampaign = {
  id: "people-of-determination-swimming",
  paths: {
    ar: "/people-of-determination-swimming",
    en: "/en/people-of-determination-swimming",
  },
  seo: {
    ar: {
      title: `تدريب مائي ورياضي لأصحاب الهمم في أبوظبي | المشرف — ${PUBLIC_BRAND.ar}`,
      description:
        "تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم داخل مسبح نصف أولمبي مغطى ومدفأ في المشرف بأبوظبي، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "أصحاب الهمم — المشرف",
      imageAlt: "تدريب مائي ورياضي لأصحاب الهمم في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب مائي ورياضي لأصحاب الهمم — المشرف",
      serviceDescription:
        "تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: `People of Determination Aquatic Training in Abu Dhabi | Al Mushrif — ${PUBLIC_BRAND.en}`,
      description:
        "Safe, structured one-to-one aquatic and sports training for People of Determination at a warm, covered, heated semi-Olympic pool in Al Mushrif, Abu Dhabi, with a 3-question assessment and WhatsApp booking.",
      breadcrumb: "People of Determination — Al Mushrif",
      imageAlt:
        "Aquatic and sports training for People of Determination in a warm indoor pool in Al Mushrif, Abu Dhabi",
      serviceName: "Aquatic and Sports Training for People of Determination — Al Mushrif",
      serviceDescription:
        "Safe, structured one-to-one aquatic and sports training for People of Determination at ICS Al Mushrif.",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · تدريب مائي ورياضي",
      title: "تدريب مائي ورياضي لأصحاب الهمم — المشرف",
      body: "تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif بأبوظبي. نبدأ من نقطة البداية ونبني المهارة بخطوات واضحة.",
      pills: ["تدريب مائي ورياضي فردي", "آمن ومنظّم", "مسبح داخلي دافئ"],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Aquatic and sports training",
      title: "People of Determination Aquatic Training — Al Mushrif",
      body: "Safe, structured one-to-one aquatic and sports training for People of Determination in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif in Abu Dhabi. We start from the individual’s current point and build skill in clear steps.",
      pills: ["One-to-one aquatic and sports training", "Safe and structured", "Warm indoor pool"],
    },
  },
  highlights: {
    ar: [
      {
        title: "تدريب فردي منظم",
        body: "جلسات فردية بإيقاع وخطوات واضحة، مع تركيز على المهارة المائية والرياضية.",
      },
      {
        title: "بيئة مسبح مناسبة",
        body: "مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات داخل الموقع المعتمد في ICS Al Mushrif.",
      },
      {
        title: "مسار يبدأ من الراحة",
        body: "نبدأ من مستوى الراحة في الماء ونبني الثقة والحركة والمهارة تدريجيًا.",
      },
    ],
    en: [
      {
        title: "Structured one-to-one training",
        body: "One-to-one sessions with a clear pace and steps, focused on aquatic and sports skill.",
      },
      {
        title: "A suitable pool environment",
        body: "A warm, covered, heated semi-Olympic pool with lane ropes at the approved ICS Al Mushrif location.",
      },
      {
        title: "A path that starts with comfort",
        body: "We start from comfort in the water and build confidence, movement and skill gradually.",
      },
    ],
  },
  assessment: {
    title: {
      ar: "اعرف مسار التدريب الأنسب في 3 خطوات",
      en: "Find the suitable training path in 3 steps",
    },
    body: {
      ar: "اختر الفئة العمرية ومستوى الراحة في الماء والهدف. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد للحجز عبر واتساب.",
      en: "Choose the age group, comfort in the water and goal. After three taps, you will see an initial recommendation and one button to continue on WhatsApp.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "الفئة", en: "Group" },
        title: { ar: "ما الفئة العمرية؟", en: "What is the age group?" },
        options: [
          { value: "child", label: { ar: "طفل", en: "Child" } },
          { value: "teen", label: { ar: "مراهق", en: "Teen" } },
          { value: "adult", label: { ar: "بالغ", en: "Adult" } },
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
        title: { ar: "ما الهدف الأساسي؟", en: "What is the main goal?" },
        options: [
          { value: "confidence", label: { ar: "الثقة المائية", en: "Water confidence" } },
          {
            value: "structured",
            label: { ar: "تدريب مائي منظم", en: "Structured aquatic training" },
          },
          { value: "technique", label: { ar: "المهارة الرياضية", en: "Sports technique" } },
        ],
      },
    ],
    ageNotes: {
      child: {
        ar: "المسار مناسب للأطفال، مع تدرج واضح يناسب نقطة البداية.",
        en: "This path suits children, with a clear progression from the starting point.",
      },
      teen: {
        ar: "المسار مناسب للمراهقين، مع تدرج واضح يناسب نقطة البداية.",
        en: "This path suits teenagers, with a clear progression from the starting point.",
      },
      adult: {
        ar: "المسار مناسب للبالغين، مع تدرج واضح يناسب نقطة البداية.",
        en: "This path suits adults, with a clear progression from the starting point.",
      },
    },
    comfortNotes: {
      new: {
        ar: "نبدأ بتعرف هادئ ومنظم على الماء بخطوات واضحة.",
        en: "We begin with a calm, structured introduction to the water in clear steps.",
      },
      beginner: {
        ar: "نبدأ من الأساسيات ضمن تدريب مائي ورياضي فردي آمن ومنظّم.",
        en: "We start with the fundamentals within safe, structured one-to-one aquatic and sports training.",
      },
      basics: {
        ar: "نبني المهارة الرياضية والتحكم داخل الماء تدريجيًا.",
        en: "We build sports skill and control in the water gradually.",
      },
    },
    goalTitles: {
      confidence: {
        ar: "مسار الثقة المائية لأصحاب الهمم",
        en: "Water-Confidence Path for People of Determination",
      },
      structured: {
        ar: "تدريب مائي ورياضي فردي آمن ومنظّم",
        en: "Safe, Structured One-to-One Aquatic & Sports Training",
      },
      technique: {
        ar: "مسار المهارة الرياضية لأصحاب الهمم",
        en: "Sports Technique Path for People of Determination",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني لتدريب مائي ورياضي لأصحاب الهمم في المشرف.",
      en: "I would like to book a free initial assessment for aquatic and sports training for People of Determination in Al Mushrif.",
    },
  },
};

const privateSwimming: ProgramCampaign = {
  id: "private-swimming-al-mushrif",
  paths: {
    ar: "/private-swimming-al-mushrif",
    en: "/en/private-swimming-al-mushrif",
  },
  seo: {
    ar: {
      title: `تدريب سباحة خاص وفردي 1 على 1 في المشرف | أبوظبي — ${PUBLIC_BRAND.ar}`,
      description:
        "تدريب سباحة خاص وهادئ 1 على 1 في مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات داخل ICS Al Mushrif بأبوظبي، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "تدريب خاص 1 على 1 — المشرف",
      imageAlt: "تدريب سباحة خاص وفردي في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب سباحة خاص وفردي 1 على 1 — المشرف",
      serviceDescription:
        "تدريب سباحة فردي هادئ يبدأ من نقطة البداية الحالية ويبني الثقة والحركة والتقنية بخطوات واضحة داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: `Private & Calm 1-on-1 Swim Coaching in Al Mushrif | Abu Dhabi — ${PUBLIC_BRAND.en}`,
      description:
        "Private, calm 1-on-1 swim coaching in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif, Abu Dhabi, with a 3-question assessment and WhatsApp booking.",
      breadcrumb: "Private 1-on-1 Coaching — Al Mushrif",
      imageAlt: "Private 1-on-1 swim coaching in a warm indoor pool in Al Mushrif, Abu Dhabi",
      serviceName: "Private & Calm 1-on-1 Swim Coaching — Al Mushrif",
      serviceDescription:
        "Calm one-to-one swimming coaching that starts from the current point and builds confidence, movement and technique in clear steps at ICS Al Mushrif.",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · تدريب خاص 1 على 1",
      title: "تدريب سباحة خاص وهادئ 1 على 1 — المشرف",
      body: "جلسات سباحة فردية مع الكوتش داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif بأبوظبي. نبدأ من مستوى الراحة الحالي، ثم نبني الثقة والحركة والتقنية بخطوات واضحة وبإيقاع مناسب لك.",
      pills: ["جلسة فردية مع الكوتش", "مسبح داخلي دافئ", "تقييم أولي مجاني عبر واتساب"],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Private 1-on-1 coaching",
      title: "Private & Calm 1-on-1 Swim Coaching — Al Mushrif",
      body: "One-to-one swimming sessions with the coach in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif in Abu Dhabi. We start from your current comfort level, then build confidence, movement and technique in clear steps at a pace that suits you.",
      pills: [
        "One-to-one session with the coach",
        "Warm indoor pool",
        "Free initial assessment via WhatsApp",
      ],
    },
  },
  highlights: {
    ar: [
      {
        title: "تركيز فردي كامل",
        body: "جلسة خاصة للكوتش والمتدرب فقط، مع توجيه مباشر وملاحظات واضحة في كل خطوة.",
      },
      {
        title: "بيئة تدريب هادئة",
        body: "مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات داخل ICS Al Mushrif، بعيدًا عن ازدحام المجموعات الكبيرة.",
      },
      {
        title: "مسار من نقطة البداية",
        body: "نراجع مستوى الراحة والهدف قبل تأكيد الموعد، ثم نختار التدرج المناسب دون ضغط أو استعجال.",
      },
    ],
    en: [
      {
        title: "Full individual attention",
        body: "A private session for the coach and one learner only, with direct guidance and clear feedback at every step.",
      },
      {
        title: "A calm training environment",
        body: "A warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif, away from crowded large groups.",
      },
      {
        title: "A path from your starting point",
        body: "We review comfort level and goal before confirming the appointment, then choose a suitable progression without pressure.",
      },
    ],
  },
  assessment: {
    title: {
      ar: "اعرف مسار التدريب الخاص الأنسب في 3 خطوات",
      en: "Find your suitable private coaching path in 3 steps",
    },
    body: {
      ar: "اختر الفئة العمرية ومستوى الراحة في الماء والهدف. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد للحجز عبر واتساب.",
      en: "Choose the age group, comfort in the water and goal. After three taps, you will see an initial recommendation and one button to continue on WhatsApp.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "الفئة", en: "Group" },
        title: { ar: "ما الفئة العمرية للمتدرب؟", en: "What is the learner’s age group?" },
        options: [
          { value: "child", label: { ar: "طفل", en: "Child" } },
          { value: "teen", label: { ar: "مراهق", en: "Teen" } },
          { value: "adult", label: { ar: "بالغ", en: "Adult" } },
        ],
      },
      {
        key: "comfort",
        shortLabel: { ar: "الراحة", en: "Comfort" },
        title: {
          ar: "كيف تصف مستوى الراحة في الماء؟",
          en: "How would you describe the comfort level in the water?",
        },
        options: [
          { value: "new", label: { ar: "أول تجربة في الماء", en: "First water experience" } },
          {
            value: "anxious",
            label: { ar: "توتر أو خوف من الماء", en: "Anxiety or fear around water" },
          },
          { value: "basics", label: { ar: "يعرف الأساسيات", en: "Knows the basics" } },
        ],
      },
      {
        key: "goal",
        shortLabel: { ar: "الهدف", en: "Goal" },
        title: {
          ar: "ما الهدف الأساسي من التدريب الخاص؟",
          en: "What is the main goal for private coaching?",
        },
        options: [
          {
            value: "confidence",
            label: { ar: "بناء الثقة المائية", en: "Build water confidence" },
          },
          { value: "learn", label: { ar: "تعلم السباحة", en: "Learn to swim" } },
          { value: "technique", label: { ar: "تحسين التقنية", en: "Improve technique" } },
        ],
      },
    ],
    ageNotes: {
      child: {
        ar: "المسار الفردي مناسب للأطفال، مع تدرج هادئ وواضح يناسب نقطة البداية.",
        en: "The private path suits children, with a calm, clear progression from the starting point.",
      },
      teen: {
        ar: "المسار الفردي مناسب للمراهقين، مع تركيز على الثقة والحركة والتقنية.",
        en: "The private path suits teenagers, with a focus on confidence, movement and technique.",
      },
      adult: {
        ar: "المسار الفردي مناسب للبالغين، مع إيقاع وخطوات تناسب الهدف الحالي.",
        en: "The private path suits adults, with a pace and steps that fit the current goal.",
      },
    },
    comfortNotes: {
      new: {
        ar: "نبدأ بتعرف هادئ على الماء وبناء الراحة قبل أي تحدٍ.",
        en: "We begin with a calm introduction to the water and build comfort before any challenge.",
      },
      anxious: {
        ar: "نبدأ بخطوات صغيرة ومدعومة لبناء الثقة والتحكم داخل الماء دون ضغط.",
        en: "We begin with small, supported steps to build confidence and control in the water without pressure.",
      },
      basics: {
        ar: "نبني على الأساسيات ونضيف التحكم والتقنية تدريجيًا.",
        en: "We build on the basics and add control and technique gradually.",
      },
    },
    goalTitles: {
      confidence: {
        ar: "مسار التدريب الخاص للثقة المائية",
        en: "Private Water-Confidence Path",
      },
      learn: {
        ar: "مسار التدريب الخاص لتعلم السباحة",
        en: "Private Learn-to-Swim Path",
      },
      technique: {
        ar: "مسار التدريب الخاص للتقنية",
        en: "Private Technique Path",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني لتدريب سباحة خاص 1 على 1 في المشرف.",
      en: "I would like to book a free initial assessment for private 1-on-1 swim coaching in Al Mushrif.",
    },
  },
};

const parentSwimGuide: ProgramCampaign = {
  id: "parent-swim-guide-abu-dhabi",
  paths: {
    ar: "/parent-swim-guide-abu-dhabi",
    en: "/en/parent-swim-guide-abu-dhabi",
  },
  seo: {
    ar: {
      title: `دليل الأهل وأسئلة ما قبل التقييم لسباحة الأطفال في أبوظبي | المشرف — ${PUBLIC_BRAND.ar}`,
      description:
        "دليل واضح للأهل قبل تقييم سباحة الأطفال في المشرف بأبوظبي: المكان والمواعيد العامة، وما يحدث بعد الأسئلة الثلاثة، وأسئلة شائعة قبل الحجز عبر واتساب.",
      breadcrumb: "دليل الأهل — أبوظبي",
      imageAlt: "دليل الأهل لسباحة الأطفال في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "دليل الأهل وأسئلة ما قبل التقييم — سباحة الأطفال في المشرف",
      serviceDescription:
        "دليل للأهل يجمع المكان والمواعيد العامة وخطوات التقييم الأولي والأسئلة الشائعة قبل حجز سباحة الأطفال في ICS Al Mushrif.",
    },
    en: {
      title: `Parent Guide & Pre-Assessment FAQ in Abu Dhabi | Kids Swimming — ${PUBLIC_BRAND.en}`,
      description:
        "A clear parent guide before a kids swimming assessment in Al Mushrif, Abu Dhabi: the location and general hours, what happens after the three questions, and pre-booking FAQs.",
      breadcrumb: "Parent Guide — Abu Dhabi",
      imageAlt: "Parent guide for kids swimming in a warm indoor pool in Al Mushrif, Abu Dhabi",
      serviceName: "Parent Guide & Pre-Assessment FAQ — Kids Swimming in Al Mushrif",
      serviceDescription:
        "A parent guide covering the location, general hours, initial assessment steps and common questions before booking kids swimming at ICS Al Mushrif.",
    },
  },
  hero: {
    ar: {
      eyebrow: "المشرف · أبوظبي · دليل الأهل",
      title: "دليل الأهل وأسئلة ما قبل التقييم — سباحة الأطفال في أبوظبي",
      body: "دليل واضح للأهل قبل حجز تقييم سباحة الأطفال داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات في ICS Al Mushrif بأبوظبي. راجع الأسئلة الشائعة، ثم ابدأ تقييمًا سريعًا من 3 أسئلة للوصول إلى الخطوة الأنسب.",
      pills: ["أسئلة شائعة قبل التقييم", "المشرف فقط — أبوظبي", "تقييم أولي مجاني عبر واتساب"],
    },
    en: {
      eyebrow: "Al Mushrif · Abu Dhabi · Parent guide",
      title: "Parent Guide & Pre-Assessment FAQ — Kids Swimming in Abu Dhabi",
      body: "A clear parent guide before booking a kids swimming assessment in a warm, covered, heated semi-Olympic pool with lane ropes at ICS Al Mushrif in Abu Dhabi. Review the common questions, then start a 3-question assessment to find the suitable next step.",
      pills: [
        "Pre-assessment questions",
        "Al Mushrif only — Abu Dhabi",
        "Free initial assessment via WhatsApp",
      ],
    },
  },
  highlights: {
    ar: [
      {
        title: "ماذا يراجع الأهل أولًا",
        body: "المكان هو ICS Al Mushrif في أبوظبي، والمواعيد المعروضة عامة وتُراجع قبل تأكيد أي موعد.",
      },
      {
        title: "توقعات واضحة قبل الحجز",
        body: "الموقع لا يعرض أسعارًا ثابتة، والتقييم الأولي يساعد على فهم نقطة البداية قبل مراجعة المسار والتوفر.",
      },
      {
        title: "خطوة أولى بسيطة",
        body: "أجب عن ثلاثة أسئلة قصيرة، ثم افتح واتساب الحجز برسالة تحتوي إجاباتك ليراجعها الفريق.",
      },
    ],
    en: [
      {
        title: "What parents should review first",
        body: "The location is ICS Al Mushrif in Abu Dhabi, and the hours shown are general and reviewed before any appointment is confirmed.",
      },
      {
        title: "Clear expectations before booking",
        body: "The website does not publish static prices, and the initial assessment helps clarify the starting point before the path and availability are reviewed.",
      },
      {
        title: "A simple first step",
        body: "Answer three short questions, then open booking WhatsApp with a message containing your answers for the team to review.",
      },
    ],
  },
  faq: [
    {
      question: {
        ar: "أين تقام حصص سباحة الأطفال؟",
        en: "Where are the kids swimming sessions held?",
      },
      answer: {
        ar: "داخل ICS Al Mushrif في أبوظبي فقط، في مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات. لا تُعرض مواقع أخرى على هذه الصفحة.",
        en: "At ICS Al Mushrif in Abu Dhabi only, in a warm, covered, heated semi-Olympic pool with lane ropes. No other locations are offered on this page.",
      },
    },
    {
      question: {
        ar: "ما ساعات التوفر العامة؟",
        en: "What are the general availability hours?",
      },
      answer: {
        ar: "السبت والأحد من 10:00 صباحًا إلى 10:00 مساءً، ومن الاثنين إلى الجمعة من 4:00 عصرًا إلى 9:00 مساءً. هذه ساعات عامة وليست ضمانًا لتوفر المسبح؛ يُؤكد الموعد بعد مراجعة الجدول.",
        en: "Saturday and Sunday from 10:00 AM to 10:00 PM, and Monday to Friday from 4:00 PM to 9:00 PM. These are general hours, not a guarantee of pool availability; the appointment is confirmed after the schedule is reviewed.",
      },
    },
    {
      question: {
        ar: "هل يمكن البدء إذا كان الطفل جديدًا على الماء؟",
        en: "Can a child start with no water experience?",
      },
      answer: {
        ar: "نعم، نبدأ من مستوى راحة الطفل الحالي. الأسئلة الثلاثة تساعد على فهم نقطة البداية، ثم يراجع الفريق التدرج المناسب قبل تأكيد الموعد.",
        en: "Yes, we start from the child’s current comfort level. The three questions help clarify the starting point, then the team reviews a suitable progression before confirming the appointment.",
      },
    },
    {
      question: {
        ar: "ماذا يحدث بعد الأسئلة الثلاثة؟",
        en: "What happens after the three questions?",
      },
      answer: {
        ar: "ستظهر توصية أولية وزر واحد لواتساب الحجز. يفتح الزر رسالة تحتوي إجاباتك الثلاث، ويراجع الفريق المسار والتوفر قبل تأكيد الموعد.",
        en: "You will see an initial recommendation and one booking WhatsApp button. The button opens a message containing your three answers, and the team reviews the path and availability before confirming the appointment.",
      },
    },
    {
      question: {
        ar: "هل تظهر الأسعار على الموقع؟",
        en: "Are prices shown on the website?",
      },
      answer: {
        ar: "لا نعرض أسعارًا ثابتة على الموقع. تُراجع التفاصيل المناسبة للمسار والموعد مباشرة مع الفريق قبل تأكيد أي حجز.",
        en: "We do not publish static prices on the website. The details suitable for the path and appointment are reviewed directly with the team before any booking is confirmed.",
      },
    },
    {
      question: {
        ar: "هل إرسال رسالة واتساب يؤكد الموعد؟",
        en: "Does sending a WhatsApp message confirm the appointment?",
      },
      answer: {
        ar: "لا، إرسال الرسالة هو طلب تقييم فقط. لا يصبح الموعد مؤكدًا إلا بعد مراجعة الفريق للمسار والتوفر والتواصل معك.",
        en: "No, sending the message is an assessment request only. The appointment is not confirmed until the team reviews the path and availability and contacts you.",
      },
    },
    {
      question: {
        ar: "ماذا يراجع الأهل قبل الحجز؟",
        en: "What should parents review before booking?",
      },
      answer: {
        ar: "راجع الموقع والمواعيد العامة ومستوى راحة الطفل وهدفه. بعد ذلك ابدأ التقييم السريع، وسيتابع الفريق معك التفاصيل قبل تأكيد الموعد.",
        en: "Review the location, general hours, the child’s comfort level and the goal. Then start the quick assessment, and the team will follow up on the details before confirming the appointment.",
      },
    },
  ],
  assessment: {
    title: {
      ar: "اعرف الخطوة الأنسب لطفلك في 3 خطوات",
      en: "Find the suitable next step for your child in 3 steps",
    },
    body: {
      ar: "اختر عمر الطفل ومستوى الراحة في الماء والهدف. بعد ثلاث نقرات ستظهر توصية أولية وزر واحد لواتساب الحجز.",
      en: "Choose the child’s age, comfort in the water and goal. After three taps, you will see an initial recommendation and one booking WhatsApp button.",
    },
    steps: [
      {
        key: "age",
        shortLabel: { ar: "العمر", en: "Age" },
        title: { ar: "ما عمر الطفل؟", en: "What is the child’s age?" },
        options: [
          { value: "3-5", label: { ar: "3–5 سنوات", en: "3–5 years" } },
          { value: "6-9", label: { ar: "6–9 سنوات", en: "6–9 years" } },
          { value: "10-14", label: { ar: "10–14 سنة", en: "10–14 years" } },
        ],
      },
      {
        key: "comfort",
        shortLabel: { ar: "الراحة", en: "Comfort" },
        title: {
          ar: "ما مستوى راحة الطفل في الماء؟",
          en: "What is the child’s comfort level in the water?",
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
          ar: "ما الهدف الأساسي للأهل الآن؟",
          en: "What is the main goal for parents right now?",
        },
        options: [
          {
            value: "readiness",
            label: { ar: "الاستعداد للحصة الأولى", en: "Prepare for the first lesson" },
          },
          {
            value: "confidence",
            label: { ar: "بناء الثقة المائية", en: "Build water confidence" },
          },
          { value: "learn", label: { ar: "تعلم السباحة", en: "Learn to swim" } },
        ],
      },
    ],
    ageNotes: {
      "3-5": {
        ar: "المسار مناسب للأطفال في سن 3–5 سنوات مع تدرج هادئ وواضح.",
        en: "This path suits children aged 3–5 with a calm, clear progression.",
      },
      "6-9": {
        ar: "المسار مناسب للأطفال في سن 6–9 سنوات مع خطوات منظمة وواضحة.",
        en: "This path suits children aged 6–9 with structured, clear steps.",
      },
      "10-14": {
        ar: "المسار مناسب للأطفال في سن 10–14 سنة مع تركيز على المهارة والاستقلالية.",
        en: "This path suits children aged 10–14 with a focus on skill and independence.",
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
      readiness: {
        ar: "خطة الاستعداد للحصة الأولى",
        en: "First-Lesson Readiness Plan",
      },
      confidence: {
        ar: "مسار الثقة المائية للأطفال",
        en: "Kids Water-Confidence Path",
      },
      learn: {
        ar: "مسار تعلم السباحة للأطفال",
        en: "Kids Learn-to-Swim Path",
      },
    },
    bookingIntro: {
      ar: "أريد حجز تقييم أولي مجاني لسباحة الأطفال في المشرف.",
      en: "I would like to book a free initial assessment for kids swimming in Al Mushrif.",
    },
  },
};

export const PROGRAM_CAMPAIGNS = {
  "kids-swimming-al-mushrif": kidsSwimming,
  "adults-swimming-abu-dhabi": adultsSwimming,
  "people-of-determination-swimming": peopleOfDetermination,
  "private-swimming-al-mushrif": privateSwimming,
  "parent-swim-guide-abu-dhabi": parentSwimGuide,
  "al-mushrif-heated-pool": heatedPoolCampaign,
} satisfies Record<ProgramCampaignId, ProgramCampaign>;

export interface ProgramRecommendation {
  title: string;
  summary: string;
}

function localizedLabel(
  labels: Record<string, LocalizedLabel>,
  key: string,
  language: ProgramLanguage,
): string {
  return labels[key]?.[language] ?? key;
}

export function programRecommendation(
  campaignId: ProgramCampaignId,
  answers: ProgramAssessmentAnswers,
  language: ProgramLanguage,
): ProgramRecommendation {
  const assessment = PROGRAM_CAMPAIGNS[campaignId].assessment;

  return {
    title: localizedLabel(assessment.goalTitles, answers.goal, language),
    summary: [
      localizedLabel(assessment.comfortNotes, answers.comfort, language),
      localizedLabel(assessment.ageNotes, answers.age, language),
      recommendationClosing[language],
    ].join(" "),
  };
}

export function buildProgramAssessmentWhatsAppMessage(
  campaignId: ProgramCampaignId,
  answers: ProgramAssessmentAnswers,
  language: ProgramLanguage,
): string {
  const campaign = PROGRAM_CAMPAIGNS[campaignId];
  const assessment = campaign.assessment;
  const steps = assessment.steps;
  const answerLabels = steps.map(
    (step) =>
      step.options.find((option) => option.value === answers[step.key])?.label[language] ??
      answers[step.key],
  );
  const recommendation = programRecommendation(campaignId, answers, language);

  if (language === "ar") {
    return [
      "مرحبًا كوتش أيمن،",
      assessment.bookingIntro.ar,
      "",
      `الفئة العمرية: ${answerLabels[0]}`,
      `الراحة في الماء: ${answerLabels[1]}`,
      `الهدف: ${answerLabels[2]}`,
      `البرنامج المقترح: ${recommendation.title}`,
      "",
      "أرجو مراجعة المسار المناسب وتأكيد الموعد.",
    ].join("\n");
  }

  return [
    "Hello Coach Ayman,",
    assessment.bookingIntro.en,
    "",
    `Age group: ${answerLabels[0]}`,
    `Comfort in water: ${answerLabels[1]}`,
    `Goal: ${answerLabels[2]}`,
    `Recommended program: ${recommendation.title}`,
    "",
    "Please review the suitable path and confirm the appointment.",
  ].join("\n");
}

export function programAssessmentWhatsAppUrl(
  campaignId: ProgramCampaignId,
  answers: ProgramAssessmentAnswers,
  language: ProgramLanguage,
): string {
  return operationalWhatsAppUrl(
    buildProgramAssessmentWhatsAppMessage(campaignId, answers, language),
  );
}
