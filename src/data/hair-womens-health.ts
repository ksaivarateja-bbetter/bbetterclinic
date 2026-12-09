import type { TreatmentCategory } from "./treatments";

export interface HairWomensHealthContent extends TreatmentCategory {
  sections: { heading: string; paragraphs: string[] }[];
  warning: { heading: string; paragraphs: string[]; emergency: boolean };
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  supportingLine?: string;
  conditionCards?: { slug: string; name: string; description: string }[];
}

// Source-verbatim Batch 9 copy; preserve the existing category’s monitoring and urgent-care safeguards.
export const HAIR_WOMENS_HEALTH_PAGES: HairWomensHealthContent[] = [
  {
    "slug": "hair-womens-health",
    "name": "Hair & Women’s Health",
    "icon": "flower",
    "seoTitle": "Hair & Women’s Health Consultation | BBETTER Ayurveda",
    "seoDescription": "Explore hair fall, PCOS, menstrual irregularities and women’s wellness concerns with respectful, personalised guidance at BBETTER Ayurveda.",
    "h1": "Support for Hair Health and Women’s Wellbeing",
    "intro": "Hair changes, menstrual concerns and other women’s health experiences can affect comfort, confidence and everyday life. These concerns may have different underlying causes and deserve individual attention. At BBETTER Ayurveda, a consultation begins with understanding your symptoms, health history and current care before discussing appropriate supportive options.",
    "body": [
      "Hair changes, menstrual concerns and other women’s health experiences can affect comfort, confidence and everyday life. These concerns may have different underlying causes and deserve individual attention. At BBETTER Ayurveda, a consultation begins with understanding your symptoms, health history and current care before discussing appropriate supportive options."
    ],
    "conditions": [
      "Hair Fall",
      "PCOS",
      "Menstrual Irregularities",
      "Women’s Wellness"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Introduction",
        "paragraphs": [
          "Women’s health needs can change across different life stages. Hair fall, irregular periods, PCOS-related concerns and changes in general wellbeing may be influenced by hormonal, nutritional, metabolic, dermatological, medication-related or other factors. A website cannot determine the cause. A qualified healthcare professional can help assess symptoms and identify when tests or specialist care may be needed."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can hair fall and menstrual changes be connected?",
        "a": "They can sometimes share contributing factors, including hormonal or nutritional issues, but they do not always have the same cause. A healthcare professional can assess each concern."
      },
      {
        "q": "Does irregular menstruation always mean PCOS?",
        "a": "No. Menstrual changes can have several causes. PCOS is one possibility among others and requires appropriate clinical assessment."
      },
      {
        "q": "Can Ayurveda replace a gynaecologist or dermatologist?",
        "a": "No. Traditional wellness approaches must not delay or replace medical evaluation or specialist care when needed."
      },
      {
        "q": "Can I discuss sensitive concerns privately?",
        "a": "You can ask the clinic about its privacy practices and discuss sensitive health concerns directly with a qualified clinician. The website should not collect intimate details through public forms."
      }
    ],
    "relatedConditions": [
      "hair-fall",
      "pcos",
      "menstrual-irregularities",
      "womens-wellness"
    ],
    "supportingLine": "Your health concerns deserve time, care and a respectful conversation.",
    "conditionCards": [
      {
        "slug": "hair-fall",
        "name": "Hair Fall",
        "description": "Understand common patterns of hair shedding and why persistent or sudden hair loss may need assessment."
      },
      {
        "slug": "pcos",
        "name": "PCOS",
        "description": "Learn about polycystic ovary syndrome, its varied features and the importance of individual medical assessment."
      },
      {
        "slug": "menstrual-irregularities",
        "name": "Menstrual Irregularities",
        "description": "Explore changes in menstrual timing, flow or symptoms and when to seek medical advice."
      },
      {
        "slug": "womens-wellness",
        "name": "Women’s Wellness",
        "description": "Discuss general wellbeing and health concerns across different life stages in a respectful setting."
      }
    ],
    "monitoringNote": "Iron deficiency and hormonal conditions need blood tests and medical follow-up. Please continue prescribed iron, hormone or other medicines unless your treating doctor advises otherwise.",
    "warning": {
      "heading": "When to seek urgent care",
      "paragraphs": [
        "Seek urgent medical care for very heavy bleeding, fainting, severe breathlessness or bleeding after menopause."
      ],
      "emergency": true
    }
  },
  {
    "slug": "hair-fall",
    "name": "Hair Fall",
    "icon": "flower",
    "seoTitle": "Hair Fall Consultation & Scalp Health | BBETTER Ayurveda",
    "seoDescription": "Learn about common hair-fall patterns, possible contributing factors and when to seek assessment. Discuss your concerns at BBETTER Ayurveda.",
    "h1": "Understand Hair Fall and Scalp Health",
    "intro": "Hair shedding is part of the normal hair cycle, but noticeable, persistent or sudden hair loss can be concerning. Hair fall may have several causes, and the right approach depends on the pattern, duration, scalp condition and overall health. Avoid self-diagnosis or relying on products that promise guaranteed regrowth.",
    "body": [
      "Hair shedding is part of the normal hair cycle, but noticeable, persistent or sudden hair loss can be concerning. Hair fall may have several causes, and the right approach depends on the pattern, duration, scalp condition and overall health. Avoid self-diagnosis or relying on products that promise guaranteed regrowth."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What is hair fall?",
        "paragraphs": [
          "Hair shedding can range from temporary increased shedding to gradual thinning or distinct areas of hair loss. Different patterns can have different causes. A qualified clinician or dermatologist can assess the scalp, hair-loss pattern and relevant health history."
        ]
      },
      {
        "heading": "Common patterns and signs",
        "paragraphs": [
          "People may notice more hair on a comb or pillow, widening of the parting, gradual thinning, a receding hairline, patchy hair loss, scalp itching or scaling. These signs do not identify the cause on their own."
        ]
      },
      {
        "heading": "Possible contributing factors",
        "paragraphs": [
          "Hair changes may be associated with hereditary patterns, recent illness, stress, nutritional deficiencies, thyroid conditions, hormonal changes, scalp disorders, certain medicines or hair-care practices. Multiple factors can occur together. This list is not a diagnosis."
        ]
      },
      {
        "heading": "Why assessment matters",
        "paragraphs": [
          "A healthcare professional may ask when the hair loss began, whether it is diffuse or patchy, recent illness or life events, diet, medicines, menstrual or hormonal changes and scalp symptoms. Examination or selected tests may be recommended. Sudden, patchy, painful or scarring hair loss should be assessed promptly."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda includes traditional approaches to personal care and wellbeing. A qualified practitioner may discuss supportive options after reviewing the cause being considered, scalp condition, health history and current treatment. Traditional oils or therapies should not be presented as proven cures or substitutes for dermatological care."
        ]
      },
      {
        "heading": "Gentle hair and scalp care",
        "paragraphs": [
          "Use gentle hair handling, avoid hairstyles that pull tightly, limit harsh chemical or heat treatments if they worsen breakage, and seek advice for persistent scalp irritation. Do not start high-dose supplements without checking whether a deficiency exists and whether supplementation is appropriate."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is losing some hair every day normal?",
        "a": "Some daily shedding is part of the normal hair cycle. A noticeable increase, visible thinning or persistent shedding should be assessed in context."
      },
      {
        "q": "Can stress cause hair fall?",
        "a": "Stressful events can be associated with some types of increased shedding, but hair loss has many possible causes. Do not assume stress is the explanation without assessment."
      },
      {
        "q": "Does hair oil permanently stop hair fall?",
        "a": "No product should be presented as a guaranteed or permanent solution. The appropriate approach depends on the underlying cause and scalp condition."
      },
      {
        "q": "Should I take biotin or other supplements for hair growth?",
        "a": "Do not start supplements automatically. They may be unnecessary or unsuitable, and excessive intake of some nutrients can be harmful. Discuss testing and supplementation with a healthcare professional."
      },
      {
        "q": "When should I see a dermatologist?",
        "a": "Seek assessment for sudden or patchy loss, scalp inflammation, pain, scaling, scarring or persistent thinning."
      }
    ],
    "relatedConditions": [
      "hair-womens-health",
      "pcos",
      "menstrual-irregularities",
      "womens-wellness"
    ],
    "warning": {
      "heading": "When to seek medical advice",
      "paragraphs": [
        "Arrange assessment for persistent or worsening hair loss, sudden patchy loss, scalp pain, redness, scaling, sores or suspected scarring. Seek prompt medical advice if hair loss occurs with other new symptoms such as marked fatigue, unexplained weight changes or menstrual changes."
      ],
      "emergency": false
    }
  },
  {
    "slug": "pcos",
    "name": "PCOS",
    "icon": "flower",
    "seoTitle": "PCOS Consultation & Women’s Health | BBETTER Ayurveda",
    "seoDescription": "Understand PCOS, its varied symptoms and why individual medical assessment matters. Explore a consultation at BBETTER Ayurveda.",
    "h1": "Understand PCOS with Individualised Health Guidance",
    "intro": "Polycystic ovary syndrome (PCOS) is a common hormonal and metabolic condition that can affect people in different ways. Experiences may include irregular periods, acne, increased facial or body hair, scalp hair thinning or metabolic concerns. Not everyone has the same symptoms, and diagnosis requires appropriate clinical assessment.",
    "body": [
      "Polycystic ovary syndrome (PCOS) is a common hormonal and metabolic condition that can affect people in different ways. Experiences may include irregular periods, acne, increased facial or body hair, scalp hair thinning or metabolic concerns. Not everyone has the same symptoms, and diagnosis requires appropriate clinical assessment."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What is PCOS?",
        "paragraphs": [
          "PCOS is a complex condition involving hormonal and metabolic features. The term does not mean that every person has ovarian cysts. Diagnosis is made by a qualified healthcare professional using appropriate criteria and by considering other possible causes."
        ]
      },
      {
        "heading": "Possible signs and symptoms",
        "paragraphs": [
          "Some people experience irregular or absent periods, acne, increased facial or body hair, scalp hair thinning, weight-related concerns or difficulty with ovulation. Some people have few obvious symptoms. A symptom list alone cannot confirm PCOS."
        ]
      },
      {
        "heading": "Why diagnosis and follow-up matter",
        "paragraphs": [
          "A clinician may review menstrual history, symptoms, medical history and metabolic risk factors. Depending on the individual, examination, blood tests or ultrasound may be considered. Other conditions can resemble PCOS and may need to be ruled out."
        ]
      },
      {
        "heading": "Health considerations",
        "paragraphs": [
          "PCOS can be associated with metabolic health concerns and, for some people, challenges with ovulation or fertility. Risks and care needs vary. A clinician can discuss appropriate monitoring and management based on individual goals and health status."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda has traditional approaches to wellbeing, daily routine and food practices. A qualified practitioner may discuss supportive care where appropriate, coordinated with the person's medical assessment and current treatment. Do not claim that Ayurveda cures PCOS, removes ovarian cysts, restores fertility or guarantees cycle regulation."
        ]
      },
      {
        "heading": "Daily wellbeing and ongoing care",
        "paragraphs": [
          "Balanced nutrition, physical activity, adequate sleep and sustainable health routines may form part of an overall care plan. Recommendations should be individualised and should not involve extreme diets, unsafe weight-loss claims or blame. Continue clinician-recommended monitoring and medicines."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does having ovarian cysts automatically mean PCOS?",
        "a": "No. Ovarian cysts can occur for several reasons, and PCOS diagnosis is based on a broader clinical assessment."
      },
      {
        "q": "Can PCOS occur in people who are not overweight?",
        "a": "Yes. PCOS can affect people across different body sizes. Body weight alone neither confirms nor rules out PCOS."
      },
      {
        "q": "Can PCOS be cured permanently?",
        "a": "Do not rely on cure or permanent-reversal claims. PCOS is a long-term condition that can be managed with individualised care and appropriate follow-up."
      },
      {
        "q": "Does PCOS always cause infertility?",
        "a": "No. PCOS does not mean a person cannot become pregnant. Fertility experiences vary, and anyone concerned about ovulation or conception should seek appropriate medical advice."
      },
      {
        "q": "Should I stop hormonal medication and try natural treatment?",
        "a": "No. Do not stop or change prescribed hormonal or other medicines without speaking to the prescribing clinician."
      },
      {
        "q": "Can Ayurveda support someone with PCOS?",
        "a": "A qualified practitioner may discuss traditional supportive wellness approaches where appropriate, but these must not replace diagnosis, monitoring or evidence-based PCOS care."
      }
    ],
    "relatedConditions": [
      "hair-womens-health",
      "hair-fall",
      "menstrual-irregularities",
      "womens-wellness"
    ],
    "warning": {
      "heading": "When to seek medical advice",
      "paragraphs": [
        "Arrange assessment for persistently irregular or absent periods, new or worsening symptoms, or concerns about metabolic or reproductive health. Seek urgent medical care for very heavy bleeding with dizziness or fainting, severe pelvic pain, or possible pregnancy accompanied by pain or bleeding."
      ],
      "emergency": true
    }
  },
  {
    "slug": "menstrual-irregularities",
    "name": "Menstrual Irregularities",
    "icon": "flower",
    "seoTitle": "Menstrual Irregularities Consultation | BBETTER Ayurveda",
    "seoDescription": "Learn about changes in menstrual timing, flow and symptoms, and when medical assessment is important. Discuss your concerns at BBETTER Ayurveda.",
    "h1": "Understand Changes in Your Menstrual Cycle",
    "intro": "Menstrual cycles can vary, but new, persistent or disruptive changes in timing, flow or pain deserve attention. Irregular periods can have several possible causes, including hormonal changes, PCOS, thyroid conditions, stress, changes in weight, medicines and pregnancy. A qualified healthcare professional can help assess the reason.",
    "body": [
      "Menstrual cycles can vary, but new, persistent or disruptive changes in timing, flow or pain deserve attention. Irregular periods can have several possible causes, including hormonal changes, PCOS, thyroid conditions, stress, changes in weight, medicines and pregnancy. A qualified healthcare professional can help assess the reason."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What are menstrual irregularities?",
        "paragraphs": [
          "Menstrual irregularities may include periods that are unusually frequent, infrequent, unpredictable, absent, prolonged or associated with a change in bleeding pattern. What is typical can vary with age and life stage. New changes should be considered in context."
        ]
      },
      {
        "heading": "Changes worth discussing",
        "paragraphs": [
          "You may wish to discuss missed periods, cycles that have become unpredictable, bleeding between periods, unusually heavy or prolonged bleeding, significant cramps or a change from your usual pattern. Keep a record of dates, duration and symptoms if helpful."
        ]
      },
      {
        "heading": "Possible contributing factors",
        "paragraphs": [
          "Menstrual changes may be associated with pregnancy, PCOS, thyroid conditions, changes in weight or activity, stress, perimenopause, some medicines or other gynaecological conditions. A symptom alone cannot establish the cause."
        ]
      },
      {
        "heading": "Why assessment matters",
        "paragraphs": [
          "A clinician may ask about cycle pattern, age, pregnancy possibility, medicines, pain, bleeding amount and other symptoms. Depending on the circumstances, pregnancy testing, blood tests, examination or imaging may be appropriate. Do not self-diagnose or delay assessment for persistent changes."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda includes traditional approaches to general wellbeing. A qualified practitioner may discuss supportive options only after considering the person's health history and any need for gynaecological evaluation. Do not claim that a therapy or product guarantees cycle regularity or treats the underlying cause."
        ]
      },
      {
        "heading": "Tracking and practical care",
        "paragraphs": [
          "Recording cycle dates, bleeding duration, pain and related symptoms can help a clinician understand changes. Avoid self-medicating with hormones or unverified period-regulating products. If pregnancy is possible, follow appropriate testing and medical advice."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are irregular periods always caused by PCOS?",
        "a": "No. There are several possible causes, including pregnancy, thyroid conditions, life-stage changes, stress, medicines and gynaecological conditions."
      },
      {
        "q": "Can stress affect menstrual cycles?",
        "a": "Stress may affect cycles for some people, but it should not automatically be assumed to be the cause. Persistent or new changes deserve assessment."
      },
      {
        "q": "When should a missed period be checked?",
        "a": "If pregnancy is possible, consider an appropriate pregnancy test and seek medical advice. Repeated missed periods or a significant change from your usual cycle should also be assessed."
      },
      {
        "q": "Is heavy menstrual bleeding normal?",
        "a": "Bleeding that is unusually heavy, prolonged or affecting daily life should be discussed with a healthcare professional. Seek urgent care if heavy bleeding is accompanied by faintness or severe weakness."
      },
      {
        "q": "Can I use herbal products to make my period regular?",
        "a": "Do not self-prescribe products intended to alter menstruation. They may be unsuitable, interact with medicines or delay diagnosis of an underlying cause."
      }
    ],
    "relatedConditions": [
      "hair-womens-health",
      "hair-fall",
      "pcos",
      "womens-wellness"
    ],
    "warning": {
      "heading": "When to seek medical advice",
      "paragraphs": [
        "Arrange assessment for repeated missed periods, persistent irregularity, bleeding between periods, bleeding after menopause or heavy/prolonged bleeding. Seek urgent care for very heavy bleeding with faintness, severe pelvic or abdominal pain, or possible pregnancy with pain or bleeding."
      ],
      "emergency": true
    }
  },
  {
    "slug": "womens-wellness",
    "name": "Women’s Wellness",
    "icon": "flower",
    "seoTitle": "Women’s Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Discuss women’s general wellbeing and health concerns across life stages with respectful, personalised guidance at BBETTER Ayurveda.",
    "h1": "Care and Guidance for Women’s Wellbeing",
    "intro": "Women’s health includes physical, emotional and reproductive wellbeing across different life stages. Health priorities can change over time, and symptoms deserve attention without assumptions or judgement. A personalised consultation can help clarify concerns and whether medical evaluation or specialist care is appropriate.",
    "body": [
      "Women’s health includes physical, emotional and reproductive wellbeing across different life stages. Health priorities can change over time, and symptoms deserve attention without assumptions or judgement. A personalised consultation can help clarify concerns and whether medical evaluation or specialist care is appropriate."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What does women’s wellness include?",
        "paragraphs": [
          "Women’s wellness is broad and may include menstrual and reproductive health, sleep, emotional wellbeing, nutrition, bone and metabolic health, preventive screening and changes associated with different life stages. Individual needs vary."
        ]
      },
      {
        "heading": "Concerns worth discussing",
        "paragraphs": [
          "You may wish to discuss changes in energy, sleep, mood, menstrual patterns, menopausal symptoms, general discomfort or other changes affecting daily life. These experiences may have different causes and should not be self-diagnosed."
        ]
      },
      {
        "heading": "Health across different life stages",
        "paragraphs": [
          "Health needs may change during adolescence, reproductive years, pregnancy planning, pregnancy, postpartum recovery and perimenopause or menopause. Advice should be appropriate to the person's current life stage, medical history and goals."
        ]
      },
      {
        "heading": "Why assessment matters",
        "paragraphs": [
          "A qualified healthcare professional may review symptoms, health history, medicines and relevant screening needs. Tests or referral may be recommended based on the person's circumstances. Do not delay recommended gynaecological or other medical care."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda includes traditional approaches to daily routine, food practices and wellbeing. A qualified practitioner may discuss supportive options where appropriate after reviewing health status, pregnancy possibility, medicines and other care. These approaches should not replace evidence-based diagnosis, preventive screening or treatment."
        ]
      },
      {
        "heading": "Everyday wellbeing",
        "paragraphs": [
          "Where suitable, supportive habits may include balanced nutrition, regular activity, adequate sleep, stress support and keeping up with recommended health checks. Avoid extreme diets, unverified hormone-balancing products or advice that is not appropriate to your health."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does women’s wellness only mean reproductive health?",
        "a": "No. It includes physical, emotional and general health, preventive care and wellbeing across different life stages."
      },
      {
        "q": "Can I discuss menopause-related concerns?",
        "a": "Yes. Changes around perimenopause and menopause can be discussed with a qualified healthcare professional, who can explain appropriate assessment and care options."
      },
      {
        "q": "Can Ayurveda replace regular gynaecological check-ups?",
        "a": "No. Traditional wellness approaches should not replace recommended preventive screening, medical assessment or specialist care."
      },
      {
        "q": "Should I take hormone-balancing supplements?",
        "a": "Avoid self-prescribing. Products marketed for hormone balance may have uncertain ingredients, side effects or interactions. Discuss symptoms and supplements with a qualified professional."
      },
      {
        "q": "Can I receive wellness care during pregnancy?",
        "a": "Pregnancy requires specific clinical guidance. Always inform the clinician if you are pregnant, may be pregnant or planning pregnancy before using any medicine, herb, supplement or therapy."
      }
    ],
    "relatedConditions": [
      "hair-womens-health",
      "hair-fall",
      "pcos",
      "menstrual-irregularities"
    ],
    "warning": {
      "heading": "When to seek medical help",
      "paragraphs": [
        "Seek medical advice for persistent or worsening symptoms, unusual bleeding, new pelvic pain, breast changes, or concerns during pregnancy or after childbirth. Seek urgent care for severe pelvic or abdominal pain, heavy bleeding with faintness, chest pain, severe breathlessness, or pregnancy-related pain or bleeding."
      ],
      "emergency": true
    }
  }
];

export const getHairWomensHealthPage = (slug: string) => HAIR_WOMENS_HEALTH_PAGES.find((page) => page.slug === slug);
