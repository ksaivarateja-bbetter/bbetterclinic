import type { TreatmentCategory } from "./treatments";

export interface MensHealthContent extends TreatmentCategory {
  sections: { heading: string; paragraphs: string[] }[];
  warning: { heading: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  supportingLine?: string;
  conditionCards?: { slug: string; name: string; description: string }[];
}

// Source-verbatim Batch 8 copy; retain the existing category’s prostate safety guidance.
export const MENS_HEALTH_PAGES: MensHealthContent[] = [
  {
    "slug": "mens-health",
    "name": "Men’s Health",
    "icon": "shield",
    "seoTitle": "Men’s Health & Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Explore men’s general wellness and sexual health concerns in a respectful, confidential setting. Discuss your concerns with BBETTER Ayurveda.",
    "h1": "Men’s Health, Wellbeing and Personalised Guidance",
    "intro": "Men’s health concerns can affect energy, confidence, relationships and everyday wellbeing. Some concerns are common but difficult to discuss. At BBETTER Ayurveda, we encourage respectful conversations and an individual assessment of your health history, symptoms and current care before discussing appropriate supportive options.",
    "body": [
      "Men’s health concerns can affect energy, confidence, relationships and everyday wellbeing. Some concerns are common but difficult to discuss. At BBETTER Ayurveda, we encourage respectful conversations and an individual assessment of your health history, symptoms and current care before discussing appropriate supportive options."
    ],
    "conditions": [
      "Men’s Wellness",
      "Sexual Wellness Concerns"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Introduction",
        "paragraphs": [
          "Men’s wellbeing includes physical health, emotional wellbeing, reproductive health and sexual health. Changes in energy, mood or sexual function can have many possible causes, including underlying health conditions, medicines, stress and lifestyle factors. Avoid self-diagnosis or unverified performance products. A qualified healthcare professional can help identify whether further evaluation or specialist care is needed."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I discuss personal or sensitive concerns during a consultation?",
        "a": "Yes. Sensitive concerns should be discussed respectfully and privately with a qualified clinician. You may ask how your information is handled."
      },
      {
        "q": "Are sexual-health concerns always related to age?",
        "a": "No. They can occur at different ages and may have several contributing factors, including health conditions, medicines and psychological or relationship factors."
      },
      {
        "q": "Can lifestyle changes improve men’s wellbeing?",
        "a": "Healthy routines may support general health, but persistent symptoms need assessment. Advice should be appropriate to your medical circumstances."
      },
      {
        "q": "Can Ayurveda replace specialist care?",
        "a": "No. Traditional wellness approaches must not delay or replace medical assessment, prescribed treatment or specialist care when needed."
      }
    ],
    "relatedConditions": [
      "mens-wellness",
      "sexual-wellness-concerns"
    ],
    "supportingLine": "Your concerns deserve a respectful conversation and appropriate care.",
    "conditionCards": [
      {
        "slug": "mens-wellness",
        "name": "Men’s Wellness",
        "description": "Discuss general wellbeing, energy, healthy routines and concerns that may affect everyday quality of life."
      },
      {
        "slug": "sexual-wellness-concerns",
        "name": "Sexual Wellness Concerns",
        "description": "Explore sexual-health concerns in a private, respectful setting, with appropriate assessment and referral when needed."
      }
    ],
    "monitoringNote": "Prostate symptoms should be evaluated by a urologist. Please continue any prescribed treatment and follow-up tests.",
    "warning": {
      "heading": "When to seek urgent care",
      "paragraphs": [
        "Seek urgent medical care if you cannot pass urine, see blood in your urine, or have severe pain with fever."
      ]
    }
  },
  {
    "slug": "mens-wellness",
    "name": "Men’s Wellness",
    "icon": "shield",
    "seoTitle": "Men’s Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Explore men’s general wellbeing, healthy routines and personalised wellness guidance. Book a consultation at BBETTER Ayurveda.",
    "h1": "Support Your Everyday Health and Wellbeing",
    "intro": "Men’s wellness includes physical health, emotional wellbeing, sleep, nutrition, activity and preventive healthcare. Changes in energy, mood or day-to-day functioning may have many causes. A personalised discussion can help identify concerns and whether medical assessment is appropriate.",
    "body": [
      "Men’s wellness includes physical health, emotional wellbeing, sleep, nutrition, activity and preventive healthcare. Changes in energy, mood or day-to-day functioning may have many causes. A personalised discussion can help identify concerns and whether medical assessment is appropriate."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Understanding men’s wellness",
        "paragraphs": [
          "Wellness is broader than fitness or physical strength. It includes managing ongoing health conditions, emotional wellbeing, sleep, nutrition, physical activity, preventive screening and seeking care when symptoms arise. Individual needs vary with age, health history and circumstances."
        ]
      },
      {
        "heading": "Concerns worth discussing",
        "paragraphs": [
          "You may wish to discuss persistent tiredness, changes in sleep, mood concerns, changes in weight, reduced exercise tolerance, urinary symptoms or other changes affecting everyday life. These symptoms are not a diagnosis and may need assessment."
        ]
      },
      {
        "heading": "Why a health assessment matters",
        "paragraphs": [
          "A clinician may review medical history, current medicines, symptoms, family history and lifestyle. Depending on your circumstances, they may recommend examination, tests, preventive screening or referral. Do not assume symptoms are simply due to age or stress."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda includes traditional approaches to daily routine, food practices and general wellbeing. A qualified practitioner may discuss whether a supportive approach is suitable after reviewing health status and current treatment. Do not use traditional products as a substitute for diagnosis or prescribed care."
        ]
      },
      {
        "heading": "Everyday health habits",
        "paragraphs": [
          "Where appropriate, aim for regular physical activity, balanced meals, adequate sleep, avoiding tobacco, limiting alcohol and keeping up with recommended health checks. Ask a healthcare professional what changes are safe for your circumstances."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What does men’s wellness include?",
        "a": "It can include physical health, emotional wellbeing, sleep, nutrition, activity, preventive care and sexual or reproductive health. Priorities depend on your health and circumstances."
      },
      {
        "q": "Is low energy always due to low testosterone?",
        "a": "No. Low energy has many possible causes, including sleep problems, anaemia, thyroid conditions, mood concerns, medication effects and other health issues. Testing should be guided by a clinician."
      },
      {
        "q": "Should men have regular health checks?",
        "a": "Recommended checks depend on age, personal and family history, risk factors and clinical guidance. Discuss an appropriate preventive-care plan with a healthcare professional."
      },
      {
        "q": "Can Ayurveda support general wellness?",
        "a": "A qualified practitioner can discuss traditional wellness approaches where appropriate. They should complement, not replace, recommended preventive care and treatment."
      },
      {
        "q": "Can I take wellness or testosterone-booster supplements without advice?",
        "a": "It is safer not to self-prescribe. Products may contain undisclosed ingredients, cause side effects or interact with medicines. Discuss supplements with a qualified professional."
      }
    ],
    "relatedConditions": [
      "mens-health",
      "sexual-wellness-concerns"
    ],
    "warning": {
      "heading": "When to seek medical advice",
      "paragraphs": [
        "Arrange assessment for persistent fatigue, unexplained weight change, ongoing low mood, urinary changes, reduced exercise tolerance or other new or worsening symptoms. Seek urgent care for chest pain, severe breathlessness, fainting, sudden weakness, severe abdominal pain or another acute emergency."
      ]
    }
  },
  {
    "slug": "sexual-wellness-concerns",
    "name": "Sexual Wellness Concerns",
    "icon": "shield",
    "seoTitle": "Sexual Wellness Consultation | Confidential Men’s Health Support | BBETTER Ayurveda",
    "seoDescription": "Discuss men’s sexual-health concerns respectfully and privately. Learn why assessment matters and explore appropriate consultation at BBETTER Ayurveda.",
    "h1": "A Respectful, Private Approach to Sexual Wellness",
    "intro": "Sexual wellbeing can be influenced by physical health, emotional wellbeing, medicines, stress, relationships and other factors. Changes in desire, erections, ejaculation or sexual comfort can be distressing, but they are health concerns—not a reason for shame. A qualified assessment can help identify possible causes and appropriate next steps.",
    "body": [
      "Sexual wellbeing can be influenced by physical health, emotional wellbeing, medicines, stress, relationships and other factors. Changes in desire, erections, ejaculation or sexual comfort can be distressing, but they are health concerns—not a reason for shame. A qualified assessment can help identify possible causes and appropriate next steps."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What are sexual wellness concerns?",
        "paragraphs": [
          "These can include changes in sexual desire, difficulty getting or maintaining an erection, ejaculation concerns, pain or discomfort during sexual activity, or worries affecting confidence and relationships. These concerns vary and should be discussed without judgement."
        ]
      },
      {
        "heading": "Possible contributing factors",
        "paragraphs": [
          "Sexual function may be influenced by cardiovascular health, diabetes, hormonal or neurological conditions, mental health, sleep, relationship factors, alcohol or tobacco use, and some prescription medicines. More than one factor may be involved. This is not a diagnosis."
        ]
      },
      {
        "heading": "Why professional assessment matters",
        "paragraphs": [
          "A healthcare professional may ask about the nature and duration of symptoms, general health, medicines and relevant emotional or relationship factors. Examination, laboratory tests or referral to a urologist, endocrinologist or mental-health professional may be appropriate."
        ]
      },
      {
        "heading": "Erectile and ejaculation concerns",
        "paragraphs": [
          "Difficulty with erections or concerns about ejaculation can have several causes. Persistent or new symptoms deserve assessment, as they can sometimes be associated with broader health issues. Avoid online claims or unverified products promising rapid performance results."
        ]
      },
      {
        "heading": "Libido and fertility concerns",
        "paragraphs": [
          "Changes in sexual desire and concerns about fertility are different issues and require appropriate evaluation. Fertility assessment may involve both partners where relevant. Do not start hormone products or fertility supplements without medical guidance."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda has traditional approaches to wellbeing. A qualified practitioner may discuss supportive care only after reviewing individual circumstances and relevant medical evaluation. Such care must not replace urological, endocrine, fertility or psychological assessment when needed."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is it normal to feel embarrassed about sexual-health concerns?",
        "a": "Many people find these topics difficult to discuss. They are legitimate health concerns, and a qualified clinician should approach them respectfully."
      },
      {
        "q": "Can erectile difficulties be a sign of another health condition?",
        "a": "They can sometimes be associated with cardiovascular, metabolic, hormonal, neurological or psychological factors. A clinician can assess whether further evaluation is needed."
      },
      {
        "q": "Does premature ejaculation always need treatment?",
        "a": "Not every variation in ejaculation timing is a medical disorder. If it is persistent, distressing or affecting wellbeing, a qualified professional can discuss assessment and options."
      },
      {
        "q": "Can stress or anxiety affect sexual function?",
        "a": "Stress and anxiety can contribute for some people, but they are not the only possible causes. Persistent symptoms should be assessed rather than automatically attributed to stress."
      },
      {
        "q": "Can Ayurveda cure erectile dysfunction or improve performance?",
        "a": "No cure or performance outcome should be promised. A qualified practitioner may discuss traditional supportive approaches where appropriate, but medical assessment and evidence-based care should not be delayed or replaced."
      },
      {
        "q": "Should I stop medicines if I think they affect sexual function?",
        "a": "No. Some medicines can affect sexual function, but stopping them suddenly may be harmful. Speak with the prescribing clinician about your concerns and possible alternatives."
      },
      {
        "q": "Are online sexual-performance products safe?",
        "a": "Not necessarily. Some products may contain undeclared drug ingredients or interact dangerously with prescribed medicines. Avoid unverified products and seek professional advice."
      },
      {
        "q": "When is sexual-health pain an emergency?",
        "a": "Sudden severe testicular pain, major genital injury, or an erection lasting four hours or longer requires emergency medical assessment. Do not wait for a routine clinic appointment."
      }
    ],
    "relatedConditions": [
      "mens-health",
      "mens-wellness"
    ],
    "warning": {
      "heading": "When to seek medical help",
      "paragraphs": [
        "Arrange assessment for persistent erectile difficulties, ongoing ejaculation concerns, pain, blood in urine or semen, new urinary symptoms, testicular changes or distress affecting wellbeing. Seek emergency care for an erection lasting four hours or longer, sudden severe testicular pain, significant genital injury, or chest pain or severe breathlessness during sexual activity."
      ]
    }
  }
];

export const getMensHealthPage = (slug: string) => MENS_HEALTH_PAGES.find((page) => page.slug === slug);
