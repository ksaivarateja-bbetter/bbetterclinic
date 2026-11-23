import type { TreatmentCategory } from "./treatments";

export interface DigestiveHealthContent extends TreatmentCategory {
  sections: { heading: string; blocks: { kind: "paragraph" | "bullet" | "number"; text: string }[] }[];
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string; linkText: string }[];
  ctaTitle: string;
  ctaParagraphs: string[];
}

// Clinic-supplied Batch 2 content; preview only until publication is explicitly approved.
export const DIGESTIVE_HEALTH_PAGES: DigestiveHealthContent[] = [
  {
    "slug": "digestive-health",
    "name": "Digestive Health",
    "icon": "leaf",
    "h1": "Digestive Health – Ayurvedic Consultation & Personalised Care",
    "seoTitle": "Digestive Health Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Explore digestive health concerns including piles, anal fissures, acidity, constipation, IBS and fatty liver. Consult BBETTER Ayurveda at Kukatpally and Nallagandla, Hyderabad.",
    "intro": "Digestive health plays an important role in everyday comfort, nutrition and overall wellbeing. However, recurring acidity, constipation, abdominal discomfort, irregular bowel movements and other digestive concerns can affect daily activities and quality of life.",
    "body": [
      "Digestive health plays an important role in everyday comfort, nutrition and overall wellbeing. However, recurring acidity, constipation, abdominal discomfort, irregular bowel movements and other digestive concerns can affect daily activities and quality of life.",
      "At BBETTER Ayurveda, we provide individual consultations for people experiencing different digestive health concerns. Our doctors review your symptoms, health history, lifestyle, food habits and available medical reports before discussing appropriate care options.",
      "Our approach focuses on understanding your concerns, supporting digestive wellbeing and recommending care according to your individual health requirements.",
      "Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."
    ],
    "conditions": [
      "Piles",
      "Anal Fissures",
      "Acidity",
      "Constipation",
      "Irritable Bowel Syndrome (IBS)",
      "Fatty Liver"
    ],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Understanding digestive health",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Digestive symptoms can have different causes and may sometimes overlap. For example, constipation can contribute to piles and anal fissures, while abdominal discomfort and irregular bowel movements may occur in several digestive conditions."
          },
          {
            "kind": "paragraph",
            "text": "It is important to identify the underlying concern rather than assume that all digestive symptoms have the same cause."
          },
          {
            "kind": "paragraph",
            "text": "Our consultation process considers:"
          },
          {
            "kind": "bullet",
            "text": "Current symptoms and how long they have been present"
          },
          {
            "kind": "bullet",
            "text": "Food habits and daily routines"
          },
          {
            "kind": "bullet",
            "text": "Bowel movement patterns"
          },
          {
            "kind": "bullet",
            "text": "Previous diagnoses and treatments"
          },
          {
            "kind": "bullet",
            "text": "Existing medical conditions and medications"
          },
          {
            "kind": "bullet",
            "text": "Relevant blood tests, scans or other medical reports"
          },
          {
            "kind": "paragraph",
            "text": "Where necessary, patients may be advised to consult an appropriate medical specialist or undergo further investigation."
          }
        ]
      },
      {
        "heading": "Ayurvedic perspective on digestive wellbeing",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "In Ayurveda, digestive function is traditionally discussed through concepts such as Agni and the balance of Doshas."
          },
          {
            "kind": "paragraph",
            "text": "These concepts form part of the traditional Ayurvedic approach to understanding an individual’s digestion, appetite, bowel habits and overall wellbeing."
          },
          {
            "kind": "paragraph",
            "text": "They are not substitutes for modern medical diagnoses or investigations. At BBETTER Ayurveda, our doctors consider the traditional Ayurvedic perspective alongside the patient’s symptoms, medical history and available clinical information."
          }
        ]
      },
      {
        "heading": "Our consultation approach",
        "blocks": [
          {
            "kind": "number",
            "text": "Initial discussion: Understand your symptoms, concerns and health history."
          },
          {
            "kind": "number",
            "text": "Individual assessment: Review relevant medical reports and lifestyle factors."
          },
          {
            "kind": "number",
            "text": "Care recommendations: Discuss suitable options based on the assessment."
          },
          {
            "kind": "number",
            "text": "Follow-up guidance: Review progress and adjust recommendations where appropriate."
          },
          {
            "kind": "paragraph",
            "text": "Not every therapy or treatment is suitable for every patient. Recommendations depend on the individual’s condition and clinical assessment."
          }
        ]
      },
      {
        "heading": "Supporting digestive wellbeing through daily habits",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on your health condition, your doctor may discuss:"
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular meal timings."
          },
          {
            "kind": "bullet",
            "text": "Eating a balanced diet with appropriate fibre."
          },
          {
            "kind": "bullet",
            "text": "Drinking sufficient fluids, unless medically restricted."
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular physical activity."
          },
          {
            "kind": "bullet",
            "text": "Avoiding prolonged straining during bowel movements."
          },
          {
            "kind": "bullet",
            "text": "Identifying individual food triggers."
          },
          {
            "kind": "bullet",
            "text": "Maintaining a consistent sleep routine."
          },
          {
            "kind": "paragraph",
            "text": "Dietary changes should be individualised, especially for people with IBS, liver disease or other medical conditions."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Do not delay medical evaluation for rectal bleeding, unexplained weight loss, persistent vomiting, severe abdominal pain, difficulty swallowing, blood in vomit, black stools or other new and concerning symptoms."
          },
          {
            "kind": "paragraph",
            "text": "Seek urgent medical care for heavy or continuous rectal bleeding, fainting, severe abdominal pain with vomiting, or signs of serious illness."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which digestive conditions can I consult BBETTER Ayurveda for?",
        "a": "We provide consultations for piles, anal fissures, acidity, constipation, IBS and fatty liver."
      },
      {
        "q": "Do I need medical reports for my consultation?",
        "a": "Bring any previous reports, prescriptions, scans or test results you have. Your doctor will advise whether additional investigations are necessary."
      },
      {
        "q": "Are Ayurvedic therapies suitable for every digestive condition?",
        "a": "No. Suitability depends on your diagnosis, symptoms, medical history and doctor’s assessment. Not every therapy is appropriate for every patient."
      },
      {
        "q": "Can I continue my existing medicines during Ayurvedic care?",
        "a": "Do not stop or change prescribed medicines without consulting the doctor responsible for your treatment. Inform your BBETTER doctor about all medicines and supplements you currently use."
      },
      {
        "q": "Where can I book a digestive health consultation?",
        "a": "You can book an appointment at either our Kukatpally or Nallagandla clinic in Hyderabad."
      }
    ],
    "relatedConditions": [
      "piles",
      "anal-fissure",
      "acidity",
      "constipation",
      "ibs",
      "fatty-liver"
    ],
    "ctaTitle": "Take the first step towards understanding your digestive health.",
    "ctaParagraphs": [
      "Book a consultation with BBETTER Ayurveda.",
      "PART 2 – INDIVIDUAL CONDITION PAGES"
    ],
    "conditionCards": [
      {
        "slug": "piles",
        "name": "Piles (Haemorrhoids)",
        "description": "Swollen veins around the anus or lower rectum that may cause bleeding, itching, discomfort or lumps.",
        "linkText": "Piles Consultation"
      },
      {
        "slug": "anal-fissure",
        "name": "Anal Fissures",
        "description": "Small tears in the lining of the anus that can cause sharp pain and bleeding during or after bowel movements.",
        "linkText": "Anal Fissure Consultation"
      },
      {
        "slug": "acidity",
        "name": "Acidity",
        "description": "A common term used for symptoms such as heartburn, acid reflux, sour burps and upper abdominal discomfort.",
        "linkText": "Acidity Consultation"
      },
      {
        "slug": "constipation",
        "name": "Constipation",
        "description": "Difficulty passing stools, hard stools, infrequent bowel movements or a feeling of incomplete evacuation.",
        "linkText": "Constipation Consultation"
      },
      {
        "slug": "ibs",
        "name": "Irritable Bowel Syndrome (IBS)",
        "description": "A digestive disorder associated with recurring abdominal pain and changes in bowel habits, including constipation, diarrhoea or both.",
        "linkText": "IBS Consultation"
      },
      {
        "slug": "fatty-liver",
        "name": "Fatty Liver",
        "description": "A condition involving excess fat accumulation in the liver. It may be associated with metabolic health concerns and often has few noticeable symptoms.",
        "linkText": "Fatty Liver Consultation"
      }
    ]
  },
  {
    "slug": "piles",
    "name": "Piles",
    "icon": "leaf",
    "h1": "Piles – Understanding Symptoms, Causes and Care Options",
    "seoTitle": "Piles Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Experiencing piles symptoms such as itching, discomfort or rectal bleeding? Consult BBETTER Ayurveda at Kukatpally and Nallagandla, Hyderabad.",
    "intro": "Piles, medically known as haemorrhoids, are swollen veins in or around the anus and lower rectum. They may cause discomfort during daily activities and bowel movements.",
    "body": [
      "Piles, medically known as haemorrhoids, are swollen veins in or around the anus and lower rectum. They may cause discomfort during daily activities and bowel movements.",
      "Some people experience itching or swelling, while others notice bright red bleeding during or after passing stools. Symptoms can vary depending on the type and severity of the condition.",
      "At BBETTER Ayurveda, we provide individual consultations for people experiencing piles-related concerns. Our doctors review symptoms, bowel habits, medical history and previous treatments before discussing appropriate care options."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms of piles",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Symptoms may include:"
          },
          {
            "kind": "bullet",
            "text": "Bright red blood during or after passing stools."
          },
          {
            "kind": "bullet",
            "text": "Itching or irritation around the anus."
          },
          {
            "kind": "bullet",
            "text": "Swelling or lumps around the anal opening."
          },
          {
            "kind": "bullet",
            "text": "Discomfort while sitting."
          },
          {
            "kind": "bullet",
            "text": "Pain around the anal area, particularly with external piles."
          },
          {
            "kind": "bullet",
            "text": "A feeling of incomplete bowel evacuation."
          },
          {
            "kind": "bullet",
            "text": "Prolapse of internal haemorrhoidal tissue."
          },
          {
            "kind": "paragraph",
            "text": "Not every symptom around the anal area is caused by piles. A proper medical assessment is important, especially when bleeding is present."
          }
        ]
      },
      {
        "heading": "What may contribute to piles?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Factors associated with piles include:"
          },
          {
            "kind": "bullet",
            "text": "Chronic constipation."
          },
          {
            "kind": "bullet",
            "text": "Straining during bowel movements."
          },
          {
            "kind": "bullet",
            "text": "Spending prolonged periods on the toilet."
          },
          {
            "kind": "bullet",
            "text": "Low dietary fibre intake."
          },
          {
            "kind": "bullet",
            "text": "Persistent diarrhoea."
          },
          {
            "kind": "bullet",
            "text": "Pregnancy."
          },
          {
            "kind": "bullet",
            "text": "Age-related changes in supporting tissues."
          },
          {
            "kind": "bullet",
            "text": "Repeated heavy lifting."
          }
        ]
      },
      {
        "heading": "Understanding piles from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda has traditional descriptions of anorectal conditions, including Arsha."
          },
          {
            "kind": "paragraph",
            "text": "An Ayurvedic assessment may consider bowel habits, digestion, dietary patterns and individual health characteristics."
          },
          {
            "kind": "paragraph",
            "text": "Traditional Ayurvedic concepts should not be treated as a replacement for medical diagnosis. Rectal bleeding and anal discomfort may have causes other than haemorrhoids."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "At BBETTER Ayurveda, the consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Discussion of bleeding, pain, itching and swelling."
          },
          {
            "kind": "bullet",
            "text": "Review of bowel habits and constipation history."
          },
          {
            "kind": "bullet",
            "text": "Assessment of previous diagnoses and treatments."
          },
          {
            "kind": "bullet",
            "text": "Review of relevant reports and medications."
          },
          {
            "kind": "bullet",
            "text": "Discussion of appropriate lifestyle and dietary guidance."
          },
          {
            "kind": "bullet",
            "text": "Recommendations for further medical evaluation when necessary."
          },
          {
            "kind": "paragraph",
            "text": "Any Ayurvedic treatment or therapy is considered only after individual assessment. Patients with significant bleeding, severe pain or prolapsed tissue may need evaluation by a colorectal or general surgeon."
          }
        ]
      },
      {
        "heading": "Lifestyle and bowel-care guidance",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on individual suitability, general measures may include:"
          },
          {
            "kind": "bullet",
            "text": "Eating fibre-containing foods."
          },
          {
            "kind": "bullet",
            "text": "Drinking sufficient water."
          },
          {
            "kind": "bullet",
            "text": "Avoiding excessive straining."
          },
          {
            "kind": "bullet",
            "text": "Responding promptly to the urge to pass stools."
          },
          {
            "kind": "bullet",
            "text": "Avoiding prolonged sitting on the toilet."
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular physical activity."
          },
          {
            "kind": "bullet",
            "text": "Following appropriate medical advice for constipation."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Rectal bleeding should not automatically be assumed to be piles."
          },
          {
            "kind": "paragraph",
            "text": "Seek medical evaluation for any new or recurring rectal bleeding, changes in bowel habits or persistent anal symptoms."
          },
          {
            "kind": "paragraph",
            "text": "Seek urgent care for heavy or continuous bleeding, large blood clots, faintness, severe anal pain or bleeding accompanied by fever or significant abdominal discomfort."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What are piles?",
        "a": "Piles are swollen veins in or around the anus and lower rectum. They may cause bleeding, itching, swelling and discomfort."
      },
      {
        "q": "Do piles always cause pain?",
        "a": "No. Internal piles may cause bleeding without pain. External piles can cause itching, tenderness or pain."
      },
      {
        "q": "Can constipation make piles worse?",
        "a": "Constipation and straining during bowel movements can contribute to piles and worsen symptoms."
      },
      {
        "q": "Does every case of rectal bleeding mean piles?",
        "a": "No. Rectal bleeding can have several causes. Medical evaluation is important to identify the actual cause."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for piles?",
        "a": "Yes. BBETTER Ayurveda provides individual consultations at Kukatpally and Nallagandla. Treatment recommendations depend on the medical assessment and suitability."
      }
    ],
    "relatedConditions": [
      "anal-fissure",
      "constipation",
      "digestive-health",
      "metabolic-health"
    ],
    "ctaTitle": "Experiencing piles-related discomfort?",
    "ctaParagraphs": [
      "Discuss your symptoms with a BBETTER Ayurveda doctor.",
      "Book a consultation at Kukatpally or Nallagandla."
    ]
  },
  {
    "slug": "anal-fissure",
    "name": "Anal Fissures",
    "icon": "leaf",
    "h1": "Anal Fissures – Understanding Pain, Symptoms and Care Options",
    "seoTitle": "Anal Fissure Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Experiencing sharp pain or bleeding during bowel movements? Consult BBETTER Ayurveda for an individual assessment of anal fissure concerns in Hyderabad.",
    "intro": "An anal fissure is a small tear in the lining of the anus. It can cause sharp pain during bowel movements, burning discomfort afterwards and sometimes bright red bleeding.",
    "body": [
      "An anal fissure is a small tear in the lining of the anus. It can cause sharp pain during bowel movements, burning discomfort afterwards and sometimes bright red bleeding.",
      "Anal fissures can develop in association with hard stools and constipation, although frequent diarrhoea and other medical conditions may also contribute.",
      "At BBETTER Ayurveda, we provide consultations for people experiencing anal fissure-related symptoms. Our doctors review bowel habits, symptoms and medical history before discussing suitable care options."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Anal fissure symptoms may include:"
          },
          {
            "kind": "bullet",
            "text": "Sharp or severe pain while passing stools."
          },
          {
            "kind": "bullet",
            "text": "Burning pain that continues after a bowel movement."
          },
          {
            "kind": "bullet",
            "text": "Small amounts of bright red blood on toilet paper or stools."
          },
          {
            "kind": "bullet",
            "text": "Discomfort around the anal opening."
          },
          {
            "kind": "bullet",
            "text": "Spasm or tightness around the anal muscles."
          },
          {
            "kind": "bullet",
            "text": "Avoiding bowel movements because of pain."
          }
        ]
      },
      {
        "heading": "What may contribute to anal fissures?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Possible contributing factors include:"
          },
          {
            "kind": "bullet",
            "text": "Passing hard or large stools."
          },
          {
            "kind": "bullet",
            "text": "Chronic constipation."
          },
          {
            "kind": "bullet",
            "text": "Repeated straining during bowel movements."
          },
          {
            "kind": "bullet",
            "text": "Frequent diarrhoea."
          },
          {
            "kind": "bullet",
            "text": "Pregnancy and childbirth."
          },
          {
            "kind": "bullet",
            "text": "Certain inflammatory bowel conditions."
          },
          {
            "kind": "bullet",
            "text": "Other medical conditions affecting the anal region."
          }
        ]
      },
      {
        "heading": "Understanding anal fissures from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurvedic assessment traditionally considers digestive function, bowel habits, dietary patterns and individual health characteristics."
          },
          {
            "kind": "paragraph",
            "text": "These traditional concepts can inform an Ayurvedic consultation, but an anal fissure is a physical tear that may require medical examination and appropriate treatment."
          },
          {
            "kind": "paragraph",
            "text": "Persistent or recurring fissures should be assessed by a qualified medical professional."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Understanding the duration and severity of pain."
          },
          {
            "kind": "bullet",
            "text": "Discussing bleeding and bowel movement patterns."
          },
          {
            "kind": "bullet",
            "text": "Reviewing constipation or diarrhoea history."
          },
          {
            "kind": "bullet",
            "text": "Reviewing previous examinations and treatments."
          },
          {
            "kind": "bullet",
            "text": "Discussing appropriate dietary and lifestyle guidance."
          },
          {
            "kind": "bullet",
            "text": "Advising medical or specialist evaluation when necessary."
          },
          {
            "kind": "paragraph",
            "text": "Any therapy or treatment recommendation is individualised. Do not attempt to manage a persistent fissure using unverified remedies or self-prescribed medicines."
          }
        ]
      },
      {
        "heading": "Daily care and lifestyle guidance",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on your condition, general measures may include:"
          },
          {
            "kind": "bullet",
            "text": "Keeping stools soft through appropriate dietary fibre and fluids."
          },
          {
            "kind": "bullet",
            "text": "Avoiding excessive straining."
          },
          {
            "kind": "bullet",
            "text": "Not delaying bowel movements."
          },
          {
            "kind": "bullet",
            "text": "Maintaining gentle hygiene around the anal area."
          },
          {
            "kind": "bullet",
            "text": "Discussing warm sitz baths with your healthcare professional."
          },
          {
            "kind": "bullet",
            "text": "Following medical advice for constipation or diarrhoea."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Consult a doctor if anal pain or bleeding is persistent, worsening or recurring."
          },
          {
            "kind": "paragraph",
            "text": "Seek prompt medical attention if pain is severe or accompanied by fever, swelling, pus or feeling generally unwell. These symptoms may indicate an infection or another condition requiring treatment."
          },
          {
            "kind": "paragraph",
            "text": "Heavy or continuous bleeding requires urgent care."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is an anal fissure?",
        "a": "An anal fissure is a small tear in the lining of the anus that may cause pain and bleeding during bowel movements."
      },
      {
        "q": "Is constipation related to anal fissures?",
        "a": "Yes. Hard stools and straining can contribute to the development of anal fissures."
      },
      {
        "q": "Can an anal fissure cause bleeding?",
        "a": "Yes. It may cause small amounts of bright red blood during or after passing stools. However, bleeding needs appropriate medical assessment."
      },
      {
        "q": "Can an anal fissure heal without treatment?",
        "a": "Some acute fissures heal with appropriate bowel care, but persistent or recurring fissures may require medical treatment."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for anal fissure concerns?",
        "a": "Yes. You can book an individual consultation at either BBETTER Ayurveda branch. Your doctor will assess your symptoms and discuss appropriate care or referral where necessary."
      }
    ],
    "relatedConditions": [
      "piles",
      "constipation",
      "digestive-health",
      "metabolic-health"
    ],
    "ctaTitle": "Experiencing pain during bowel movements?",
    "ctaParagraphs": [
      "Get your symptoms assessed rather than ignoring recurring discomfort.",
      "Book a consultation with BBETTER Ayurveda."
    ]
  },
  {
    "slug": "acidity",
    "name": "Acidity",
    "icon": "leaf",
    "h1": "Acidity – Understanding Heartburn, Acid Reflux and Digestive Discomfort",
    "seoTitle": "Acidity Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Experiencing heartburn, sour burps or acid reflux? Consult BBETTER Ayurveda at Kukatpally and Nallagandla for individual digestive health guidance.",
    "intro": "Acidity is a commonly used term for symptoms such as heartburn, sour burps, acid reflux and upper abdominal discomfort.",
    "body": [
      "Acidity is a commonly used term for symptoms such as heartburn, sour burps, acid reflux and upper abdominal discomfort.",
      "These symptoms can occur when stomach contents move back into the food pipe. When reflux occurs frequently or causes complications, it may be diagnosed as gastro-oesophageal reflux disease (GERD).",
      "At BBETTER Ayurveda, we provide consultations for people experiencing recurring acidity and digestive discomfort. Our doctors review symptom patterns, food habits, lifestyle and medical history before discussing suitable care options."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Acidity and reflux-related symptoms may include:"
          },
          {
            "kind": "bullet",
            "text": "Burning sensation in the chest or upper abdomen."
          },
          {
            "kind": "bullet",
            "text": "Sour or bitter taste in the mouth."
          },
          {
            "kind": "bullet",
            "text": "Acid or food coming back into the throat."
          },
          {
            "kind": "bullet",
            "text": "Frequent burping."
          },
          {
            "kind": "bullet",
            "text": "Discomfort after meals."
          },
          {
            "kind": "bullet",
            "text": "Symptoms that become worse when lying down."
          },
          {
            "kind": "bullet",
            "text": "Night-time heartburn."
          },
          {
            "kind": "bullet",
            "text": "Throat irritation associated with reflux."
          },
          {
            "kind": "paragraph",
            "text": "Persistent symptoms should be evaluated because several digestive and non-digestive conditions can produce similar discomfort."
          }
        ]
      },
      {
        "heading": "What may contribute to acidity?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Possible contributing factors include:"
          },
          {
            "kind": "bullet",
            "text": "Large or heavy meals."
          },
          {
            "kind": "bullet",
            "text": "Eating close to bedtime."
          },
          {
            "kind": "bullet",
            "text": "Individual food and beverage triggers."
          },
          {
            "kind": "bullet",
            "text": "Certain medications."
          },
          {
            "kind": "bullet",
            "text": "Excess body weight."
          },
          {
            "kind": "bullet",
            "text": "Smoking."
          },
          {
            "kind": "bullet",
            "text": "Pregnancy."
          },
          {
            "kind": "bullet",
            "text": "Problems involving the lower oesophageal sphincter."
          },
          {
            "kind": "paragraph",
            "text": "Not everyone has the same food triggers. Individual patterns should be assessed instead of following unnecessary restrictive diets."
          }
        ]
      },
      {
        "heading": "Understanding acidity from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "In Ayurveda, digestive function is traditionally discussed through concepts such as Agni and Pitta."
          },
          {
            "kind": "paragraph",
            "text": "An Ayurvedic consultation may consider appetite, digestion, meal patterns, symptoms and individual health characteristics."
          },
          {
            "kind": "paragraph",
            "text": "These traditional concepts are not equivalent to a medical diagnosis of acid reflux or GERD. Persistent reflux symptoms may require medical evaluation and evidence-based treatment."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Understanding when heartburn or reflux occurs."
          },
          {
            "kind": "bullet",
            "text": "Reviewing food habits and meal timings."
          },
          {
            "kind": "bullet",
            "text": "Discussing symptom frequency and severity."
          },
          {
            "kind": "bullet",
            "text": "Reviewing existing medicines and medical reports."
          },
          {
            "kind": "bullet",
            "text": "Considering lifestyle factors."
          },
          {
            "kind": "bullet",
            "text": "Discussing individualised dietary guidance."
          },
          {
            "kind": "bullet",
            "text": "Recommending medical evaluation when appropriate."
          },
          {
            "kind": "paragraph",
            "text": "Treatment and therapy recommendations depend on the assessment. Ayurvedic care should not replace necessary medical treatment for GERD or related complications."
          }
        ]
      },
      {
        "heading": "Lifestyle guidance",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on individual needs, your doctor may discuss:"
          },
          {
            "kind": "bullet",
            "text": "Eating moderate-sized meals."
          },
          {
            "kind": "bullet",
            "text": "Avoiding lying down immediately after meals."
          },
          {
            "kind": "bullet",
            "text": "Allowing approximately 2–3 hours between the evening meal and bedtime where appropriate."
          },
          {
            "kind": "bullet",
            "text": "Identifying foods that consistently trigger symptoms."
          },
          {
            "kind": "bullet",
            "text": "Maintaining a healthy weight where advised."
          },
          {
            "kind": "bullet",
            "text": "Avoiding smoking."
          },
          {
            "kind": "bullet",
            "text": "Following an appropriate sleep routine."
          },
          {
            "kind": "paragraph",
            "text": "Do not discontinue prescribed acid-reducing medication without medical advice."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Seek medical evaluation if symptoms are frequent, persistent or do not improve with appropriate care."
          },
          {
            "kind": "paragraph",
            "text": "Difficulty swallowing, painful swallowing, repeated vomiting, unexplained weight loss, vomiting blood or black stools require prompt medical assessment."
          },
          {
            "kind": "paragraph",
            "text": "Important: New, severe or unexplained chest pain must not automatically be assumed to be acidity. Seek emergency medical care, especially if it occurs with breathlessness, sweating, faintness or pain spreading to the arm, jaw or back."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is acidity?",
        "a": "Acidity is a common term for symptoms such as heartburn, sour burps and acid reflux. Persistent symptoms may be associated with GERD."
      },
      {
        "q": "Can acidity occur after eating?",
        "a": "Yes. Some people experience reflux or heartburn after meals, particularly when meals are large or when they lie down soon afterwards."
      },
      {
        "q": "Is acidity the same as GERD?",
        "a": "No. Occasional reflux and chronic gastro-oesophageal reflux disease are not the same. A doctor can assess recurring symptoms."
      },
      {
        "q": "Should I stop my acidity medicines when starting Ayurvedic consultation?",
        "a": "No. Do not stop or change prescribed medication without consulting the doctor who prescribed it."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for recurring acidity?",
        "a": "Yes. BBETTER Ayurveda provides individual consultations at Kukatpally and Nallagandla, Hyderabad."
      }
    ],
    "relatedConditions": [
      "digestive-health",
      "ibs",
      "lifestyle-wellness"
    ],
    "ctaTitle": "Recurring acidity affecting your daily routine?",
    "ctaParagraphs": [
      "Discuss your symptoms with a BBETTER Ayurveda doctor.",
      "Book your consultation today."
    ]
  },
  {
    "slug": "constipation",
    "name": "Constipation",
    "icon": "leaf",
    "h1": "Constipation – Understanding Bowel Habits, Symptoms and Care",
    "seoTitle": "Constipation Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Experiencing hard stools, difficulty passing stools or incomplete bowel movements? Consult BBETTER Ayurveda for individual digestive health guidance.",
    "intro": "Constipation is a common digestive concern involving difficulty passing stools or changes in normal bowel habits.",
    "body": [
      "Constipation is a common digestive concern involving difficulty passing stools or changes in normal bowel habits.",
      "Some people experience hard or dry stools, while others may have infrequent bowel movements, straining or a feeling that the bowel has not emptied completely.",
      "Constipation may be temporary or persistent. Understanding the possible contributing factors is important when deciding on appropriate care.",
      "At BBETTER Ayurveda, we provide individual consultations for people experiencing constipation and related digestive concerns."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Constipation may involve:"
          },
          {
            "kind": "bullet",
            "text": "Fewer than three bowel movements per week."
          },
          {
            "kind": "bullet",
            "text": "Hard, dry or lumpy stools."
          },
          {
            "kind": "bullet",
            "text": "Difficulty or pain while passing stools."
          },
          {
            "kind": "bullet",
            "text": "Excessive straining."
          },
          {
            "kind": "bullet",
            "text": "A feeling of incomplete evacuation."
          },
          {
            "kind": "bullet",
            "text": "Abdominal discomfort or bloating."
          },
          {
            "kind": "bullet",
            "text": "Changes in usual bowel habits."
          },
          {
            "kind": "paragraph",
            "text": "Bowel frequency varies between individuals. The consistency of stools, discomfort and changes from a person’s usual pattern are also important."
          }
        ]
      },
      {
        "heading": "What may contribute to constipation?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Possible factors include:"
          },
          {
            "kind": "bullet",
            "text": "Insufficient dietary fibre."
          },
          {
            "kind": "bullet",
            "text": "Inadequate fluid intake."
          },
          {
            "kind": "bullet",
            "text": "Low physical activity."
          },
          {
            "kind": "bullet",
            "text": "Ignoring the urge to pass stools."
          },
          {
            "kind": "bullet",
            "text": "Changes in daily routine or travel."
          },
          {
            "kind": "bullet",
            "text": "Certain medications and supplements."
          },
          {
            "kind": "bullet",
            "text": "Pregnancy."
          },
          {
            "kind": "bullet",
            "text": "Diabetes or thyroid-related conditions."
          },
          {
            "kind": "bullet",
            "text": "Certain digestive or neurological conditions."
          },
          {
            "kind": "bullet",
            "text": "Pelvic floor dysfunction."
          },
          {
            "kind": "paragraph",
            "text": "Persistent constipation should be assessed rather than assumed to be caused only by food habits."
          }
        ]
      },
      {
        "heading": "Understanding constipation from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda traditionally considers bowel function, digestive strength, diet, routine and individual Dosha characteristics."
          },
          {
            "kind": "paragraph",
            "text": "Vata is one of the traditional concepts considered in Ayurvedic discussions of bowel irregularity."
          },
          {
            "kind": "paragraph",
            "text": "These concepts are part of the traditional Ayurvedic framework and do not replace medical assessment of chronic constipation or its underlying causes."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "At BBETTER Ayurveda, your consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Reviewing the frequency and pattern of bowel movements."
          },
          {
            "kind": "bullet",
            "text": "Discussing stool consistency and straining."
          },
          {
            "kind": "bullet",
            "text": "Understanding food and fluid intake."
          },
          {
            "kind": "bullet",
            "text": "Reviewing physical activity and daily routine."
          },
          {
            "kind": "bullet",
            "text": "Checking current medicines and supplements."
          },
          {
            "kind": "bullet",
            "text": "Reviewing previous medical investigations."
          },
          {
            "kind": "bullet",
            "text": "Discussing appropriate individualised care and referral when needed."
          },
          {
            "kind": "paragraph",
            "text": "Any treatment recommendation depends on the assessment and the cause of constipation."
          }
        ]
      },
      {
        "heading": "Daily habits that may support bowel regularity",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on individual health requirements, general measures may include:"
          },
          {
            "kind": "bullet",
            "text": "Eating an appropriate amount of fibre."
          },
          {
            "kind": "bullet",
            "text": "Increasing fibre gradually rather than suddenly."
          },
          {
            "kind": "bullet",
            "text": "Drinking sufficient fluids, unless medically restricted."
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular physical activity."
          },
          {
            "kind": "bullet",
            "text": "Avoiding unnecessary delay when the urge to pass stools occurs."
          },
          {
            "kind": "bullet",
            "text": "Establishing a regular toilet routine."
          },
          {
            "kind": "bullet",
            "text": "Reviewing medicines that may contribute to constipation with a healthcare professional."
          },
          {
            "kind": "paragraph",
            "text": "Do not stop prescribed medicines or use laxatives for extended periods without appropriate medical guidance."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Consult a doctor for persistent constipation, a significant change in bowel habits or symptoms that do not improve."
          },
          {
            "kind": "paragraph",
            "text": "Seek prompt medical assessment if constipation occurs with rectal bleeding, blood in stools, persistent abdominal pain or unexplained weight loss."
          },
          {
            "kind": "paragraph",
            "text": "Severe abdominal pain, vomiting, fever or inability to pass gas or stools requires urgent medical evaluation."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I know if I have constipation?",
        "a": "Hard or dry stools, difficulty passing stools, straining, incomplete evacuation and fewer bowel movements than usual may indicate constipation."
      },
      {
        "q": "Can low fibre intake contribute to constipation?",
        "a": "Yes. Insufficient dietary fibre can contribute to constipation in some people."
      },
      {
        "q": "Can medicines cause constipation?",
        "a": "Yes. Certain medicines and supplements can affect bowel movements. Discuss possible side effects with your healthcare professional before making changes."
      },
      {
        "q": "Is it normal to have a bowel movement every day?",
        "a": "Not necessarily. Normal bowel frequency varies. Stool consistency, discomfort and changes from your usual pattern are also important."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for constipation?",
        "a": "Yes. You can book an individual consultation at our Kukatpally or Nallagandla clinic."
      }
    ],
    "relatedConditions": [
      "piles",
      "anal-fissure",
      "ibs",
      "digestive-health",
      "metabolic-health"
    ],
    "ctaTitle": "Experiencing recurring constipation?",
    "ctaParagraphs": [
      "Understand your bowel health with an individual consultation.",
      "Book an appointment with BBETTER Ayurveda."
    ]
  },
  {
    "slug": "ibs",
    "name": "Irritable Bowel Syndrome (IBS)",
    "icon": "leaf",
    "h1": "Irritable Bowel Syndrome (IBS) – Understanding Symptoms and Digestive Health",
    "seoTitle": "IBS Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Experiencing recurring abdominal pain, bloating, constipation or diarrhoea? Consult BBETTER Ayurveda for an individual assessment of IBS-related concerns.",
    "intro": "Irritable Bowel Syndrome (IBS) is a common disorder involving recurring abdominal pain and changes in bowel habits.",
    "body": [
      "Irritable Bowel Syndrome (IBS) is a common disorder involving recurring abdominal pain and changes in bowel habits.",
      "People with IBS may experience constipation, diarrhoea or alternating episodes of both. Bloating and changes in stool consistency are also common.",
      "IBS can affect daily routines, food choices, work and social activities. Symptoms vary considerably between individuals.",
      "At BBETTER Ayurveda, we provide consultations for people experiencing IBS-related digestive concerns. Our doctors review symptoms, medical history, food habits and previous investigations before discussing appropriate care options."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Symptoms may include:"
          },
          {
            "kind": "bullet",
            "text": "Recurring abdominal pain or cramps."
          },
          {
            "kind": "bullet",
            "text": "Bloating and abdominal fullness."
          },
          {
            "kind": "bullet",
            "text": "Excessive gas."
          },
          {
            "kind": "bullet",
            "text": "Constipation."
          },
          {
            "kind": "bullet",
            "text": "Diarrhoea."
          },
          {
            "kind": "bullet",
            "text": "Alternating constipation and diarrhoea."
          },
          {
            "kind": "bullet",
            "text": "Changes in stool consistency."
          },
          {
            "kind": "bullet",
            "text": "A feeling of incomplete bowel evacuation."
          },
          {
            "kind": "bullet",
            "text": "Symptoms that change after bowel movements."
          },
          {
            "kind": "paragraph",
            "text": "IBS symptoms can overlap with other digestive conditions. A proper medical assessment is important before concluding that symptoms are caused by IBS."
          }
        ]
      },
      {
        "heading": "Different IBS patterns",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "IBS may be described according to the predominant bowel pattern:"
          },
          {
            "kind": "paragraph",
            "text": "IBS with constipation (IBS-C): Constipation is the predominant bowel concern."
          },
          {
            "kind": "paragraph",
            "text": "IBS with diarrhoea (IBS-D): Diarrhoea is the predominant bowel concern."
          },
          {
            "kind": "paragraph",
            "text": "IBS with mixed bowel habits (IBS-M): Both constipation and diarrhoea occur."
          },
          {
            "kind": "paragraph",
            "text": "Your doctor can help determine the appropriate diagnosis and whether additional investigations are needed."
          }
        ]
      },
      {
        "heading": "What may contribute to IBS symptoms?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The exact cause of IBS is not fully understood. Several factors may be involved, including:"
          },
          {
            "kind": "bullet",
            "text": "Changes in communication between the brain and gut."
          },
          {
            "kind": "bullet",
            "text": "Increased sensitivity of the digestive tract."
          },
          {
            "kind": "bullet",
            "text": "Changes in intestinal movement."
          },
          {
            "kind": "bullet",
            "text": "Certain food-related triggers."
          },
          {
            "kind": "bullet",
            "text": "Previous gastrointestinal infections in some individuals."
          },
          {
            "kind": "bullet",
            "text": "Stress and sleep-related factors."
          },
          {
            "kind": "paragraph",
            "text": "Stress may influence symptoms, but IBS is not simply a psychological condition."
          }
        ]
      },
      {
        "heading": "Understanding IBS from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda traditionally considers digestive function, bowel habits, appetite, food patterns and individual Dosha characteristics."
          },
          {
            "kind": "paragraph",
            "text": "Concepts such as Agni and Vata may form part of the traditional Ayurvedic assessment."
          },
          {
            "kind": "paragraph",
            "text": "These concepts are not equivalent to a modern diagnosis of IBS. IBS requires an appropriate clinical assessment, and other digestive conditions may need to be ruled out."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Understanding the frequency and pattern of symptoms."
          },
          {
            "kind": "bullet",
            "text": "Reviewing constipation and diarrhoea episodes."
          },
          {
            "kind": "bullet",
            "text": "Discussing bloating, abdominal pain and food-related triggers."
          },
          {
            "kind": "bullet",
            "text": "Reviewing previous diagnoses and investigations."
          },
          {
            "kind": "bullet",
            "text": "Considering stress, sleep and daily routines."
          },
          {
            "kind": "bullet",
            "text": "Discussing individualised dietary and lifestyle guidance."
          },
          {
            "kind": "bullet",
            "text": "Recommending further medical evaluation where appropriate."
          },
          {
            "kind": "paragraph",
            "text": "Care recommendations are individualised. IBS management may require coordination with a gastroenterologist, particularly when symptoms are persistent or atypical."
          }
        ]
      },
      {
        "heading": "Lifestyle and food-related guidance",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on your symptoms, your doctor may discuss:"
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular meal timings."
          },
          {
            "kind": "bullet",
            "text": "Keeping a record of foods and symptoms."
          },
          {
            "kind": "bullet",
            "text": "Identifying individual food triggers."
          },
          {
            "kind": "bullet",
            "text": "Maintaining adequate hydration."
          },
          {
            "kind": "bullet",
            "text": "Choosing suitable fibre sources."
          },
          {
            "kind": "bullet",
            "text": "Regular physical activity."
          },
          {
            "kind": "bullet",
            "text": "Stress-management techniques."
          },
          {
            "kind": "bullet",
            "text": "Maintaining a consistent sleep schedule."
          },
          {
            "kind": "paragraph",
            "text": "Some people may benefit from a supervised low-FODMAP dietary approach. It should not be followed as a permanent restrictive diet without appropriate guidance."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Do not assume that every episode of abdominal pain or diarrhoea is IBS."
          },
          {
            "kind": "paragraph",
            "text": "Seek medical evaluation for blood in stools, unexplained weight loss, persistent fever, anaemia, symptoms that wake you from sleep, a new persistent change in bowel habits or a family history of significant digestive disease."
          },
          {
            "kind": "paragraph",
            "text": "Severe abdominal pain, dehydration, persistent vomiting or significant bleeding requires prompt medical attention."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is IBS?",
        "a": "IBS is a digestive disorder associated with recurring abdominal pain and changes in bowel habits, including constipation, diarrhoea or both."
      },
      {
        "q": "Does IBS cause both constipation and diarrhoea?",
        "a": "Yes. Some people experience alternating episodes of constipation and diarrhoea. This is commonly described as mixed-pattern IBS."
      },
      {
        "q": "Is IBS the same as inflammatory bowel disease (IBD)?",
        "a": "No. IBS and IBD are different conditions. IBD includes diseases such as Crohn’s disease and ulcerative colitis and involves intestinal inflammation."
      },
      {
        "q": "Can stress affect IBS symptoms?",
        "a": "Stress can influence symptoms in some people. Sleep, lifestyle and gut-brain interactions may also play a role."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for IBS?",
        "a": "Yes. BBETTER Ayurveda provides individual consultations at Kukatpally and Nallagandla. Your doctor will review your symptoms and discuss appropriate care or referral."
      }
    ],
    "relatedConditions": [
      "constipation",
      "acidity",
      "digestive-health",
      "lifestyle-wellness"
    ],
    "ctaTitle": "Recurring bloating, abdominal discomfort or irregular bowel habits?",
    "ctaParagraphs": [
      "Get your digestive concerns assessed.",
      "Book a consultation with BBETTER Ayurveda."
    ]
  },
  {
    "slug": "fatty-liver",
    "name": "Fatty Liver",
    "icon": "leaf",
    "h1": "Fatty Liver – Understanding Liver Health and Metabolic Wellness",
    "seoTitle": "Fatty Liver Consultation in Hyderabad | BBETTER Ayurveda",
    "seoDescription": "Learn about fatty liver, metabolic health and lifestyle factors. Consult BBETTER Ayurveda at Kukatpally and Nallagandla for individual health guidance.",
    "intro": "Fatty liver refers to excess fat accumulation in the liver.",
    "body": [
      "Fatty liver refers to excess fat accumulation in the liver.",
      "Metabolic dysfunction-associated steatotic liver disease (MASLD), previously commonly called non-alcoholic fatty liver disease (NAFLD), is one important form of fatty liver disease.",
      "It is frequently associated with metabolic health factors such as excess body weight, insulin resistance, type 2 diabetes and abnormal blood lipid levels.",
      "Many people with fatty liver have no noticeable symptoms. The condition may be identified during an ultrasound scan or routine medical investigation.",
      "At BBETTER Ayurveda, we provide individual consultations for people seeking guidance related to fatty liver and overall metabolic wellbeing."
    ],
    "conditions": [],
    "approach": [],
    "relatedTherapies": [],
    "sections": [
      {
        "heading": "Common symptoms",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Fatty liver often does not cause noticeable symptoms, particularly during early stages."
          },
          {
            "kind": "paragraph",
            "text": "Some people may experience:"
          },
          {
            "kind": "bullet",
            "text": "Fatigue."
          },
          {
            "kind": "bullet",
            "text": "General discomfort in the upper-right abdomen."
          },
          {
            "kind": "bullet",
            "text": "A feeling of reduced energy."
          },
          {
            "kind": "paragraph",
            "text": "These symptoms are not specific to fatty liver. Medical evaluation and appropriate investigations are necessary to assess liver health."
          }
        ]
      },
      {
        "heading": "What may contribute to fatty liver?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Factors associated with MASLD include:"
          },
          {
            "kind": "bullet",
            "text": "Overweight or obesity."
          },
          {
            "kind": "bullet",
            "text": "Type 2 diabetes."
          },
          {
            "kind": "bullet",
            "text": "Insulin resistance."
          },
          {
            "kind": "bullet",
            "text": "High triglyceride levels."
          },
          {
            "kind": "bullet",
            "text": "Abnormal cholesterol levels."
          },
          {
            "kind": "bullet",
            "text": "Metabolic syndrome."
          },
          {
            "kind": "bullet",
            "text": "Physical inactivity."
          },
          {
            "kind": "bullet",
            "text": "Certain dietary and lifestyle patterns."
          },
          {
            "kind": "bullet",
            "text": "Genetic and family-related factors."
          },
          {
            "kind": "paragraph",
            "text": "Alcohol-associated liver disease and other liver conditions are separate considerations that require appropriate medical assessment."
          }
        ]
      },
      {
        "heading": "Understanding fatty liver from an Ayurvedic perspective",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ayurveda has traditional concepts relating to metabolism, digestion and the body’s tissue systems."
          },
          {
            "kind": "paragraph",
            "text": "An Ayurvedic consultation may consider dietary patterns, digestion, daily routines and individual health characteristics."
          },
          {
            "kind": "paragraph",
            "text": "However, these traditional concepts do not replace liver imaging, blood investigations, fibrosis assessment or specialist evaluation."
          },
          {
            "kind": "paragraph",
            "text": "Fatty liver must be assessed according to its cause and severity. Ayurvedic consultation should complement, not replace, appropriate medical care."
          }
        ]
      },
      {
        "heading": "BBETTER Ayurveda consultation approach",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "At BBETTER Ayurveda, your consultation may include:"
          },
          {
            "kind": "bullet",
            "text": "Reviewing previous ultrasound or liver scan reports."
          },
          {
            "kind": "bullet",
            "text": "Reviewing liver function test results, if available."
          },
          {
            "kind": "bullet",
            "text": "Understanding your medical and family history."
          },
          {
            "kind": "bullet",
            "text": "Discussing diabetes, cholesterol and weight-related concerns."
          },
          {
            "kind": "bullet",
            "text": "Reviewing dietary and physical activity patterns."
          },
          {
            "kind": "bullet",
            "text": "Discussing individualised lifestyle guidance."
          },
          {
            "kind": "bullet",
            "text": "Advising further investigation or specialist consultation where necessary."
          },
          {
            "kind": "paragraph",
            "text": "Fatty liver can occur at different stages. A scan showing fat in the liver does not by itself establish the degree of liver inflammation or scarring."
          },
          {
            "kind": "paragraph",
            "text": "Patients should continue appropriate monitoring and treatment with their medical doctor or liver specialist."
          }
        ]
      },
      {
        "heading": "Lifestyle guidance for liver health",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Depending on individual medical needs, your doctor may discuss:"
          },
          {
            "kind": "bullet",
            "text": "Gradual and sustainable weight management where appropriate."
          },
          {
            "kind": "bullet",
            "text": "Balanced meals and suitable portion sizes."
          },
          {
            "kind": "bullet",
            "text": "Reducing sugar-sweetened beverages."
          },
          {
            "kind": "bullet",
            "text": "Regular physical activity."
          },
          {
            "kind": "bullet",
            "text": "Monitoring blood glucose and lipid levels."
          },
          {
            "kind": "bullet",
            "text": "Following medical advice regarding alcohol."
          },
          {
            "kind": "bullet",
            "text": "Maintaining regular follow-up and liver health assessments."
          },
          {
            "kind": "paragraph",
            "text": "Avoid crash diets, unverified detox programmes and self-prescribed supplements. Some herbal products can cause liver injury or interact with medicines."
          },
          {
            "kind": "paragraph",
            "text": "Do not stop prescribed diabetes, cholesterol or other medicines without medical advice."
          }
        ]
      },
      {
        "heading": "When should you seek medical attention?",
        "blocks": [
          {
            "kind": "paragraph",
            "text": "People with fatty liver should follow their doctor’s recommendations for monitoring and assessment."
          },
          {
            "kind": "paragraph",
            "text": "Seek prompt medical evaluation for yellowing of the eyes or skin, increasing abdominal swelling, unexplained worsening weakness or other new concerning symptoms."
          },
          {
            "kind": "paragraph",
            "text": "Confusion, vomiting blood, black stools or severe illness require urgent medical attention."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is fatty liver?",
        "a": "Fatty liver is a condition involving excess fat accumulation in the liver. One common form is metabolic dysfunction-associated steatotic liver disease (MASLD)."
      },
      {
        "q": "Does fatty liver always cause symptoms?",
        "a": "No. Many people do not experience noticeable symptoms, especially during early stages."
      },
      {
        "q": "Is fatty liver associated with diabetes and cholesterol?",
        "a": "Yes. Fatty liver can be associated with insulin resistance, type 2 diabetes, excess body weight and abnormal blood lipid levels."
      },
      {
        "q": "Can an ultrasound confirm the severity of fatty liver?",
        "a": "An ultrasound may identify fat accumulation, but it does not reliably establish the degree of inflammation or liver scarring. Your doctor may recommend additional tests or assessment."
      },
      {
        "q": "Can I consult BBETTER Ayurveda for fatty liver?",
        "a": "Yes. BBETTER Ayurveda provides individual consultations at Kukatpally and Nallagandla. Recommendations are based on your medical history, available reports and individual assessment."
      }
    ],
    "relatedConditions": [
      "digestive-health",
      "metabolic-health",
      "heart-circulatory-health"
    ],
    "ctaTitle": "Looking for guidance about fatty liver and metabolic health?",
    "ctaParagraphs": [
      "Discuss your reports and health concerns with a BBETTER Ayurveda doctor.",
      "Book a consultation today."
    ]
  }
];

export const DIGESTIVE_HEALTH_DISCLAIMER = [
  "The information on this website is intended for general educational purposes and should not be considered a substitute for professional medical advice, diagnosis or treatment.",
  "Symptoms and treatment requirements differ between individuals. A consultation and appropriate medical assessment are important before beginning any treatment.",
  "Ayurvedic care recommendations are based on individual assessment and should not replace necessary investigations, specialist care or prescribed medicines.",
  "Seek urgent medical attention for emergency symptoms. Always consult a qualified healthcare professional regarding your medical condition."
];

export const getDigestiveHealthPage = (slug: string) => DIGESTIVE_HEALTH_PAGES.find((page) => page.slug === slug);
