import type { TreatmentCategory } from "./treatments";

export interface MetabolicHealthContent extends TreatmentCategory {
  sections: { heading: string; orderedStart?: number; blocks: { kind: "paragraph" | "bullet" | "number"; text: string }[] }[];
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string; linkText: string }[];
  ctaTitle: string;
  ctaParagraphs: string[];
}

// Complete clinic-supplied Batch 4 condition copy. Category SEO is editorial;
// its introduction is supplied verbatim and warnings come from the condition pages.
// Preview only: pending BBETTER doctor review and explicit publication approval.
export const METABOLIC_HEALTH_PAGES: MetabolicHealthContent[] = [
  {
    "slug": "metabolic-health",
    "name": "Metabolic Health",
    "icon": "gauge",
    "h1": "Metabolic Health",
    "seoTitle": "Metabolic Health – Ayurvedic Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Explore diabetes, high cholesterol, obesity and uric acid information and individual wellness consultations at BBETTER Ayurveda, Hyderabad.",
    "intro": "Metabolic health includes the way the body regulates blood glucose, blood fats, body weight and substances such as uric acid. These factors can influence one another and may be associated with long-term health conditions. Individual assessment, appropriate tests and ongoing medical care are important. BBETTER Ayurveda offers individual consultations to discuss general wellbeing and supportive routines alongside care from your treating healthcare professionals.",
    "body": [
      "Metabolic health includes the way the body regulates blood glucose, blood fats, body weight and substances such as uric acid. These factors can influence one another and may be associated with long-term health conditions. Individual assessment, appropriate tests and ongoing medical care are important. BBETTER Ayurveda offers individual consultations to discuss general wellbeing and supportive routines alongside care from your treating healthcare professionals."
    ],
    "conditions": [
      "Diabetes",
      "High Cholesterol",
      "Obesity",
      "Uric Acid"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "When to seek medical attention",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Severe confusion, fainting, seizure or inability to swallow in a person with diabetes is an emergency. Do not give food or drink to someone who is unconscious or unable to swallow."
          },
          {
            "kind": "bullet",
            "text": "Very high blood glucose with vomiting, abdominal pain, deep or difficult breathing, marked drowsiness or dehydration needs urgent medical assessment."
          },
          {
            "kind": "bullet",
            "text": "Seek prompt care for a foot wound, spreading redness, swelling, fever or signs of infection."
          },
          {
            "kind": "paragraph",
            "text": "High cholesterol itself generally does not cause sudden symptoms. However, chest pressure or pain, sudden breathlessness, sudden weakness or numbness on one side, facial drooping, or difficulty speaking can be signs of a heart attack or stroke. Seek emergency medical help immediately."
          },
          {
            "kind": "paragraph",
            "text": "Arrange a medical review if weight changes rapidly without explanation, if you have significant breathlessness, chest discomfort, severe daytime sleepiness, or symptoms that affect daily function. Chest pain, severe breathlessness or fainting requires urgent medical assessment."
          },
          {
            "kind": "bullet",
            "text": "A new, very painful, red, hot or swollen joint should be assessed promptly, particularly if you have fever or feel unwell. Joint infection can resemble gout and needs urgent treatment."
          },
          {
            "kind": "bullet",
            "text": "Seek urgent assessment if joint pain is severe, rapidly worsening or accompanied by fever."
          },
          {
            "kind": "bullet",
            "text": "People with recurrent attacks, kidney disease, tophi or uncertainty about diagnosis should discuss specialist review with their treating clinician."
          }
        ]
      }
    ],
    "faqs": [],
    "relatedConditions": [
      "heart-circulatory-health",
      "digestive-health",
      "joint-musculoskeletal-health"
    ],
    "conditionCards": [
      {
        "slug": "diabetes",
        "name": "Diabetes",
        "description": "Diabetes is a long-term condition in which blood glucose levels are higher than normal. It can develop when the body does not produce enough insulin or cannot use insulin effectively. Type 1 and type 2 diabetes have different causes and care needs.",
        "linkText": "Learn More"
      },
      {
        "slug": "high-cholesterol",
        "name": "High Cholesterol",
        "description": "Cholesterol is a fatty substance in the blood that the body needs for important functions. However, raised levels of certain blood lipids—particularly LDL cholesterol—can contribute to fatty deposits in arteries and increase the risk of heart attack and stroke over time.",
        "linkText": "Learn More"
      },
      {
        "slug": "obesity",
        "name": "Obesity",
        "description": "Obesity is a chronic, complex health condition involving excess body fat that can affect health. Body weight is influenced by many interacting factors, including genetics, biology, sleep, medicines, stress, food environment, activity, medical conditions and social circumstances.",
        "linkText": "Learn More"
      },
      {
        "slug": "uric-acid",
        "name": "Uric Acid",
        "description": "Uric acid is a substance formed when the body breaks down purines. The kidneys remove much of it through urine. When uric acid levels in the blood are elevated, this is called hyperuricaemia.",
        "linkText": "Learn More"
      }
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "diabetes",
    "name": "Diabetes",
    "icon": "gauge",
    "seoTitle": "Diabetes – Ayurvedic Wellness Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Explore an individualised wellness consultation at BBETTER Ayurveda, Hyderabad, for people living with diabetes. Medical monitoring and prescribed treatment remain essential.",
    "h1": "Diabetes – Understanding Long-Term Blood Sugar Health",
    "intro": "Diabetes is a long-term condition in which blood glucose levels are higher than normal. It can develop when the body does not produce enough insulin or cannot use insulin effectively. Type 1 and type 2 diabetes have different causes and care needs.",
    "body": [
      "Diabetes is a long-term condition in which blood glucose levels are higher than normal. It can develop when the body does not produce enough insulin or cannot use insulin effectively. Type 1 and type 2 diabetes have different causes and care needs.",
      "Some people notice increased thirst, frequent urination, tiredness, blurred vision or unexplained weight changes. Others may have few noticeable symptoms. Blood tests and clinical assessment are needed for diagnosis and ongoing monitoring.",
      "At BBETTER Ayurveda, our doctors can discuss your general wellbeing, daily routine and health concerns through an individual consultation. Ayurvedic supportive care, where appropriate, must complement—not replace—your diabetes care plan, prescribed medicines, monitoring and follow-up with your treating clinician."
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
            "text": "Increased thirst or dry mouth"
          },
          {
            "kind": "bullet",
            "text": "Passing urine more often than usual"
          },
          {
            "kind": "bullet",
            "text": "Feeling unusually tired"
          },
          {
            "kind": "bullet",
            "text": "Blurred vision"
          },
          {
            "kind": "bullet",
            "text": "Unexplained weight loss"
          },
          {
            "kind": "bullet",
            "text": "Cuts or wounds that take longer to heal"
          },
          {
            "kind": "bullet",
            "text": "Recurrent infections"
          }
        ]
      },
      {
        "heading": "Types and contributing factors",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Type 1 diabetes occurs when the immune system damages the insulin-producing cells in the pancreas. People with type 1 diabetes need insulin. Type 2 diabetes is associated with insulin resistance and an insufficient insulin response; family history, age, body composition, physical activity, diet, sleep and other factors can contribute. Diabetes can also occur during pregnancy."
          },
          {
            "kind": "paragraph",
            "text": "Symptoms alone cannot confirm diabetes. A healthcare professional uses appropriate blood tests, such as fasting blood glucose or HbA1c, and interprets results in context."
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda has traditional descriptions of conditions involving changes in urination, thirst, appetite and body metabolism. A qualified Ayurvedic practitioner may consider the person's constitution, digestion, daily routine and traditional concepts when discussing supportive wellbeing."
          },
          {
            "kind": "paragraph",
            "text": "Traditional descriptions are not a substitute for modern diabetes classification, blood glucose testing or evidence-based diabetes treatment. Do not use an Ayurvedic product or therapy as a replacement for insulin or prescribed diabetes medicines."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Initial discussion: The doctor reviews your concerns, health history, current medicines, daily routine and available reports."
          },
          {
            "kind": "number",
            "text": "Individual assessment: Existing diabetes diagnosis, monitoring, complications and other health conditions are considered."
          },
          {
            "kind": "number",
            "text": "Supportive guidance: If appropriate, the doctor discusses general wellbeing, food routines, sleep, stress and activity alongside your established medical care."
          },
          {
            "kind": "number",
            "text": "Coordination and follow-up: Continue scheduled reviews and tests with your diabetes-care clinician. Share any new supplement or herbal product with your treating clinician to check for interactions."
          }
        ],
        "orderedStart": 1
      },
      {
        "heading": "Everyday self-care to discuss with your care team",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Follow the food and activity plan recommended for your needs; avoid extreme diets or prolonged fasting without medical advice."
          },
          {
            "kind": "bullet",
            "text": "Take prescribed medicines as directed and attend regular follow-up appointments."
          },
          {
            "kind": "bullet",
            "text": "Monitor blood glucose as advised and keep a record if recommended."
          },
          {
            "kind": "bullet",
            "text": "Ask your clinician how often you need HbA1c, kidney, eye, foot, blood pressure and cholesterol checks."
          },
          {
            "kind": "bullet",
            "text": "Inspect your feet regularly, especially if you have reduced sensation; seek prompt advice for wounds, redness or swelling."
          },
          {
            "kind": "bullet",
            "text": "Aim for regular physical activity that is safe for your health and ability."
          }
        ]
      },
      {
        "heading": "When to seek urgent medical help",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Severe confusion, fainting, seizure or inability to swallow in a person with diabetes is an emergency. Do not give food or drink to someone who is unconscious or unable to swallow."
          },
          {
            "kind": "bullet",
            "text": "Very high blood glucose with vomiting, abdominal pain, deep or difficult breathing, marked drowsiness or dehydration needs urgent medical assessment."
          },
          {
            "kind": "bullet",
            "text": "Seek prompt care for a foot wound, spreading redness, swelling, fever or signs of infection."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can Ayurveda cure diabetes?",
        "a": "No cure claim is made. Diabetes requires ongoing medical assessment and management. Any Ayurvedic supportive care should be discussed with your treating clinician and must not replace prescribed medicines, insulin or monitoring."
      },
      {
        "q": "Can I stop my diabetes tablets or insulin if I feel better?",
        "a": "No. Do not stop or change prescribed diabetes treatment without guidance from the clinician who manages your diabetes. People with type 1 diabetes need insulin."
      },
      {
        "q": "Does diabetes always cause symptoms?",
        "a": "No. Some people have few or no noticeable symptoms. Blood tests are needed to diagnose diabetes and monitor it."
      },
      {
        "q": "What tests are important for people with diabetes?",
        "a": "Depending on your situation, your clinician may recommend blood glucose and HbA1c monitoring, blood pressure and cholesterol checks, kidney tests, eye examinations and foot assessments."
      },
      {
        "q": "Can lifestyle changes help manage diabetes?",
        "a": "Food choices, physical activity, sleep and other habits can support diabetes management. They should be individualised and used alongside medical treatment when prescribed."
      }
    ],
    "relatedConditions": [
      "metabolic-health",
      "heart-circulatory-health",
      "digestive-health"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "high-cholesterol",
    "name": "High Cholesterol",
    "icon": "gauge",
    "seoTitle": "High Cholesterol – Ayurvedic Wellness Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Understand LDL cholesterol, triglycerides and heart-health risk. Book an individual consultation at BBETTER Ayurveda in Kukatpally or Nallagandla, Hyderabad.",
    "h1": "High Cholesterol – Understanding Your Lipid Health",
    "intro": "Cholesterol is a fatty substance in the blood that the body needs for important functions. However, raised levels of certain blood lipids—particularly LDL cholesterol—can contribute to fatty deposits in arteries and increase the risk of heart attack and stroke over time.",
    "body": [
      "Cholesterol is a fatty substance in the blood that the body needs for important functions. However, raised levels of certain blood lipids—particularly LDL cholesterol—can contribute to fatty deposits in arteries and increase the risk of heart attack and stroke over time.",
      "High cholesterol usually causes no symptoms. A lipid profile blood test is commonly used to measure total cholesterol, LDL cholesterol, HDL cholesterol and triglycerides. Your clinician interprets the results alongside your age, medical history and overall cardiovascular risk.",
      "BBETTER Ayurveda offers individual consultations to discuss general wellbeing and supportive lifestyle habits. This does not replace cardiovascular risk assessment or prescribed lipid-lowering treatment."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Understanding a lipid profile",
        "blocks": [
          {
            "kind": "bullet",
            "text": "LDL cholesterol: Often called 'bad' cholesterol; higher levels can contribute to plaque build-up in arteries."
          },
          {
            "kind": "bullet",
            "text": "HDL cholesterol: Often called 'good' cholesterol; it is one part of the overall lipid profile."
          },
          {
            "kind": "bullet",
            "text": "Triglycerides: A type of blood fat that may be raised alongside other metabolic risk factors."
          },
          {
            "kind": "bullet",
            "text": "Total cholesterol: A combined measure that should be interpreted with the full lipid profile and overall risk."
          }
        ]
      },
      {
        "heading": "Factors that can influence cholesterol",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Family history and inherited conditions"
          },
          {
            "kind": "bullet",
            "text": "Dietary patterns, including intake of saturated and trans fats"
          },
          {
            "kind": "bullet",
            "text": "Physical activity and body composition"
          },
          {
            "kind": "bullet",
            "text": "Smoking and alcohol use"
          },
          {
            "kind": "bullet",
            "text": "Diabetes, thyroid or kidney conditions and some medicines"
          },
          {
            "kind": "bullet",
            "text": "Age and other individual health factors"
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda considers food habits, digestion, activity, sleep and traditional concepts such as Meda Dhatu when discussing metabolic wellbeing. These traditional concepts do not replace a lipid profile or modern cardiovascular risk assessment."
          },
          {
            "kind": "paragraph",
            "text": "No Ayurvedic medicine or therapy should be represented as a proven substitute for statins or other lipid-lowering medicines when these are prescribed."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Review: Discuss your health history, family history, daily routine, existing conditions and available lipid reports."
          },
          {
            "kind": "number",
            "text": "Individual context: Consider whether other risk factors such as diabetes, blood pressure, smoking or kidney disease need medical follow-up."
          },
          {
            "kind": "number",
            "text": "Supportive guidance: Where appropriate, discuss sustainable food, activity, sleep and stress routines."
          },
          {
            "kind": "number",
            "text": "Follow-up: Continue lipid testing and cardiovascular risk reviews as advised by your treating clinician."
          }
        ],
        "orderedStart": 5
      },
      {
        "heading": "Heart-supportive habits to discuss with your clinician",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Choose a balanced eating pattern with vegetables, fruit, pulses, whole grains, nuts and suitable sources of protein."
          },
          {
            "kind": "bullet",
            "text": "Limit foods high in saturated and trans fats; use cooking oils and portions appropriate to your health needs."
          },
          {
            "kind": "bullet",
            "text": "Build regular physical activity into your routine, within your medical ability."
          },
          {
            "kind": "bullet",
            "text": "Avoid tobacco and seek help to stop smoking."
          },
          {
            "kind": "bullet",
            "text": "Follow medical advice for diabetes, blood pressure, thyroid conditions and other risk factors."
          },
          {
            "kind": "bullet",
            "text": "Take prescribed cholesterol medicines as directed; do not stop them because a later test looks better without discussing it with your clinician."
          }
        ]
      },
      {
        "heading": "When to seek urgent medical help",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "High cholesterol itself generally does not cause sudden symptoms. However, chest pressure or pain, sudden breathlessness, sudden weakness or numbness on one side, facial drooping, or difficulty speaking can be signs of a heart attack or stroke. Seek emergency medical help immediately."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does high cholesterol cause symptoms?",
        "a": "Usually not. Many people feel well, which is why testing and assessment of cardiovascular risk are important."
      },
      {
        "q": "What is the difference between LDL and HDL?",
        "a": "LDL can contribute to plaque build-up in arteries when elevated. HDL is involved in carrying cholesterol away from tissues. Your clinician considers the complete lipid profile and overall risk."
      },
      {
        "q": "Can diet alone control high cholesterol?",
        "a": "Food and activity changes can improve lipid levels, but some people also need medicines based on their overall cardiovascular risk, inherited factors or existing disease."
      },
      {
        "q": "Can Ayurveda replace statins?",
        "a": "No. If a statin or another lipid-lowering medicine has been prescribed, do not stop or replace it with an Ayurvedic product without discussing it with your prescribing clinician."
      },
      {
        "q": "How often should I check cholesterol?",
        "a": "The timing depends on your lipid results, medical history, treatment and cardiovascular risk. Follow the testing schedule recommended by your clinician."
      }
    ],
    "relatedConditions": [
      "metabolic-health",
      "heart-circulatory-health",
      "digestive-health"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "obesity",
    "name": "Obesity",
    "icon": "gauge",
    "seoTitle": "Obesity – Individualised Ayurvedic Wellness Consultation | BBETTER Ayurveda",
    "seoDescription": "Explore a respectful, individualised approach to weight and metabolic wellbeing at BBETTER Ayurveda, Hyderabad. Book a consultation at either branch.",
    "h1": "Obesity – A Supportive Approach to Weight and Metabolic Health",
    "intro": "Obesity is a chronic, complex health condition involving excess body fat that can affect health. Body weight is influenced by many interacting factors, including genetics, biology, sleep, medicines, stress, food environment, activity, medical conditions and social circumstances.",
    "body": [
      "Obesity is a chronic, complex health condition involving excess body fat that can affect health. Body weight is influenced by many interacting factors, including genetics, biology, sleep, medicines, stress, food environment, activity, medical conditions and social circumstances.",
      "A person's health cannot be understood from weight alone. Healthcare professionals may consider body mass index (BMI), waist measurement, medical history, blood pressure, blood tests, physical function and individual health goals. BMI is a screening measure, not a complete assessment of health.",
      "At BBETTER Ayurveda, our doctors can discuss your general wellbeing and daily routine in an individual consultation. Any supportive care should be respectful, realistic and coordinated with appropriate medical assessment, especially where obesity-related conditions are present."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Health concerns that may be associated with obesity",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Type 2 diabetes and insulin resistance"
          },
          {
            "kind": "bullet",
            "text": "High blood pressure and abnormal cholesterol or triglycerides"
          },
          {
            "kind": "bullet",
            "text": "Fatty liver disease"
          },
          {
            "kind": "bullet",
            "text": "Sleep apnoea and sleep difficulties"
          },
          {
            "kind": "bullet",
            "text": "Joint discomfort and reduced mobility"
          },
          {
            "kind": "bullet",
            "text": "Some cardiovascular and other long-term health risks"
          },
          {
            "kind": "paragraph",
            "text": "These conditions do not occur in every person with obesity. A clinician can assess individual risk and recommend appropriate tests."
          }
        ]
      },
      {
        "heading": "Factors that can influence body weight",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Genetic and biological factors"
          },
          {
            "kind": "bullet",
            "text": "Sleep patterns and stress"
          },
          {
            "kind": "bullet",
            "text": "Food access, food environment and eating patterns"
          },
          {
            "kind": "bullet",
            "text": "Physical activity, mobility and work routines"
          },
          {
            "kind": "bullet",
            "text": "Certain medicines and underlying health conditions"
          },
          {
            "kind": "bullet",
            "text": "Hormonal, psychological and social factors"
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda traditionally discusses body constitution, food habits, digestion, activity and concepts such as Meda Dhatu when considering weight-related wellbeing. This perspective may inform a supportive conversation, but it does not replace medical assessment of weight-related conditions."
          },
          {
            "kind": "paragraph",
            "text": "Avoid crash diets, purging, unverified weight-loss products or promises of rapid weight reduction. Any medicine, supplement, fasting plan or intensive programme should be reviewed for safety with an appropriately qualified clinician."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Listen without judgement: Discuss your goals, concerns, health history, sleep, stress, food routine, mobility and previous experiences."
          },
          {
            "kind": "number",
            "text": "Review health context: Consider blood pressure, glucose, lipids, liver health, medicines and other factors where relevant."
          },
          {
            "kind": "number",
            "text": "Agree on realistic support: Where appropriate, discuss sustainable daily routines and supportive wellbeing measures."
          },
          {
            "kind": "number",
            "text": "Review progress broadly: Consider energy, mobility, sleep, metabolic markers and quality of life—not only the number on the weighing scale."
          }
        ],
        "orderedStart": 9
      },
      {
        "heading": "Practical habits to discuss with your care team",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Choose sustainable food changes rather than restrictive or extreme diets."
          },
          {
            "kind": "bullet",
            "text": "Build activity gradually in a way that suits your mobility, health and preferences."
          },
          {
            "kind": "bullet",
            "text": "Prioritise consistent sleep and discuss persistent snoring or daytime sleepiness with a clinician."
          },
          {
            "kind": "bullet",
            "text": "Seek support for stress, emotional eating or other challenges when needed."
          },
          {
            "kind": "bullet",
            "text": "Review medicines or health conditions that may affect weight with the prescribing clinician; do not stop medicines independently."
          },
          {
            "kind": "bullet",
            "text": "Set realistic, personally meaningful goals and review progress with a healthcare professional."
          }
        ]
      },
      {
        "heading": "When to seek medical advice",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Arrange a medical review if weight changes rapidly without explanation, if you have significant breathlessness, chest discomfort, severe daytime sleepiness, or symptoms that affect daily function. Chest pain, severe breathlessness or fainting requires urgent medical assessment."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is BMI enough to assess obesity?",
        "a": "No. BMI is a screening tool and does not directly measure body fat distribution or overall health. A clinician may also consider waist measurement, medical history, examination and relevant tests."
      },
      {
        "q": "Is obesity only caused by eating too much?",
        "a": "No. Body weight is influenced by biological, genetic, medical, psychological, environmental and social factors. It should not be reduced to a question of willpower."
      },
      {
        "q": "Can Ayurveda guarantee weight loss?",
        "a": "No weight-loss guarantee is made. Any supportive approach should be individualised, safe and realistic, and should not replace assessment or treatment of related health conditions."
      },
      {
        "q": "Are crash diets or prolonged fasting recommended?",
        "a": "Extreme diets and prolonged fasting can be unsafe for some people, particularly those with diabetes, other medical conditions or certain medicines. Discuss any major dietary change with a healthcare professional."
      },
      {
        "q": "Should progress be measured only by weight?",
        "a": "No. Depending on individual goals, progress may also include mobility, sleep, energy, blood pressure, glucose, lipid levels and quality of life."
      }
    ],
    "relatedConditions": [
      "metabolic-health",
      "heart-circulatory-health",
      "digestive-health",
      "joint-musculoskeletal-health",
      "fatty-liver"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  },
  {
    "slug": "uric-acid",
    "name": "Uric Acid",
    "icon": "gauge",
    "seoTitle": "High Uric Acid – Ayurvedic Consultation and Gout Awareness | BBETTER Ayurveda",
    "seoDescription": "Understand high uric acid, gout symptoms and the importance of proper assessment. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    "h1": "High Uric Acid – Understanding Uric Acid Levels and Joint Health",
    "intro": "Uric acid is a substance formed when the body breaks down purines. The kidneys remove much of it through urine. When uric acid levels in the blood are elevated, this is called hyperuricaemia.",
    "body": [
      "Uric acid is a substance formed when the body breaks down purines. The kidneys remove much of it through urine. When uric acid levels in the blood are elevated, this is called hyperuricaemia.",
      "A high uric acid result does not automatically mean a person has gout. Gout is a form of inflammatory arthritis that occurs when urate crystals build up in and around joints. Diagnosis depends on symptoms, clinical assessment and, when needed, additional tests.",
      "At BBETTER Ayurveda, our doctors can discuss your general wellbeing, daily routine and available reports. A painful, hot or swollen joint needs appropriate medical assessment; supportive Ayurvedic care must not delay diagnosis or prescribed gout treatment."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Possible symptoms and the difference between high uric acid and gout",
        "blocks": [
          {
            "kind": "bullet",
            "text": "High uric acid may cause no symptoms at all."
          },
          {
            "kind": "bullet",
            "text": "Gout can cause sudden episodes of severe joint pain, swelling, warmth and redness, often affecting the big toe but also the ankle, knee, wrist or other joints."
          },
          {
            "kind": "bullet",
            "text": "Some people with long-standing gout develop firm deposits called tophi around joints or other tissues."
          },
          {
            "kind": "bullet",
            "text": "Other conditions, including joint infection, can also cause a red, hot, swollen joint and must be considered."
          }
        ]
      },
      {
        "heading": "Factors associated with raised uric acid or gout",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Family history and genetic factors"
          },
          {
            "kind": "bullet",
            "text": "Reduced kidney function"
          },
          {
            "kind": "bullet",
            "text": "Some medicines, including certain diuretics"
          },
          {
            "kind": "bullet",
            "text": "Excess body weight and some metabolic conditions"
          },
          {
            "kind": "bullet",
            "text": "Alcohol intake and certain dietary patterns"
          },
          {
            "kind": "bullet",
            "text": "Dehydration and other individual health factors"
          }
        ]
      },
      {
        "heading": "The Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda has traditional descriptions of joint pain and inflammatory presentations, including Vata- and Pitta-related concepts. A practitioner may consider the person's overall health, digestion, food habits and daily routine when discussing supportive wellbeing."
          },
          {
            "kind": "paragraph",
            "text": "These traditional concepts do not establish a gout diagnosis and do not replace serum urate assessment, joint evaluation or prescribed urate-lowering treatment. Do not stop allopurinol, febuxostat or other prescribed medicines without consulting the treating clinician."
          }
        ]
      },
      {
        "heading": "How BBETTER Ayurveda approaches consultation",
        "blocks": [
          {
            "kind": "number",
            "text": "Symptom discussion: Review the location, onset, duration and pattern of joint pain or swelling, along with previous episodes."
          },
          {
            "kind": "number",
            "text": "Report and history review: Discuss serum urate results, kidney health, other conditions and current medicines."
          },
          {
            "kind": "number",
            "text": "Medical assessment: A hot, red, swollen joint requires prompt assessment to consider gout and other causes, including infection."
          },
          {
            "kind": "number",
            "text": "Supportive guidance: If appropriate, discuss general wellbeing and sustainable lifestyle habits alongside the medical care plan."
          }
        ],
        "orderedStart": 13
      },
      {
        "heading": "General habits to discuss with your clinician",
        "blocks": [
          {
            "kind": "bullet",
            "text": "Maintain adequate hydration unless your clinician has advised fluid restriction."
          },
          {
            "kind": "bullet",
            "text": "Follow a balanced eating pattern; no single diet is proven to prevent every gout flare or reliably lower uric acid for everyone."
          },
          {
            "kind": "bullet",
            "text": "Discuss alcohol intake, body weight and food choices with your healthcare professional."
          },
          {
            "kind": "bullet",
            "text": "Review medicines and kidney health with your clinician; do not stop prescribed medicines on your own."
          },
          {
            "kind": "bullet",
            "text": "Take prescribed urate-lowering therapy consistently and attend recommended blood tests and follow-up."
          },
          {
            "kind": "bullet",
            "text": "During a painful flare, follow the treatment advice given by your clinician rather than relying on massage or home remedies."
          }
        ]
      },
      {
        "heading": "When to seek medical attention",
        "blocks": [
          {
            "kind": "bullet",
            "text": "A new, very painful, red, hot or swollen joint should be assessed promptly, particularly if you have fever or feel unwell. Joint infection can resemble gout and needs urgent treatment."
          },
          {
            "kind": "bullet",
            "text": "Seek urgent assessment if joint pain is severe, rapidly worsening or accompanied by fever."
          },
          {
            "kind": "bullet",
            "text": "People with recurrent attacks, kidney disease, tophi or uncertainty about diagnosis should discuss specialist review with their treating clinician."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does high uric acid always mean gout?",
        "a": "No. Many people have elevated uric acid without gout symptoms. A blood result alone does not confirm gout; symptoms and clinical assessment matter."
      },
      {
        "q": "What are common symptoms of gout?",
        "a": "Gout often causes sudden severe pain, swelling, warmth and redness in a joint. The big toe is common, but other joints can be affected."
      },
      {
        "q": "Can uric acid be high without symptoms?",
        "a": "Yes. This is called asymptomatic hyperuricaemia. A clinician can decide whether further assessment or monitoring is appropriate."
      },
      {
        "q": "Can I stop allopurinol when my pain goes away?",
        "a": "Do not stop or change prescribed urate-lowering medicine without speaking to your treating clinician. Long-term treatment may be recommended for people with gout to reduce urate levels and future flares."
      },
      {
        "q": "Can a special diet cure gout or high uric acid?",
        "a": "No single diet is a cure. A balanced eating pattern and attention to individual risk factors can support general health, but some people need prescribed long-term urate-lowering treatment."
      }
    ],
    "relatedConditions": [
      "metabolic-health",
      "heart-circulatory-health",
      "digestive-health",
      "joint-musculoskeletal-health",
      "fatty-liver"
    ],
    "ctaTitle": "Book a Consultation",
    "ctaParagraphs": [
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ]
  }
];

export const METABOLIC_HEALTH_DISCLAIMER = "Information on these pages is for general education and does not replace medical diagnosis, emergency care or treatment from a qualified healthcare professional. Ayurvedic consultation and supportive care are individualised and should complement appropriate medical care. Do not stop, reduce or change prescribed medicines without consulting your treating clinician. Seek urgent medical attention for emergency symptoms described on the relevant page.";
export const getMetabolicHealthPage = (slug: string) => METABOLIC_HEALTH_PAGES.find((page) => page.slug === slug);
