import { operationalWhatsAppUrl } from "./public-business-config.ts";

export type ProgramLanguage = "ar" | "en";

export type ProgramCampaignId =
  "kids-swimming-al-mushrif" | "adults-swimming-abu-dhabi" | "people-of-determination-swimming";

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
      title: "سباحة الأطفال في المشرف | تدريب سباحة للأطفال في أبوظبي — Relax Fix UAE",
      description:
        "تدريب سباحة للأطفال في المشرف بأبوظبي داخل مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "سباحة الأطفال — المشرف",
      imageAlt: "تدريب سباحة للأطفال في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب سباحة للأطفال في المشرف — أبوظبي",
      serviceDescription:
        "تدريب سباحة للأطفال يبدأ من مستوى الراحة في الماء ويبني الثقة والحركة والمهارة بخطوات منظمة داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: "Kids Swimming in Al Mushrif | Kids Swimming Coaching Abu Dhabi — Relax Fix UAE",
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
      title: "سباحة البالغين والخوف من الماء في أبوظبي | المشرف — Relax Fix UAE",
      description:
        "تدريب سباحة للبالغين في المشرف بأبوظبي مع مسار هادئ ومنظم للتعامل مع الخوف من الماء وبناء الثقة، وتقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "سباحة البالغين — أبوظبي",
      imageAlt: "تدريب سباحة للبالغين في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب سباحة البالغين والخوف من الماء — أبوظبي",
      serviceDescription:
        "تدريب سباحة للبالغين يبدأ من مستوى الراحة الحالي ويبني الثقة والحركة والتقنية بخطوات منظمة داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: "Adults Swimming & Fear of Water in Abu Dhabi | Al Mushrif — Relax Fix UAE",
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
      title: "تدريب مائي ورياضي لأصحاب الهمم في أبوظبي | المشرف — Relax Fix UAE",
      description:
        "تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم داخل مسبح نصف أولمبي مغطى ومدفأ في المشرف بأبوظبي، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
      breadcrumb: "أصحاب الهمم — المشرف",
      imageAlt: "تدريب مائي ورياضي لأصحاب الهمم في مسبح داخلي دافئ في المشرف، أبوظبي",
      serviceName: "تدريب مائي ورياضي لأصحاب الهمم — المشرف",
      serviceDescription:
        "تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم داخل موقع ICS Al Mushrif.",
    },
    en: {
      title: "People of Determination Aquatic Training in Abu Dhabi | Al Mushrif — Relax Fix UAE",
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

export const PROGRAM_CAMPAIGNS = {
  "kids-swimming-al-mushrif": kidsSwimming,
  "adults-swimming-abu-dhabi": adultsSwimming,
  "people-of-determination-swimming": peopleOfDetermination,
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
