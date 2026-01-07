export interface Question {
  type: 'essay' | 'definition' | 'enumeration' | 'completion';
  english: string | string[];
  arabic: string | string[];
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

export const lectureData: Section[] = [
  {
    id: 1,
    title: "X-Ray Tube and Focal Spot",
    titleAr: "أنبوب الأشعة السينية والبقعة البؤرية",
    image: "/images/page-02.png",
    englishExplanation: "The X-ray tube consists of several key components. The electron beam is accelerated and directed toward the metal anode (target). When high-speed electrons strike the anode, X-rays are generated through the process of bremsstrahlung radiation. The tube also contains a cathode (filament), focusing cup, and rotating targets (rotating anode). The anode rotates to distribute heat and prevent target damage. The X-rays are emitted from the focal spot on the anode surface and directed toward the patient through collimators and coils.",
    arabicExplanation: "يتكون أنبوب الأشعة السينية من عدة مكونات رئيسية. يتم تسريع شعاع الإلكترونات وتوجيهه نحو الهدف المعدني (الأنود). عندما تضرب الإلكترونات عالية السرعة الأنود، يتم توليد الأشعة السينية من خلال عملية إشعاع الكبح. يحتوي الأنبوب أيضاً على الكاثود (الخيط)، وكوب التركيز، والأهداف الدوارة (الأنود الدوار). يدور الأنود لتوزيع الحرارة ومنع تلف الهدف. تُصدر الأشعة السينية من البقعة البؤرية على سطح الأنود وتُوجه نحو المريض من خلال الملفات والمصادات.",
    questions: [
      {
        type: 'essay',
        english: "Why is it important to accelerate electrons before they hit the anode? Explain the physics behind X-ray generation.",
        arabic: "لماذا من المهم تسريع الإلكترونات قبل اصطدامها بالأنود؟ اشرح الفيزياء وراء توليد الأشعة السينية."
      },
      {
        type: 'essay',
        english: "Explain the role of the rotating anode in X-ray tube design and why it is necessary.",
        arabic: "اشرح دور الأنود الدوار في تصميم أنبوب الأشعة السينية ولماذا هو ضروري."
      },
      {
        type: 'definition',
        english: "Define the anode in an X-ray tube.",
        arabic: "عرّف الأنود في أنبوب الأشعة السينية."
      },
      {
        type: 'definition',
        english: "What is bremsstrahlung radiation?",
        arabic: "ما هو إشعاع الكبح (Bremsstrahlung)؟"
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
        ]
      },
      {
        type: 'completion',
        english: "The _______ is accelerated and hits the anode to produce X-rays. (Answer: electron beam)",
        arabic: "يتم تسريع _______ واصطدامه بالأنود لإنتاج الأشعة السينية. (الإجابة: شعاع الإلكترونات)"
      },
      {
        type: 'completion',
        english: "The _______ rotates to distribute heat and prevent damage. (Answer: anode)",
        arabic: "يدور _______ لتوزيع الحرارة ومنع الضرر. (الإجابة: الأنود)"
      }
    ]
  },
  {
    id: 2,
    title: "Focal Spot",
    titleAr: "البقعة البؤرية",
    image: "/images/page-03.png",
    englishExplanation: "The focal spot is the area of the anode's target where X-rays are emitted. It is the most critical factor determining image resolution. The smaller the focal spot, the better the resolution of the resultant image because X-rays originate from a smaller point source. However, as the focal spot size decreases, the heat of the target becomes concentrated into a smaller area, which is the limiting factor to focal spot size. There are two types of focal spots: conventional source (larger focal spot) and microfocus source (smaller focal spot). The microfocus source provides better resolution but generates more heat concentration.",
    arabicExplanation: "البقعة البؤرية هي منطقة هدف الأنود التي تُصدر الأشعة السينية. وهي العامل الأكثر أهمية في تحديد دقة الصورة. كلما كانت البقعة البؤرية أصغر، كانت دقة الصورة الناتجة أفضل لأن الأشعة السينية تنشأ من نقطة مصدر أصغر. ومع ذلك، مع تناقص حجم البقعة البؤرية، تتركز حرارة الهدف في منطقة أصغر، وهذا هو العامل المحدد لحجم البقعة البؤرية. هناك نوعان من البقع البؤرية: المصدر التقليدي (بقعة بؤرية أكبر) ومصدر الميكروفوكس (بقعة بؤرية أصغر).",
    questions: [
      {
        type: 'essay',
        english: "Explain the inverse relationship between focal spot size and image resolution.",
        arabic: "اشرح العلاقة العكسية بين حجم البقعة البؤرية ودقة الصورة."
      },
      {
        type: 'essay',
        english: "Why is heat concentration the limiting factor for reducing focal spot size?",
        arabic: "لماذا يكون تركيز الحرارة العامل المحدد لتقليل حجم البقعة البؤرية؟"
      },
      {
        type: 'definition',
        english: "Define focal spot.",
        arabic: "عرّف البقعة البؤرية."
      },
      {
        type: 'definition',
        english: "What is the difference between conventional source and microfocus source?",
        arabic: "ما الفرق بين المصدر التقليدي ومصدر الميكروفوكس؟"
      },
      {
        type: 'enumeration',
        english: [
          "Anode material",
          "Electron beam intensity",
          "Anode angle",
          "Cooling system efficiency",
          "Target thickness"
        ],
        arabic: [
          "مادة الأنود",
          "شدة شعاع الإلكترونات",
          "زاوية الأنود",
          "كفاءة نظام التبريد",
          "سمك الهدف"
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Anode Heel Effect",
    titleAr: "تأثير كعب الأنود",
    image: "/images/page-06.png",
    englishExplanation: "The anode heel effect is a change in beam intensity and nonuniformity across the X-ray field. On the anode side, there are fewer photons, while on the cathode side, there are more photons. This occurs because X-rays generated at the anode surface must travel through the anode material before exiting, and X-rays generated closer to the cathode side travel a shorter distance through the anode. This results in differential attenuation of the X-ray beam. The heel effect increases as the anode angle decreases, as the source-image/receptor distance decreases, and as the field/area size increases.",
    arabicExplanation: "تأثير كعب الأنود هو تغيير في شدة الشعاع وعدم التجانس عبر حقل الأشعة السينية. على جانب الأنود، هناك عدد أقل من الفوتونات، بينما على جانب الكاثود، هناك عدد أكثر من الفوتونات. يحدث هذا لأن الأشعة السينية المولدة على سطح الأنود يجب أن تنتقل عبر مادة الأنود قبل الخروج، والأشعة السينية المولدة بالقرب من جانب الكاثود تنتقل مسافة أقصر عبر الأنود. ينتج عن هذا التخفيف التفاضلي لشعاع الأشعة السينية. يزداد تأثير الكعب مع تناقص زاوية الأنود، مع تناقص مسافة المصدر/المستقبل، ومع زيادة حجم الحقل/المنطقة.",
    questions: [
      {
        type: 'essay',
        english: "Explain the physical mechanism behind the anode heel effect.",
        arabic: "اشرح الآلية الفيزيائية وراء تأثير كعب الأنود."
      },
      {
        type: 'essay',
        english: "Why does the heel effect become more pronounced with a smaller anode angle?",
        arabic: "لماذا يصبح تأثير الكعب أكثر وضوحاً مع زاوية أنود أصغر؟"
      },
      {
        type: 'definition',
        english: "Define anode heel effect.",
        arabic: "عرّف تأثير كعب الأنود."
      },
      {
        type: 'enumeration',
        english: [
          "Decreasing anode angle",
          "Decreasing source-image/receptor distance (SID)",
          "Increasing field/area size",
          "Increasing X-ray tube current",
          "Longer exposure time"
        ],
        arabic: [
          "تناقص زاوية الأنود",
          "تناقص مسافة المصدر/المستقبل (SID)",
          "زيادة حجم الحقل/المنطقة",
          "زيادة تيار أنبوب الأشعة السينية",
          "وقت تعريض أطول"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Autotransformer",
    titleAr: "المحول التلقائي",
    image: "/images/page-13.png",
    englishExplanation: "The autotransformer is the first component in the X-ray imaging system that receives the main power supply. It provides controlled but variable voltage to the high-voltage transformer. The autotransformer is much safer and easier to control because it operates at low voltage levels. It is easier to increase low voltage to the kilovolt level than to increase it directly and then control its magnitude. The autotransformer uses multiple taps at different voltages, allowing the operator to select a higher or lower voltage tap depending on the intensity of X-ray exposure needed.",
    arabicExplanation: "المحول التلقائي هو المكون الأول في نظام التصوير بالأشعة السينية الذي يستقبل إمداد الطاقة الرئيسي. يوفر جهداً متحكماً فيه لكنه متغير للمحول عالي الجهد. المحول التلقائي أكثر أماناً وأسهل في التحكم لأنه يعمل عند مستويات جهد منخفضة. من الأسهل زيادة الجهد المنخفض إلى مستوى الكيلوفولت ثم التحكم في حجمه بدلاً من زيادته مباشرة. يستخدم المحول التلقائي نقاطاً متعددة عند جهود مختلفة.",
    questions: [
      {
        type: 'essay',
        english: "Explain why the autotransformer is placed first in the X-ray system power supply chain.",
        arabic: "اشرح لماذا يتم وضع المحول التلقائي أولاً في سلسلة إمداد الطاقة لنظام الأشعة السينية."
      },
      {
        type: 'definition',
        english: "Define autotransformer.",
        arabic: "عرّف المحول التلقائي."
      },
      {
        type: 'enumeration',
        english: [
          "Receives main power supply",
          "Provides controlled voltage",
          "Offers variable voltage selection",
          "Protects high-voltage components",
          "Allows operator to select appropriate voltage"
        ],
        arabic: [
          "استقبال إمداد الطاقة الرئيسي",
          "توفير جهد متحكم فيه",
          "توفير خيار جهد متغير",
          "حماية مكونات الجهد العالي",
          "السماح للمشغل باختيار الجهد المناسب"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Filament Transformer",
    titleAr: "محول الخيط",
    image: "/images/page-15.png",
    englishExplanation: "The filament transformer transforms the AC line voltage to supply power for heating the cathode filament. This power can be selected by taps to change the filament heat, which in turn changes the X-ray tube current and total energy delivered to the patient. The X-ray tube current, which crosses from cathode to anode, is measured in milliamperes (mA). The number of electrons emitted by the filament is determined by filament temperature, which is controlled by filament current. Higher filament temperature results in more electron emission, leading to higher X-ray tube current and increased X-ray intensity.",
    arabicExplanation: "يحول محول الخيط جهد خط التيار المتردد لتوفير الطاقة لتسخين خيط الكاثود. يمكن اختيار هذه الطاقة من خلال النقاط لتغيير حرارة الخيط، والتي بدورها تغير تيار أنبوب الأشعة السينية والطاقة الكلية المُسلَّمة للمريض. يتم قياس تيار أنبوب الأشعة السينية، الذي ينتقل من الكاثود إلى الأنود، بالميليأمبير (mA).",
    questions: [
      {
        type: 'essay',
        english: "Explain the relationship between filament temperature and X-ray tube current.",
        arabic: "اشرح العلاقة بين درجة حرارة الخيط وتيار أنبوب الأشعة السينية."
      },
      {
        type: 'definition',
        english: "Define filament transformer.",
        arabic: "عرّف محول الخيط."
      },
      {
        type: 'definition',
        english: "What is X-ray tube current?",
        arabic: "ما هو تيار أنبوب الأشعة السينية؟"
      }
    ]
  },
  {
    id: 6,
    title: "High-Frequency Generator",
    titleAr: "مولد التردد العالي",
    image: "/images/page-22.png",
    englishExplanation: "High-frequency generators produce nearly constant potential voltage waveforms, improving image quality significantly. In high-frequency generators, the rectified power at 60 Hz is inverted to a higher frequency, typically ranging from 500 to 25,000 Hz, and then transformed to high voltage. The main advantage of high-frequency generators is that they produce much smaller size than 60-Hz high-voltage generators, making them more compact and efficient. The nearly constant voltage output means less voltage ripple, resulting in greater radiation quantity and quality. This leads to better image contrast and reduced patient dose for the same diagnostic quality.",
    arabicExplanation: "تنتج مولدات التردد العالي أشكال موجية جهد ثابتة تقريباً، مما يحسن بشكل كبير من جودة الصورة. في مولدات التردد العالي، يتم عكس الطاقة المقوّمة عند 60 هرتز إلى تردد أعلى، عادة يتراوح من 500 إلى 25000 هرتز، ثم يتم تحويلها إلى جهد عالي. الميزة الرئيسية لمولدات التردد العالي هي أنها تنتج حجماً أصغر بكثير من مولدات الجهد العالي بـ 60 هرتز.",
    questions: [
      {
        type: 'essay',
        english: "Explain why high-frequency generators produce better image quality than conventional generators.",
        arabic: "اشرح لماذا تنتج مولدات التردد العالي جودة صورة أفضل من المولدات التقليدية."
      },
      {
        type: 'definition',
        english: "Define high-frequency generator.",
        arabic: "عرّف مولد التردد العالي."
      },
      {
        type: 'definition',
        english: "What is voltage ripple?",
        arabic: "ما هو تموج الجهد؟"
      },
      {
        type: 'enumeration',
        english: [
          "Nearly constant voltage output",
          "Smaller physical size",
          "Greater radiation quantity",
          "Greater radiation quality",
          "Better image contrast"
        ],
        arabic: [
          "مخرجات جهد ثابتة تقريباً",
          "حجم فيزيائي أصغر",
          "كمية إشعاع أكبر",
          "جودة إشعاع أكبر",
          "تباين صورة أفضل"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Operating Console",
    titleAr: "لوحة التحكم",
    image: "/images/page-24.png",
    englishExplanation: "The operating console allows the radiologist to control the X-ray tube current and voltage so that the useful X-ray beam is of proper quantity and quality. Radiation quantity refers to the number of X-rays or intensity of the X-ray beam, which is controlled by adjusting the tube current (measured in mA). Radiation quality refers to the penetrability of the X-ray beam and is expressed in kilovolt peak (kVp) or, more precisely, half-value layer (HVL). The operating console typically includes controls for selecting exposure time, tube current, voltage, and other parameters. Modern consoles often include automatic exposure control (AEC) features that optimize exposure parameters based on the patient and imaging task.",
    arabicExplanation: "تسمح لوحة التحكم للأشعاعي بالتحكم في تيار وجهد أنبوب الأشعة السينية بحيث يكون شعاع الأشعة السينية المفيد بكمية وجودة مناسبة. تشير كمية الإشعاع إلى عدد الأشعة السينية أو شدة شعاع الأشعة السينية، والتي يتم التحكم فيها بواسطة ضبط تيار الأنبوب (يُقاس بـ mA). تشير جودة الإشعاع إلى قابلية اختراق شعاع الأشعة السينية ويتم التعبير عنها بـ ذروة الكيلوفولت (kVp).",
    questions: [
      {
        type: 'essay',
        english: "Explain the difference between radiation quantity and radiation quality.",
        arabic: "اشرح الفرق بين كمية الإشعاع وجودة الإشعاع."
      },
      {
        type: 'definition',
        english: "Define radiation quantity.",
        arabic: "عرّف كمية الإشعاع."
      },
      {
        type: 'definition',
        english: "What is half-value layer (HVL)?",
        arabic: "ما هي طبقة نصف القيمة (HVL)؟"
      },
      {
        type: 'completion',
        english: "Radiation _______ refers to the number of X-rays or intensity of the X-ray beam. (Answer: quantity)",
        arabic: "الإشعاع _______ يشير إلى عدد الأشعة السينية أو شدة شعاع الأشعة السينية. (الإجابة: الكمية)"
      }
    ]
  }
];

export const keyConceptsSummary = {
  english: [
    "X-Ray Tube Components: Understanding the structure and function of X-ray tubes, including cathode, anode, and rotating mechanisms.",
    "Focal Spot: The critical factor determining image resolution, with trade-offs between size and heat concentration.",
    "Anode Heel Effect: The non-uniform distribution of X-rays across the beam due to differential attenuation through the anode material.",
    "Power Supply Components: The autotransformer, filament transformer, timing circuit, high-voltage transformer, and rectifiers working together.",
    "High-Voltage Generation: The process of stepping up voltage and converting AC to DC for efficient X-ray production.",
    "High-Frequency Generators: Modern technology that produces nearly constant voltage for improved image quality and efficiency.",
    "Operating Console: The interface through which radiologists control radiation quantity and quality for optimal diagnostic imaging."
  ],
  arabic: [
    "مكونات أنبوب الأشعة السينية: فهم هيكل ووظيفة أنابيب الأشعة السينية، بما في ذلك الكاثود والأنود وآليات الدوران.",
    "البقعة البؤرية: العامل الحاسم الذي يحدد دقة الصورة، مع المقايضات بين الحجم وتركيز الحرارة.",
    "تأثير كعب الأنود: التوزيع غير المنتظم للأشعة السينية عبر الشعاع بسبب التخفيف التفاضلي عبر مادة الأنود.",
    "مكونات إمداد الطاقة: المحول التلقائي ومحول الخيط ودائرة التوقيت ومحول الجهد العالي والمقوّمات تعمل معاً.",
    "توليد الجهد العالي: عملية رفع الجهد وتحويل التيار المتردد إلى تيار مستمر لإنتاج الأشعة السينية بكفاءة.",
    "مولدات التردد العالي: التكنولوجيا الحديثة التي تنتج جهداً ثابتاً تقريباً لتحسين جودة الصورة والكفاءة.",
    "لوحة التحكم: الواجهة التي يتحكم من خلالها الأشعاعيون بكمية وجودة الإشعاع للحصول على صور تشخيصية مثالية."
  ]
};
