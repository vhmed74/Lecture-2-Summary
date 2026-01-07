export interface Answer {
  text: string;
  textAr: string;
}

export interface Question {
  type: 'essay' | 'definition' | 'enumeration' | 'completion';
  english: string | string[];
  arabic: string | string[];
  answer: Answer | Answer[];
}

export interface Section {
  id: number;
  title: string;
  titleAr: string;
  image: string;
  englishExplanation: string;
  arabicExplanation: string;
  questions: Question[];
}

export const lectureDataUpdated: Section[] = [
  {
    id: 1,
    title: "X-Ray Tube and Focal Spot",
    titleAr: "أنبوب الأشعة السينية والبقعة البؤرية",
    image: "/images/page-02.png",
    englishExplanation: "The X-ray tube has a cathode (filament) that produces electrons and an anode (target) that receives them. When high-speed electrons hit the anode, X-rays are created. The anode rotates to distribute heat and prevent damage. X-rays are emitted from the focal spot (the area where electrons hit) and directed toward the patient.",
    arabicExplanation: "أنبوب الأشعة السينية يحتوي على كاثود (خيط) ينتج الإلكترونات وأنود (هدف) يستقبلها. عندما تضرب الإلكترونات السريعة الأنود، تُنتج الأشعة السينية. يدور الأنود لتوزيع الحرارة ومنع الضرر. تُصدر الأشعة السينية من البقعة البؤرية وتُوجه نحو المريض.",
    questions: [
      {
        type: 'essay',
        english: "Why is it important to accelerate electrons before they hit the anode?",
        arabic: "لماذا من المهم تسريع الإلكترونات قبل اصطدامها بالأنود؟",
        answer: {
          text: "Accelerating electrons gives them high kinetic energy. When they strike the anode at high speed, this energy converts to X-rays through bremsstrahlung radiation. Without acceleration, the electrons would have insufficient energy to produce X-rays.",
          textAr: "تسريع الإلكترونات يعطيها طاقة حركية عالية. عندما تضرب الأنود بسرعة عالية، تتحول هذه الطاقة إلى أشعة سينية. بدون تسريع، لن يكون لدى الإلكترونات طاقة كافية لإنتاج الأشعة السينية."
        }
      },
      {
        type: 'definition',
        english: "Define the anode in an X-ray tube.",
        arabic: "عرّف الأنود في أنبوب الأشعة السينية.",
        answer: {
          text: "The anode is the positive electrode (target) in the X-ray tube where electrons strike to produce X-rays. It is usually made of tungsten because it can withstand high temperatures.",
          textAr: "الأنود هو القطب الموجب (الهدف) في أنبوب الأشعة السينية حيث تضرب الإلكترونات لإنتاج الأشعة السينية. يُصنع عادة من التنجستن لأنه يتحمل درجات حرارة عالية."
        }
      },
      {
        type: 'enumeration',
        english: [
          "Cathode (filament)",
          "Anode (target)",
          "Focusing cup",
          "Rotating mechanism",
          "Collimators"
        ],
        arabic: [
          "الكاثود (الخيط)",
          "الأنود (الهدف)",
          "كوب التركيز",
          "آلية الدوران",
          "المصادات"
        ],
        answer: [
          {
            text: "Cathode (filament) - produces electrons through thermionic emission",
            textAr: "الكاثود (الخيط) - ينتج الإلكترونات من خلال الانبعاث الحراري"
          },
          {
            text: "Anode (target) - receives electrons and produces X-rays",
            textAr: "الأنود (الهدف) - يستقبل الإلكترونات وينتج الأشعة السينية"
          },
          {
            text: "Focusing cup - focuses electron beam toward the anode",
            textAr: "كوب التركيز - يركز شعاع الإلكترونات نحو الأنود"
          },
          {
            text: "Rotating mechanism - rotates the anode to distribute heat",
            textAr: "آلية الدوران - تدور الأنود لتوزيع الحرارة"
          },
          {
            text: "Collimators - direct and shape the X-ray beam",
            textAr: "المصادات - توجه وتشكل شعاع الأشعة السينية"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Focal Spot",
    titleAr: "البقعة البؤرية",
    image: "/images/page-03.png",
    englishExplanation: "The focal spot is the area on the anode where X-rays are produced. A smaller focal spot creates sharper, clearer images. However, smaller focal spots concentrate heat in a tiny area, which can damage the anode. This heat problem is the main limitation in making focal spots smaller.",
    arabicExplanation: "البقعة البؤرية هي المنطقة على الأنود حيث تُنتج الأشعة السينية. البقعة البؤرية الأصغر تنتج صوراً أوضح وأكثر حدة. لكن البقع البؤرية الأصغر تركز الحرارة في منطقة صغيرة جداً، مما قد يضر الأنود. مشكلة الحرارة هي القيد الرئيسي في تصغير البقعة البؤرية.",
    questions: [
      {
        type: 'essay',
        english: "Explain the inverse relationship between focal spot size and image resolution.",
        arabic: "اشرح العلاقة العكسية بين حجم البقعة البؤرية ودقة الصورة.",
        answer: {
          text: "A smaller focal spot means X-rays come from a smaller point source, creating sharper images with better detail. A larger focal spot spreads X-rays from a wider area, causing blurring and loss of fine detail. Therefore: smaller focal spot = better resolution; larger focal spot = poorer resolution.",
          textAr: "البقعة البؤرية الأصغر تعني أن الأشعة السينية تأتي من نقطة مصدر أصغر، مما ينتج صوراً أكثر حدة بتفاصيل أفضل. البقعة البؤرية الأكبر تنشر الأشعة السينية من منطقة أوسع، مما يسبب ضبابية وفقدان التفاصيل الدقيقة."
        }
      },
      {
        type: 'definition',
        english: "Define focal spot.",
        arabic: "عرّف البقعة البؤرية.",
        answer: {
          text: "The focal spot is the small area on the anode's surface where the electron beam strikes and X-rays are produced. Its size directly affects image quality and resolution.",
          textAr: "البقعة البؤرية هي المنطقة الصغيرة على سطح الأنود حيث يضرب شعاع الإلكترونات وتُنتج الأشعة السينية. يؤثر حجمها مباشرة على جودة الصورة والدقة."
        }
      }
    ]
  },
  {
    id: 3,
    title: "Anode Heel Effect",
    titleAr: "تأثير كعب الأنود",
    image: "/images/page-06.png",
    englishExplanation: "The anode heel effect is uneven X-ray intensity across the beam. The anode side has fewer X-rays (darker), while the cathode side has more X-rays (brighter). This happens because X-rays must travel through the anode material before exiting. Rays from the cathode side travel a shorter path through the anode, so more escape.",
    arabicExplanation: "تأثير كعب الأنود هو عدم تجانس شدة الأشعة السينية عبر الشعاع. جانب الأنود به أشعة سينية أقل (أغمق)، بينما جانب الكاثود به أشعة سينية أكثر (أفتح). يحدث هذا لأن الأشعة السينية يجب أن تنتقل عبر مادة الأنود قبل الخروج. الأشعة من جانب الكاثود تنتقل مسافة أقصر عبر الأنود، لذا تهرب أكثر.",
    questions: [
      {
        type: 'essay',
        english: "Explain the physical mechanism behind the anode heel effect.",
        arabic: "اشرح الآلية الفيزيائية وراء تأثير كعب الأنود.",
        answer: {
          text: "X-rays are produced throughout the anode material. Those generated near the cathode side travel a shorter distance through the anode before exiting, so more escape. Those generated near the anode side travel a longer distance and are absorbed by the anode material. This differential absorption creates the heel effect: fewer photons on the anode side, more on the cathode side.",
          textAr: "تُنتج الأشعة السينية في جميع أنحاء مادة الأنود. تلك المولدة بالقرب من جانب الكاثود تنتقل مسافة أقصر عبر الأنود قبل الخروج، لذا تهرب أكثر. تلك المولدة بالقرب من جانب الأنود تنتقل مسافة أطول وتُمتص بواسطة مادة الأنود. هذا الامتصاص التفاضلي ينشئ تأثير الكعب."
        }
      },
      {
        type: 'enumeration',
        english: [
          "Decreasing anode angle",
          "Decreasing source-image distance (SID)",
          "Increasing field size"
        ],
        arabic: [
          "تناقص زاوية الأنود",
          "تناقص مسافة المصدر/المستقبل",
          "زيادة حجم الحقل"
        ],
        answer: [
          {
            text: "Smaller anode angle increases the path difference for X-rays, making the heel effect more pronounced",
            textAr: "زاوية الأنود الأصغر تزيد من الفرق في المسار للأشعة السينية، مما يجعل تأثير الكعب أكثر وضوحاً"
          },
          {
            text: "Shorter SID magnifies the heel effect because the uneven intensity pattern becomes more visible",
            textAr: "مسافة المصدر الأقصر تضخم تأثير الكعب لأن نمط الشدة غير المتجانسة يصبح أكثر وضوحاً"
          },
          {
            text: "Larger field size captures more of the uneven intensity pattern, making the heel effect more apparent",
            textAr: "حجم الحقل الأكبر يلتقط المزيد من نمط الشدة غير المتجانسة، مما يجعل تأثير الكعب أكثر وضوحاً"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Autotransformer",
    titleAr: "المحول التلقائي",
    image: "/images/page-13.png",
    englishExplanation: "The autotransformer is the first component in the X-ray system. It receives main power and provides controlled, variable voltage to the rest of the system. It's safer to control low voltage first, then increase it to high voltage, rather than trying to control high voltage directly. The autotransformer has multiple taps (connection points) at different voltages.",
    arabicExplanation: "المحول التلقائي هو المكون الأول في نظام الأشعة السينية. يستقبل الطاقة الرئيسية ويوفر جهداً متحكماً فيه ومتغيراً لبقية النظام. من الأسهل والأكثر أماناً التحكم في الجهد المنخفض أولاً، ثم زيادته إلى جهد عالي، بدلاً من محاولة التحكم في الجهد العالي مباشرة.",
    questions: [
      {
        type: 'essay',
        english: "Explain why the autotransformer is placed first in the X-ray system power supply chain.",
        arabic: "اشرح لماذا يتم وضع المحول التلقائي أولاً في سلسلة إمداد الطاقة.",
        answer: {
          text: "The autotransformer is placed first because it's easier and safer to control low voltage than high voltage. It receives main power and provides controlled voltage to the rest of the system. This two-step approach (control low voltage, then increase it) is safer than trying to directly control high voltage.",
          textAr: "يتم وضع المحول التلقائي أولاً لأنه من الأسهل والأكثر أماناً التحكم في الجهد المنخفض من الجهد العالي. يستقبل الطاقة الرئيسية ويوفر جهداً متحكماً فيه. هذا النهج ذو الخطوتين أكثر أماناً من محاولة التحكم المباشر في الجهد العالي."
        }
      },
      {
        type: 'definition',
        english: "Define autotransformer.",
        arabic: "عرّف المحول التلقائي.",
        answer: {
          text: "An autotransformer is a transformer with multiple taps (connection points) that allows selection of different voltage levels. It receives main AC power and provides controlled, variable voltage to the high-voltage transformer.",
          textAr: "المحول التلقائي هو محول له نقاط اتصال متعددة يسمح باختيار مستويات جهد مختلفة. يستقبل الطاقة الرئيسية ويوفر جهداً متحكماً فيه ومتغيراً."
        }
      }
    ]
  },
  {
    id: 5,
    title: "Filament Transformer",
    titleAr: "محول الخيط",
    image: "/images/page-15.png",
    englishExplanation: "The filament transformer heats the cathode filament. Hotter filament = more electrons emitted = higher X-ray tube current (mA). By adjusting filament temperature, we control how many electrons are produced, which directly controls the intensity of X-rays. X-ray tube current is measured in milliamperes (mA).",
    arabicExplanation: "محول الخيط يسخن خيط الكاثود. خيط أسخن = إلكترونات أكثر = تيار أنبوب أشعة سينية أعلى. بتعديل درجة حرارة الخيط، نتحكم في عدد الإلكترونات المنتجة، مما يتحكم مباشرة في شدة الأشعة السينية. يُقاس تيار أنبوب الأشعة السينية بالميليأمبير (mA).",
    questions: [
      {
        type: 'essay',
        english: "Explain the relationship between filament temperature and X-ray tube current.",
        arabic: "اشرح العلاقة بين درجة حرارة الخيط وتيار أنبوب الأشعة السينية.",
        answer: {
          text: "Higher filament temperature causes more electrons to be emitted from the cathode. More electrons reaching the anode means more X-rays are produced, resulting in higher tube current (mA). Lower filament temperature produces fewer electrons and lower tube current. This is a direct proportional relationship.",
          textAr: "درجة حرارة الخيط الأعلى تسبب انبعاث إلكترونات أكثر من الكاثود. المزيد من الإلكترونات التي تصل الأنود تعني إنتاج أشعة سينية أكثر، مما يؤدي إلى تيار أنبوب أعلى. درجة حرارة الخيط المنخفضة تنتج إلكترونات أقل وتيار أنبوب أقل."
        }
      },
      {
        type: 'definition',
        english: "What is X-ray tube current?",
        arabic: "ما هو تيار أنبوب الأشعة السينية؟",
        answer: {
          text: "X-ray tube current is the flow of electrons from cathode to anode, measured in milliamperes (mA). It directly controls the intensity (quantity) of X-rays produced. Higher mA = more X-rays; Lower mA = fewer X-rays.",
          textAr: "تيار أنبوب الأشعة السينية هو تدفق الإلكترونات من الكاثود إلى الأنود، يُقاس بالميليأمبير (mA). يتحكم مباشرة في شدة (كمية) الأشعة السينية المنتجة. mA أعلى = أشعة سينية أكثر؛ mA أقل = أشعة سينية أقل."
        }
      }
    ]
  },
  {
    id: 6,
    title: "High-Frequency Generator",
    titleAr: "مولد التردد العالي",
    image: "/images/page-22.png",
    englishExplanation: "Modern high-frequency generators convert 60 Hz power to 500-25,000 Hz, then to high voltage. This produces nearly constant voltage instead of the rippling voltage from older generators. Constant voltage means: better image quality, less radiation ripple, smaller equipment size, and more efficient X-ray production.",
    arabicExplanation: "مولدات التردد العالي الحديثة تحول طاقة 60 هرتز إلى 500-25000 هرتز، ثم إلى جهد عالي. هذا ينتج جهداً ثابتاً تقريباً بدلاً من الجهد المتموج من المولدات القديمة. الجهد الثابت يعني: جودة صورة أفضل، تموج إشعاع أقل، حجم معدات أصغر، وإنتاج أشعة سينية أكثر كفاءة.",
    questions: [
      {
        type: 'essay',
        english: "Explain why high-frequency generators produce better image quality than conventional generators.",
        arabic: "اشرح لماذا تنتج مولدات التردد العالي جودة صورة أفضل؟",
        answer: {
          text: "High-frequency generators produce nearly constant voltage, while conventional generators produce rippling voltage that drops to zero periodically. Constant voltage means consistent X-ray production throughout the exposure, resulting in more uniform, higher-quality images. The reduced voltage ripple also means more effective radiation and better image contrast.",
          textAr: "مولدات التردد العالي تنتج جهداً ثابتاً تقريباً، بينما المولدات التقليدية تنتج جهداً متموجاً ينخفض إلى الصفر بشكل دوري. الجهد الثابت يعني إنتاج أشعة سينية متسق طوال التعريض، مما ينتج صوراً أكثر تجانساً وأعلى جودة."
        }
      },
      {
        type: 'definition',
        english: "What is voltage ripple?",
        arabic: "ما هو تموج الجهد؟",
        answer: {
          text: "Voltage ripple is the variation in voltage output from a generator. Conventional generators produce significant ripple (voltage rises and falls), while high-frequency generators produce minimal ripple (nearly constant voltage). Less ripple means more consistent X-ray production.",
          textAr: "تموج الجهد هو التباين في مخرجات الجهد من المولد. المولدات التقليدية تنتج تموجاً كبيراً (الجهد يرتفع وينخفض)، بينما مولدات التردد العالي تنتج تموجاً بسيطاً (جهد ثابت تقريباً). تموج أقل يعني إنتاج أشعة سينية أكثر اتساقاً."
        }
      }
    ]
  },
  {
    id: 7,
    title: "Operating Console",
    titleAr: "لوحة التحكم",
    image: "/images/page-24.png",
    englishExplanation: "The operating console lets radiologists control two main things: (1) Radiation quantity - controlled by tube current (mA), determines how many X-rays are produced, (2) Radiation quality - controlled by voltage (kVp), determines how penetrating the X-rays are. Together, these controls optimize image quality while minimizing patient radiation dose.",
    arabicExplanation: "تسمح لوحة التحكم للأشعاعيين بالتحكم في شيئين رئيسيين: (1) كمية الإشعاع - يتم التحكم فيها بواسطة تيار الأنبوب (mA)، تحدد عدد الأشعة السينية المنتجة، (2) جودة الإشعاع - يتم التحكم فيها بواسطة الجهد (kVp)، تحدد مدى اختراق الأشعة السينية. معاً، تحسن هذه العناصر جودة الصورة مع تقليل جرعة الإشعاع للمريض.",
    questions: [
      {
        type: 'essay',
        english: "Explain the difference between radiation quantity and radiation quality.",
        arabic: "اشرح الفرق بين كمية الإشعاع وجودة الإشعاع.",
        answer: {
          text: "Radiation quantity refers to the NUMBER of X-rays produced (intensity), controlled by tube current (mA). More mA = more X-rays. Radiation quality refers to how PENETRATING the X-rays are (their ability to pass through tissue), controlled by voltage (kVp). Higher kVp = more penetrating X-rays. Both are needed for good diagnostic images.",
          textAr: "كمية الإشعاع تشير إلى عدد الأشعة السينية المنتجة (الشدة)، يتم التحكم فيها بواسطة تيار الأنبوب (mA). mA أعلى = أشعة سينية أكثر. جودة الإشعاع تشير إلى مدى اختراق الأشعة السينية (قدرتها على المرور عبر الأنسجة)، يتم التحكم فيها بواسطة الجهد (kVp). kVp أعلى = أشعة سينية أكثر اختراقاً."
        }
      },
      {
        type: 'definition',
        english: "Define radiation quantity.",
        arabic: "عرّف كمية الإشعاع.",
        answer: {
          text: "Radiation quantity is the number or intensity of X-rays produced. It is controlled by adjusting the tube current (mA). Increasing mA produces more X-rays; decreasing mA produces fewer X-rays.",
          textAr: "كمية الإشعاع هي عدد أو شدة الأشعة السينية المنتجة. يتم التحكم فيها بواسطة ضبط تيار الأنبوب (mA). زيادة mA تنتج أشعة سينية أكثر؛ تقليل mA ينتج أشعة سينية أقل."
        }
      },
      {
        type: 'completion',
        english: "Radiation _______ refers to the number of X-rays or intensity. (Answer: quantity)",
        arabic: "الإشعاع _______ يشير إلى عدد الأشعة السينية أو الشدة. (الإجابة: الكمية)",
        answer: {
          text: "quantity - because it refers to HOW MANY X-rays are produced, not their penetrating power",
          textAr: "الكمية - لأنها تشير إلى عدد الأشعة السينية المنتجة، وليس قوتها الاخترقة"
        }
      }
    ]
  }
];

export const keyConceptsSummary = {
  english: [
    "X-Ray Tube: Cathode produces electrons, anode receives them and produces X-rays. Anode rotates to manage heat.",
    "Focal Spot: Smaller = sharper images. Heat concentration is the limiting factor for size reduction.",
    "Anode Heel Effect: Uneven X-ray intensity. Anode side has fewer rays, cathode side has more.",
    "Autotransformer: First component. Controls low voltage safely before it's stepped up to high voltage.",
    "Filament Transformer: Heats cathode. Hotter filament = more electrons = higher tube current (mA).",
    "High-Frequency Generator: Produces nearly constant voltage. Better image quality, smaller size, more efficient.",
    "Operating Console: Controls two things - quantity (mA) and quality (kVp) of X-rays for optimal imaging."
  ],
  arabic: [
    "أنبوب الأشعة السينية: الكاثود ينتج الإلكترونات، الأنود يستقبلها وينتج الأشعة السينية. يدور الأنود لإدارة الحرارة.",
    "البقعة البؤرية: أصغر = صور أحد. تركيز الحرارة هو القيد الرئيسي لتقليل الحجم.",
    "تأثير كعب الأنود: شدة أشعة سينية غير متجانسة. جانب الأنود به أشعة أقل، جانب الكاثود به أشعة أكثر.",
    "المحول التلقائي: المكون الأول. يتحكم في الجهد المنخفض بأمان قبل رفعه إلى جهد عالي.",
    "محول الخيط: يسخن الكاثود. خيط أسخن = إلكترونات أكثر = تيار أنبوب أعلى (mA).",
    "مولد التردد العالي: ينتج جهداً ثابتاً تقريباً. جودة صورة أفضل، حجم أصغر، أكثر كفاءة.",
    "لوحة التحكم: تتحكم في شيئين - الكمية (mA) والجودة (kVp) للأشعة السينية للحصول على صور مثالية."
  ]
};

export const learningOutcomes = {
  english: [
    "Understand how X-ray tubes work and produce X-rays",
    "Know why focal spot size affects image quality",
    "Recognize the anode heel effect and its causes",
    "Understand the X-ray power supply system components",
    "Know the advantages of modern high-frequency generators",
    "Control radiation quantity and quality for optimal imaging"
  ],
  arabic: [
    "فهم كيفية عمل أنابيب الأشعة السينية وإنتاج الأشعة السينية",
    "معرفة لماذا يؤثر حجم البقعة البؤرية على جودة الصورة",
    "التعرف على تأثير كعب الأنود وأسبابه",
    "فهم مكونات نظام إمداد الطاقة للأشعة السينية",
    "معرفة مزايا مولدات التردد العالي الحديثة",
    "التحكم في كمية وجودة الإشعاع للحصول على صور مثالية"
  ]
};
