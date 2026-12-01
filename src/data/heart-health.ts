import type { TreatmentCategory } from "./treatments";

export interface HeartHealthContent extends TreatmentCategory {
  sections: { heading: string; blocks: { kind: "paragraph" | "bullet" | "number"; text: string }[] }[];
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string; linkText: string }[];
  ctaTitle: string;
  ctaParagraphs: string[];
}

// Clinic-supplied Batch 3 condition text, unchanged; category combines existing copy and supplied safety guidance.
// Preview only: doctor review and explicit publication approval required.
export const HEART_HEALTH_PAGES: HeartHealthContent[] = [
  {
    "slug": "heart-circulatory-health",
    "name": "Heart & Circulatory Health",
    "icon": "heart-pulse",
    "intro": "Supportive consultations for blood pressure, cholesterol, uric acid and circulation concerns.",
    "h1": "Supportive Ayurvedic Consultation for Heart & Circulatory Health",
    "seoTitle": "Ayurvedic Support for Blood Pressure & Cholesterol | BBETTER Ayurveda Hyderabad",
    "seoDescription": "Supportive Ayurvedic consultations for blood pressure, cholesterol, uric acid and circulation concerns at BBETTER Ayurveda, Kukatpally & Nallagandla.",
    "body": [
      "Supportive consultations for blood pressure, cholesterol, uric acid and circulation concerns.",
      "Blood pressure, cholesterol and uric acid levels are closely linked with diet, activity, sleep and stress. During the consultation, the doctor reviews your recent reports, current medicines and daily routine.",
      "Ayurvedic care for these concerns is offered as support alongside your ongoing medical treatment — not as a replacement. Recommendations may include diet and lifestyle guidance and, where suitable, Ayurvedic medicines."
    ],
    "conditions": [
      "High Blood Pressure",
      "High Cholesterol",
      "High Uric Acid",
      "Varicose Veins",
      "Poor Circulation"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Understanding vein and arterial concerns",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Varicose veins are enlarged, twisted veins that commonly appear on the legs. They may look blue, purple or prominent beneath the skin. Some people have no discomfort, while others experience aching, heaviness, itching, swelling or tiredness in their legs."
          },
          {
            "kind": "paragraph",
            "text": "Poor circulation is a symptom description, not a single diagnosis. Similar symptoms can have different causes, including peripheral artery disease, diabetes-related complications, nerve conditions and vein problems."
          },
          {
            "kind": "paragraph",
            "text": "Ayurvedic care should not be presented as a way to close, remove or reverse enlarged veins. A vascular assessment may be needed to identify the underlying vein problem and discuss evidence-based treatment options."
          },
          {
            "kind": "paragraph",
            "text": "At BBETTER Ayurveda, our doctors can discuss your general health and provide an individual consultation. However, suspected circulation problems require appropriate medical assessment, and Ayurvedic consultation must not delay vascular or emergency care."
          }
        ]
      },
      {
        "heading": "Our consultation approach",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Review of recent blood tests, BP readings and current medicines"
          },
          {
            "kind": "bullet",
            "text": "Diet, activity, sleep and stress assessment"
          },
          {
            "kind": "bullet",
            "text": "Supportive recommendations where suitable"
          },
          {
            "kind": "bullet",
            "text": "Follow-up, with continued monitoring by your treating physician"
          }
        ]
      },
      {
        "heading": "Medical monitoring",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Please continue regular BP, cholesterol and uric acid monitoring with your physician or cardiologist, and do not stop or change prescribed medicines without their advice."
          }
        ]
      },
      {
        "heading": "Important warning signs",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Seek emergency care immediately for chest pain, breathlessness, fainting, sudden weakness on one side of the body, or a very high BP reading with headache or blurred vision."
          },
          {
            "kind": "paragraph",
            "text": "Sudden cold, pale or blue limb with severe pain, numbness or weakness requires emergency assessment. Chest pain or sudden breathlessness also requires emergency care."
          }
        ]
      }
    ],
    "faqs": [],
    "relatedConditions": [
      "varicose-veins",
      "poor-circulation",
      "vascular-health"
    ],
    "conditionCards": [
      {
        "slug": "varicose-veins",
        "name": "Varicose Veins",
        "description": "Varicose veins are enlarged, twisted veins that commonly appear on the legs. They may look blue, purple or prominent beneath the skin. Some people have no discomfort, while others experience aching, heaviness, itching, swelling or tiredness in their legs.",
        "linkText": "Learn More"
      },
      {
        "slug": "poor-circulation",
        "name": "Poor Circulation",
        "description": "Poor circulation is a general term used to describe symptoms that may occur when blood flow to parts of the body is reduced or affected. People may notice cold feet, leg discomfort, numbness, changes in skin colour or wounds that take longer to heal.",
        "linkText": "Learn More"
      }
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "varicose-veins",
    "name": "Varicose Veins",
    "icon": "heart-pulse",
    "h1": "Varicose Veins – Understanding Leg Vein Health",
    "seoTitle": "Varicose Veins – Ayurvedic Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Consult BBETTER Ayurveda in Kukatpally or Nallagandla, Hyderabad, for an individual assessment of leg heaviness, discomfort and varicose vein concerns.",
    "intro": "Varicose veins are enlarged, twisted veins that commonly appear on the legs. They may look blue, purple or prominent beneath the skin. Some people have no discomfort, while others experience aching, heaviness, itching, swelling or tiredness in their legs.",
    "body": [
      "Varicose veins are enlarged, twisted veins that commonly appear on the legs. They may look blue, purple or prominent beneath the skin. Some people have no discomfort, while others experience aching, heaviness, itching, swelling or tiredness in their legs.",
      "At BBETTER Ayurveda, we offer individual Ayurvedic consultations to understand your symptoms, general health and treatment needs. Our doctors can discuss appropriate supportive care while helping you understand when assessment by a vascular specialist is important."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Visible, enlarged or twisted veins, usually on the legs"
          },
          {
            "kind": "bullet",
            "text": "Aching, heaviness or discomfort in the legs"
          },
          {
            "kind": "bullet",
            "text": "Ankle or lower-leg swelling"
          },
          {
            "kind": "bullet",
            "text": "Itching or dryness around affected veins"
          },
          {
            "kind": "bullet",
            "text": "Skin colour or texture changes near the ankles"
          },
          {
            "kind": "bullet",
            "text": "Symptoms that become more noticeable after prolonged standing or sitting"
          }
        ]
      },
      {
        "heading": "What may contribute to varicose veins?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Varicose veins can develop when the valves inside veins do not function effectively, allowing blood to collect in the veins. Factors associated with a higher likelihood include:"
          },
          {
            "kind": "bullet",
            "text": "Family history of varicose veins"
          },
          {
            "kind": "bullet",
            "text": "Increasing age"
          },
          {
            "kind": "bullet",
            "text": "Pregnancy"
          },
          {
            "kind": "bullet",
            "text": "Spending long periods sitting or standing"
          },
          {
            "kind": "bullet",
            "text": "Excess body weight"
          },
          {
            "kind": "bullet",
            "text": "Previous blood clots in the legs"
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda considers an individual's overall health, daily routine, digestion, activity levels and traditional concepts such as Vata and Pitta when planning supportive care. The consultation is individualised rather than based on the appearance of veins alone."
          },
          {
            "kind": "paragraph",
            "text": "Ayurvedic care should not be presented as a way to close, remove or reverse enlarged veins. A vascular assessment may be needed to identify the underlying vein problem and discuss evidence-based treatment options."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Initial consultation: The doctor discusses symptoms, medical history, daily routine and previous investigations."
          },
          {
            "kind": "number",
            "text": "Individual assessment: The doctor considers whether the symptoms are suitable for supportive Ayurvedic care or need referral."
          },
          {
            "kind": "number",
            "text": "Care guidance: Where appropriate, the doctor discusses individualised lifestyle and general wellness guidance."
          },
          {
            "kind": "number",
            "text": "Follow-up: Progress and any changes in symptoms are reviewed."
          }
        ]
      },
      {
        "heading": "Supportive daily habits",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Avoid staying in one position for long periods; take movement breaks."
          },
          {
            "kind": "bullet",
            "text": "Include regular walking or other suitable physical activity, if medically appropriate."
          },
          {
            "kind": "bullet",
            "text": "Raise your legs when resting if this helps relieve heaviness or swelling."
          },
          {
            "kind": "bullet",
            "text": "Maintain a healthy weight."
          },
          {
            "kind": "bullet",
            "text": "Look after dry or itchy skin and avoid injuring prominent veins."
          },
          {
            "kind": "bullet",
            "text": "Ask a healthcare professional before using compression stockings; they are not suitable for everyone, especially where arterial blood flow is reduced."
          }
        ]
      },
      {
        "heading": "When to seek medical attention",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Seek medical advice for persistent pain, swelling, itching, skin changes or a sore that does not heal."
          },
          {
            "kind": "bullet",
            "text": "A bleeding varicose vein needs urgent medical attention."
          },
          {
            "kind": "bullet",
            "text": "Sudden one-sided leg swelling or pain may indicate a blood clot and requires urgent assessment."
          },
          {
            "kind": "bullet",
            "text": "Chest pain, sudden breathlessness or coughing up blood requires emergency medical care."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are varicose veins dangerous?",
        "a": "Many varicose veins do not cause serious problems, but some can lead to bleeding, skin changes, ulcers or blood clots. Symptoms and complications should be assessed by a healthcare professional."
      },
      {
        "q": "Do varicose veins always cause pain?",
        "a": "No. Some people have visible varicose veins without pain. Others experience heaviness, aching, itching or swelling."
      },
      {
        "q": "Can standing for long hours contribute to varicose vein symptoms?",
        "a": "Long periods of standing or sitting can make symptoms more noticeable. Regular movement breaks may help with discomfort."
      },
      {
        "q": "Can Ayurveda remove varicose veins?",
        "a": "We do not claim that Ayurvedic treatment removes or reverses enlarged veins. Our doctors can discuss supportive care, but diagnosis and treatment options should be reviewed with an appropriate vascular specialist."
      },
      {
        "q": "Should I use compression stockings?",
        "a": "Only after professional advice. The correct type depends on your condition, and compression may be unsuitable for people with reduced arterial blood flow."
      }
    ],
    "relatedConditions": [
      "heart-circulatory-health",
      "poor-circulation"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "poor-circulation",
    "name": "Poor Circulation",
    "icon": "heart-pulse",
    "h1": "Poor Circulation – Understanding Leg and Foot Symptoms",
    "seoTitle": "Poor Circulation – Leg and Foot Health Consultation | BBETTER Ayurveda",
    "seoDescription": "Learn about cold feet, leg discomfort, numbness and circulation-related symptoms. Book an Ayurvedic consultation at BBETTER Ayurveda, Hyderabad.",
    "intro": "Poor circulation is a general term used to describe symptoms that may occur when blood flow to parts of the body is reduced or affected. People may notice cold feet, leg discomfort, numbness, changes in skin colour or wounds that take longer to heal.",
    "body": [
      "Poor circulation is a general term used to describe symptoms that may occur when blood flow to parts of the body is reduced or affected. People may notice cold feet, leg discomfort, numbness, changes in skin colour or wounds that take longer to heal.",
      "These symptoms can have different causes. One important cause is peripheral artery disease (PAD), in which arteries supplying the legs become narrowed or blocked. Diabetes, nerve conditions and vein-related problems can also cause similar symptoms.",
      "At BBETTER Ayurveda, our doctors can discuss your general health and provide an individual consultation. However, suspected circulation problems require appropriate medical assessment, and Ayurvedic consultation must not delay vascular or emergency care."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms people may notice",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Feet or toes that feel unusually cold"
          },
          {
            "kind": "bullet",
            "text": "Leg discomfort or cramping while walking"
          },
          {
            "kind": "bullet",
            "text": "Pain that improves after stopping and resting"
          },
          {
            "kind": "bullet",
            "text": "Numbness, tingling or weakness in the legs or feet"
          },
          {
            "kind": "bullet",
            "text": "Changes in the colour or appearance of the skin"
          },
          {
            "kind": "bullet",
            "text": "Reduced hair growth on the legs"
          },
          {
            "kind": "bullet",
            "text": "Wounds or sores on the feet or legs that heal slowly"
          }
        ]
      },
      {
        "heading": "Possible causes and associated conditions",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Poor circulation symptoms can be associated with:"
          },
          {
            "kind": "bullet",
            "text": "Peripheral artery disease"
          },
          {
            "kind": "bullet",
            "text": "Diabetes-related blood vessel or nerve problems"
          },
          {
            "kind": "bullet",
            "text": "High blood pressure and high cholesterol"
          },
          {
            "kind": "bullet",
            "text": "Smoking"
          },
          {
            "kind": "bullet",
            "text": "Certain vein-related conditions"
          },
          {
            "kind": "bullet",
            "text": "Other medical or neurological conditions"
          },
          {
            "kind": "paragraph",
            "text": "The symptoms alone cannot confirm the cause. A healthcare professional may recommend examinations, blood tests or circulation tests depending on the presentation."
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda considers the individual's overall health, daily habits, activity, diet and traditional concepts such as Vata when discussing symptoms affecting the legs and feet."
          },
          {
            "kind": "paragraph",
            "text": "This traditional perspective does not replace vascular diagnosis. It should not be used to assume that symptoms are caused by a single Ayurvedic imbalance or that circulation can be restored through massage or therapies."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Symptom discussion: The doctor asks about coldness, pain, numbness, walking discomfort and changes in the feet or legs."
          },
          {
            "kind": "number",
            "text": "Medical history: Existing conditions, medications, diabetes, blood pressure, cholesterol and previous investigations are considered."
          },
          {
            "kind": "number",
            "text": "Appropriate guidance: The doctor discusses whether supportive Ayurvedic care is suitable alongside necessary medical care."
          },
          {
            "kind": "number",
            "text": "Referral when needed: Symptoms suggesting arterial disease, nerve damage or another serious condition should be assessed by the relevant medical specialist."
          }
        ]
      },
      {
        "heading": "General wellness habits",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Avoid smoking and seek support to quit if needed."
          },
          {
            "kind": "bullet",
            "text": "Follow your clinician's advice on managing diabetes, blood pressure and cholesterol."
          },
          {
            "kind": "bullet",
            "text": "Maintain suitable physical activity as advised by your healthcare professional."
          },
          {
            "kind": "bullet",
            "text": "Inspect your feet regularly, particularly if you have diabetes or reduced sensation."
          },
          {
            "kind": "bullet",
            "text": "Wear comfortable footwear and protect your feet from injuries."
          },
          {
            "kind": "bullet",
            "text": "Do not ignore wounds, colour changes, persistent pain or unusual coldness."
          }
        ]
      },
      {
        "heading": "Important warning signs",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Emergency: Seek emergency medical care if a foot or leg suddenly becomes cold, pale or blue, especially with severe pain, numbness, weakness or difficulty moving it. This may indicate a sudden loss of blood supply."
          },
          {
            "kind": "bullet",
            "text": "Arrange prompt medical assessment for leg pain while walking that repeatedly improves with rest."
          },
          {
            "kind": "bullet",
            "text": "Arrange prompt medical assessment for persistent pain at rest, especially in the foot."
          },
          {
            "kind": "bullet",
            "text": "Arrange prompt medical assessment for numbness or weakness that is worsening."
          },
          {
            "kind": "bullet",
            "text": "Arrange prompt medical assessment for wounds or ulcers that are not healing."
          },
          {
            "kind": "bullet",
            "text": "Arrange prompt medical assessment for new changes in foot colour or temperature."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What does poor circulation mean?",
        "a": "It is a general description of symptoms that may occur when blood flow is affected. The underlying cause needs to be identified through appropriate medical assessment."
      },
      {
        "q": "Can cold feet be a sign of poor circulation?",
        "a": "Cold feet can have several causes, including reduced blood flow, nerve problems and environmental factors. Persistent or one-sided coldness, especially with pain or colour changes, needs medical assessment."
      },
      {
        "q": "Why do my legs hurt when I walk but feel better after resting?",
        "a": "This pattern can occur with peripheral artery disease. It should be evaluated by a healthcare professional rather than assumed to be ordinary muscle fatigue."
      },
      {
        "q": "Can diabetes affect circulation in the feet?",
        "a": "Diabetes can affect blood vessels and nerves. Regular foot checks and good diabetes management are important, and any wound or change in sensation should be assessed."
      },
      {
        "q": "Can Ayurvedic massage improve poor circulation?",
        "a": "Massage should not be used as a substitute for diagnosing or treating reduced arterial blood flow. It may not be appropriate for every person, particularly where blood clots, arterial disease, wounds or reduced sensation are present. Discuss suitability with a qualified healthcare professional."
      }
    ],
    "relatedConditions": [
      "heart-circulatory-health",
      "varicose-veins"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  }
];

export const HEART_HEALTH_DISCLAIMER = "Information on this page is for general education and does not replace medical diagnosis, emergency care or treatment from a qualified healthcare professional. Ayurvedic consultation and supportive care are individualised. Do not stop or change prescribed medication without consulting your treating doctor.";

export const getHeartHealthPage = (slug: string) => HEART_HEALTH_PAGES.find((page) => page.slug === slug);
