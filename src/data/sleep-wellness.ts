import type { TreatmentCategory } from "./treatments";

export interface SleepWellnessContent extends TreatmentCategory {
  sections: { heading: string; paragraphs: string[] }[];
  warning?: { heading: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string }[];
}

// Verbatim original Word paragraphs; preview pending qualified clinic review.
export const SLEEP_WELLNESS_PAGES: SleepWellnessContent[] = [
  {
    "slug": "sleep-general-wellness",
    "name": "Sleep & General Wellness",
    "icon": "moon",
    "seoTitle": "Sleep & General Wellness | BBETTER Ayurveda",
    "seoDescription": "Explore stress, sleep concerns and fatigue with a personalised consultation at BBETTER Ayurveda. Understand supportive wellness options and when medical assessment is important.",
    "h1": "Support for Better Rest, Balance and Everyday Wellbeing",
    "intro": "Stress, changes in sleep and ongoing tiredness can affect daily routines, concentration and quality of life. These concerns can have many possible causes. At BBETTER Ayurveda, a consultation begins with understanding your symptoms, health history and current care before discussing appropriate supportive options.",
    "body": [
      "Stress, changes in sleep and ongoing tiredness can affect daily routines, concentration and quality of life. These concerns can have many possible causes. At BBETTER Ayurveda, a consultation begins with understanding your symptoms, health history and current care before discussing appropriate supportive options."
    ],
    "conditions": [
      "Stress",
      "Sleep Disturbances",
      "Fatigue"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Introduction",
        "paragraphs": [
          "Feeling stressed, sleeping poorly or experiencing persistent tiredness does not always point to one single cause. Work patterns, emotional strain, lifestyle habits, medicines and underlying health conditions may all play a role. A careful assessment helps identify whether additional medical evaluation is needed and whether supportive wellness care may be appropriate."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can stress, sleep problems and fatigue be connected?",
        "a": "They can occur together, but one does not always cause the others. Persistent symptoms may have several contributing factors and should be assessed in context."
      },
      {
        "q": "Can Ayurveda support general wellbeing?",
        "a": "A qualified practitioner can discuss traditional Ayurvedic wellness approaches where appropriate. Suitability depends on the individual's health, medicines and clinical circumstances."
      },
      {
        "q": "Should I book a consultation if I feel tired all the time?",
        "a": "If tiredness is persistent, unexplained or affecting daily activities, arrange an assessment with a qualified healthcare professional. Do not assume it is only due to stress or poor sleep."
      },
      {
        "q": "Can I stop my current medicines and try a natural approach?",
        "a": "No. Do not stop or change prescribed medicines without speaking to the clinician who prescribed them."
      }
    ],
    "relatedConditions": [
      "stress",
      "sleep-disturbances",
      "fatigue"
    ],
    "conditionCards": [
      {
        "slug": "stress",
        "name": "Stress",
        "description": "Understand ongoing stress, its effect on everyday wellbeing and supportive ways to care for yourself."
      },
      {
        "slug": "sleep-disturbances",
        "name": "Sleep Disturbances",
        "description": "Explore changes in sleep quality, difficulty falling asleep, frequent waking or unrefreshing sleep."
      },
      {
        "slug": "fatigue",
        "name": "Fatigue",
        "description": "Learn about persistent tiredness and why it is important to consider possible underlying causes."
      }
    ]
  },
  {
    "slug": "stress",
    "name": "Stress",
    "icon": "moon",
    "seoTitle": "Stress Support & Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Learn about stress, common signs and supportive wellness approaches. Book a personalised consultation at BBETTER Ayurveda.",
    "h1": "Understand Stress and Support Your Everyday Wellbeing",
    "intro": "Stress is a response to demands or challenging situations. Short-term stress is a common part of life, but ongoing or overwhelming stress can affect mood, concentration, sleep, relationships and physical wellbeing. Stress symptoms can overlap with other health concerns, so it is important not to self-diagnose.",
    "body": [
      "Stress is a response to demands or challenging situations. Short-term stress is a common part of life, but ongoing or overwhelming stress can affect mood, concentration, sleep, relationships and physical wellbeing. Stress symptoms can overlap with other health concerns, so it is important not to self-diagnose."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What is stress?",
        "paragraphs": [
          "People experience stress differently. It may be associated with work, family responsibilities, financial pressure, major life changes, health concerns or other circumstances. Stress is not a personal failure, and needing support is not a weakness."
        ]
      },
      {
        "heading": "Common signs people may notice",
        "paragraphs": [
          "Possible experiences include feeling tense or overwhelmed, irritability, difficulty concentrating, changes in sleep, headaches, muscle tension, changes in appetite or feeling constantly on edge. These signs are not specific to stress and may have other causes."
        ]
      },
      {
        "heading": "Why assessment matters",
        "paragraphs": [
          "A consultation should consider how long symptoms have been present, their effect on daily life, sleep, medicines, relevant health history and any warning signs. A healthcare professional may recommend further assessment or mental-health support where appropriate."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda has traditional approaches to daily routine, rest and wellbeing. A qualified practitioner may discuss supportive practices after reviewing the individual's circumstances. These approaches should complement—not replace—evidence-based medical or mental-health care when needed."
        ]
      },
      {
        "heading": "Everyday wellbeing habits",
        "paragraphs": [
          "Consider maintaining a regular daily routine, taking short breaks, gentle physical activity suited to your health, balanced meals, limiting excess caffeine if it affects you, and making time for supportive relationships. Choose manageable steps rather than trying to change everything at once."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is stress always harmful?",
        "a": "No. Brief stress responses can be part of normal life. Ongoing, intense or disruptive stress deserves attention and support."
      },
      {
        "q": "Can stress cause physical symptoms?",
        "a": "Stress can be associated with physical experiences such as muscle tension, headaches or sleep changes. These symptoms can also have other causes, so persistent or severe symptoms need appropriate assessment."
      },
      {
        "q": "Can Ayurveda help with stress?",
        "a": "A qualified practitioner can explain traditional wellness approaches that may be considered as supportive care. They are not a substitute for psychological therapy, medical assessment or prescribed treatment when those are needed."
      },
      {
        "q": "How long does it take to feel better?",
        "a": "There is no reliable timeline that applies to everyone. Progress depends on the causes, circumstances and type of support. Be cautious of guaranteed timelines."
      },
      {
        "q": "Should I stop anxiety or other prescribed medication?",
        "a": "No. Never stop or change prescribed medication without discussing it with the prescribing clinician."
      }
    ],
    "relatedConditions": [
      "sleep-general-wellness",
      "sleep-disturbances",
      "fatigue"
    ],
    "warning": {
      "heading": "When to seek professional help",
      "paragraphs": [
        "Seek professional support if stress feels difficult to manage, persists, affects work or relationships, or is accompanied by ongoing anxiety, low mood or sleep disruption. If you may harm yourself or someone else, or feel unable to stay safe, seek immediate emergency help and contact a trusted person or local crisis service."
      ]
    }
  },
  {
    "slug": "sleep-disturbances",
    "name": "Sleep Disturbances",
    "icon": "moon",
    "seoTitle": "Sleep Disturbances Consultation & Wellness | BBETTER Ayurveda",
    "seoDescription": "Understand common sleep difficulties, possible contributing factors and when to seek medical advice. Explore a personalised consultation at BBETTER Ayurveda.",
    "h1": "Understand Your Sleep Concerns",
    "intro": "Sleep disturbances can include difficulty falling asleep, waking repeatedly, waking earlier than intended or not feeling rested after sleep. Sleep patterns vary, and occasional poor sleep is common. Frequent or persistent sleep problems can affect concentration, mood, energy and everyday functioning.",
    "body": [
      "Sleep disturbances can include difficulty falling asleep, waking repeatedly, waking earlier than intended or not feeling rested after sleep. Sleep patterns vary, and occasional poor sleep is common. Frequent or persistent sleep problems can affect concentration, mood, energy and everyday functioning."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What are sleep disturbances?",
        "paragraphs": [
          "Sleep disturbances describe changes in the quality, timing or duration of sleep. They may be temporary or ongoing. Persistent sleep difficulty can sometimes be related to a sleep disorder or another health condition and should not be treated as a lifestyle issue alone."
        ]
      },
      {
        "heading": "Common patterns",
        "paragraphs": [
          "People may report taking a long time to fall asleep, waking during the night, waking too early, irregular sleep timing, daytime sleepiness or feeling unrefreshed. Loud snoring, gasping during sleep or witnessed pauses in breathing should be discussed with a healthcare professional."
        ]
      },
      {
        "heading": "Possible contributing factors",
        "paragraphs": [
          "Sleep may be affected by stress, shift work, irregular schedules, caffeine or alcohol, pain, breathing problems, mood concerns, medicines and other medical conditions. This list is not a diagnosis; an assessment is needed to understand an individual's situation."
        ]
      },
      {
        "heading": "Why assessment matters",
        "paragraphs": [
          "A clinician may ask about sleep timing, daytime symptoms, medicines, medical history and symptoms such as snoring or restless legs. A sleep diary or further evaluation may be suggested. Do not rely on self-diagnosis or unverified sleep remedies."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "Ayurveda includes traditional guidance related to daily routine and rest. A qualified practitioner may discuss supportive options after reviewing health history and current care. Any approach should be coordinated with appropriate medical assessment, especially when symptoms are persistent."
        ]
      },
      {
        "heading": "Practical sleep habits",
        "paragraphs": [
          "Keeping a consistent wake-up time, creating a quiet and comfortable sleep environment, allowing time to wind down and reducing late-day caffeine may help some people. Avoid driving or operating machinery when dangerously sleepy. Sleep-habit changes do not replace evaluation of persistent symptoms."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How much sleep does everyone need?",
        "a": "Sleep needs vary by age and individual circumstances. A healthcare professional can help assess whether your sleep pattern and daytime functioning are concerning."
      },
      {
        "q": "Is waking up at night always a problem?",
        "a": "Brief awakenings can occur. Repeated waking that affects rest or daytime functioning may warrant assessment, particularly if it is persistent."
      },
      {
        "q": "Can stress affect sleep?",
        "a": "Stress can be one contributing factor, but sleep problems may have multiple causes. Persistent symptoms should not automatically be attributed to stress."
      },
      {
        "q": "Can I take herbal products or sleep supplements on my own?",
        "a": "Do not self-prescribe. Products can have side effects or interact with medicines. Discuss any supplement with a qualified healthcare professional."
      },
      {
        "q": "Should I stop sleeping tablets suddenly?",
        "a": "Do not stop or change prescribed sleep medication without guidance from the prescribing clinician. Some medicines require a supervised plan."
      }
    ],
    "relatedConditions": [
      "sleep-general-wellness",
      "stress",
      "fatigue"
    ],
    "warning": {
      "heading": "When to seek medical advice",
      "paragraphs": [
        "Arrange medical assessment for ongoing sleep difficulty, significant daytime sleepiness, loud snoring with gasping or breathing pauses, or sleep problems affecting daily life. Seek urgent help for severe breathing difficulty, chest pain or another acute emergency."
      ]
    }
  },
  {
    "slug": "fatigue",
    "name": "Fatigue",
    "icon": "moon",
    "seoTitle": "Fatigue & Persistent Tiredness Consultation | BBETTER Ayurveda",
    "seoDescription": "Learn about persistent tiredness, possible causes and when to seek medical assessment. Discuss your concerns with BBETTER Ayurveda.",
    "h1": "Understand Persistent Tiredness",
    "intro": "Fatigue is a feeling of physical or mental exhaustion that may not improve fully with rest. It can affect motivation, concentration and daily activities. Fatigue is a symptom, not a diagnosis, and it can have many possible causes. Persistent or unexplained fatigue deserves medical assessment.",
    "body": [
      "Fatigue is a feeling of physical or mental exhaustion that may not improve fully with rest. It can affect motivation, concentration and daily activities. Fatigue is a symptom, not a diagnosis, and it can have many possible causes. Persistent or unexplained fatigue deserves medical assessment."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "What is fatigue?",
        "paragraphs": [
          "Fatigue may feel like low energy, exhaustion, reduced stamina or difficulty concentrating. It is different from ordinary tiredness after a demanding day, particularly when it persists, is unexplained or interferes with normal activities."
        ]
      },
      {
        "heading": "Common experiences",
        "paragraphs": [
          "People may describe feeling tired on waking, needing frequent rest, reduced ability to complete usual tasks, mental fog or low stamina. These experiences are not specific to one condition and should not be used to diagnose the cause."
        ]
      },
      {
        "heading": "Possible causes and contributing factors",
        "paragraphs": [
          "Fatigue can be associated with sleep problems, stress, infections, anaemia, thyroid or blood-sugar conditions, nutritional issues, medication effects and many other health concerns. Only an appropriate clinical assessment can help identify what may be contributing."
        ]
      },
      {
        "heading": "Why medical assessment is important",
        "paragraphs": [
          "A healthcare professional may review symptom duration, sleep, diet, activity, medicines, medical history and other symptoms. Depending on the assessment, investigations or referral may be recommended. Do not assume fatigue is caused only by lifestyle or an Ayurvedic imbalance."
        ]
      },
      {
        "heading": "Ayurvedic perspective and supportive care",
        "paragraphs": [
          "A qualified Ayurvedic practitioner may discuss traditional wellness practices where suitable, after reviewing the person's health status and current treatment. Such care must not delay investigations or replace treatment for an underlying medical condition."
        ]
      },
      {
        "heading": "Supportive daily habits",
        "paragraphs": [
          "Where appropriate for your health, regular meals, hydration, a consistent sleep schedule and gradual activity may support general wellbeing. Avoid pushing through severe exhaustion or starting high-dose supplements without professional advice."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is fatigue the same as feeling sleepy?",
        "a": "Not necessarily. Sleepiness is a tendency to fall asleep, while fatigue can involve low energy or exhaustion. They can overlap, and both may need assessment."
      },
      {
        "q": "Can fatigue be caused by a vitamin deficiency?",
        "a": "Some nutritional deficiencies can contribute, but fatigue has many possible causes. Testing and clinical advice are preferable to taking supplements based on guesswork."
      },
      {
        "q": "Should I get tests for persistent tiredness?",
        "a": "A healthcare professional can decide whether tests are appropriate based on your history, examination and symptoms. There is no single test panel suitable for everyone."
      },
      {
        "q": "Can Ayurveda treat the cause of fatigue?",
        "a": "The cause must first be assessed. A qualified practitioner may discuss traditional supportive care where appropriate, but this should not replace diagnosis or evidence-based treatment of an underlying condition."
      },
      {
        "q": "Can I continue exercising if I feel exhausted?",
        "a": "Activity should be appropriate to your condition and energy level. If fatigue is new, severe, worsening or unexplained, seek medical advice before increasing exercise."
      }
    ],
    "relatedConditions": [
      "sleep-general-wellness",
      "stress",
      "sleep-disturbances"
    ],
    "warning": {
      "heading": "When to seek medical help",
      "paragraphs": [
        "Arrange an assessment for persistent, unexplained or worsening fatigue. Seek urgent medical help if fatigue occurs with chest pain, severe breathlessness, fainting, new confusion, sudden weakness, severe dehydration or another acute warning sign."
      ]
    }
  }
];

export const getSleepWellnessPage = (slug: string) => SLEEP_WELLNESS_PAGES.find((page) => page.slug === slug);
