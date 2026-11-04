export type ConcernIcon =
  | "bone"
  | "leaf"
  | "sparkles"
  | "activity"
  | "sun"
  | "heart"
  | "heart-pulse"
  | "gauge"
  | "brain"
  | "moon"
  | "shield"
  | "flower";

export interface TreatmentCategory {
  slug: string;
  name: string;
  icon: ConcernIcon;
  intro: string;
  conditions: string[];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  body: string[];
  approach: string[];
  relatedTherapies: string[];
  seekUrgentCare?: string;
  /** Shown for conditions that need ongoing conventional monitoring. */
  monitoringNote?: string;
}

export const TREATMENTS: TreatmentCategory[] = [
  {
    slug: "joint-musculoskeletal-health",
    name: "Joint and Musculoskeletal Health",
    icon: "bone",
    intro: "Consultations for joint, back and muscle-related concerns.",
    conditions: [
      "Knee Pain",
      "Joint Pain",
      "Arthritis-related Symptoms",
      "Back Pain",
      "Neck Pain",
      "Sciatica-related Symptoms",
      "Muscle Stiffness",
    ],
    h1: "Ayurvedic Consultation for Joint & Musculoskeletal Concerns",
    seoTitle: "Ayurvedic Consultation for Knee, Back & Joint Pain | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Consult MD Ayurveda doctors in Kukatpally and Nallagandla for knee, back, neck and joint concerns. Individual assessment and suitable therapy recommendations.",
    body: [
      "Joint and back discomfort can affect how you walk, work and sleep. Our doctors begin by understanding your symptoms, daily routine, previous treatments and any reports or scans you already have.",
      "Based on this assessment, the doctor may suggest Ayurvedic medicines, dietary and activity guidance, and — where suitable — external therapies such as Janu Basti, Kati Basti or Abhyanga.",
    ],
    approach: [
      "History, examination and review of existing reports",
      "Discussion of lifestyle, posture and activity",
      "Individual recommendations, which may include therapies",
      "Follow-up to review progress and adjust the plan",
    ],
    relatedTherapies: ["janu-basti", "kati-basti", "abhyanga", "basti"],
    seekUrgentCare:
      "Seek urgent conventional medical care for severe injury, sudden inability to bear weight, loss of bladder or bowel control, or sudden weakness or numbness.",
  },
  {
    slug: "digestive-health",
    name: "Digestive Health",
    icon: "leaf",
    intro: "Consultations for common digestive concerns.",
    conditions: ["Acidity", "Constipation", "Indigestion", "Digestive Discomfort", "Piles-related Symptoms"],
    h1: "Ayurvedic Consultation for Digestive Health",
    seoTitle: "Ayurvedic Consultation for Acidity & Digestive Concerns | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Discuss acidity, constipation, indigestion and piles-related symptoms with experienced Ayurvedic doctors at BBETTER Ayurveda, Kukatpally & Nallagandla.",
    body: [
      "In Ayurveda, digestion (Agni) is considered central to overall health. During your consultation, the doctor will ask about your meals, timing, sleep, stress and bowel habits.",
      "Recommendations may include dietary adjustments, daily-routine guidance and Ayurvedic medicines. Some patients may be assessed for procedures such as Virechana or Basti.",
    ],
    approach: [
      "Detailed history of symptoms and eating patterns",
      "Assessment of constitution (Prakriti) and current state",
      "Personalised diet and routine guidance",
      "Medicines or therapies where appropriate, with follow-up",
    ],
    relatedTherapies: ["virechana", "basti", "panchakarma"],
    monitoringNote:
      "Fatty liver needs periodic liver tests and follow-up with your physician or gastroenterologist. Please continue any prescribed medicines.",
    seekUrgentCare:
      "Seek urgent medical care for blood in stools or vomit, severe abdominal pain, unexplained weight loss or persistent vomiting.",
  },
  {
    slug: "skin-health",
    name: "Skin Health",
    icon: "sparkles",
    intro: "Consultations for long-standing skin-related concerns.",
    conditions: ["Psoriasis", "Skin-related Concerns", "Other Chronic Skin Conditions"],
    h1: "Ayurvedic Consultation for Skin Health",
    seoTitle: "Ayurvedic Consultation for Psoriasis & Skin Concerns | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Consult Ayurvedic doctors in Hyderabad about psoriasis and chronic skin concerns. Individual assessment at our Kukatpally and Nallagandla clinics.",
    body: [
      "Chronic skin conditions often fluctuate and can be influenced by diet, stress, sleep and season. Our doctors take time to understand your history and any treatments you are using.",
      "Plans are individual and may combine internal medicines, diet and lifestyle guidance and, where suitable, procedures such as Virechana. Skin conditions can take time, and responses vary.",
    ],
    approach: [
      "Review of history, triggers and current treatments",
      "Examination and assessment",
      "Individual plan — medicines, diet, routine and therapies if suitable",
      "Regular follow-up to monitor response",
    ],
    relatedTherapies: ["virechana", "panchakarma", "abhyanga"],
  },
  {
    slug: "vascular-health",
    name: "Vascular Health",
    icon: "activity",
    intro: "Consultations for leg discomfort and vein-related concerns.",
    conditions: ["Varicose Veins", "Leg Discomfort", "Swelling-related Concerns"],
    h1: "Ayurvedic Consultation for Varicose Veins & Leg Discomfort",
    seoTitle: "Ayurvedic Consultation for Varicose Veins | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Discuss varicose veins, leg heaviness and swelling-related concerns with MD Ayurveda doctors at BBETTER Ayurveda, Kukatpally & Nallagandla.",
    body: [
      "Heaviness, aching and visible veins in the legs can be uncomfortable, especially for people who stand for long hours. The doctor will understand your symptoms, work pattern and medical history.",
      "Recommendations may include Ayurvedic medicines, lifestyle and activity advice, and supportive therapies where appropriate.",
    ],
    approach: [
      "History, examination and review of any Doppler or other reports",
      "Lifestyle and activity guidance",
      "Individual recommendations and follow-up",
    ],
    relatedTherapies: ["abhyanga", "panchakarma"],
    seekUrgentCare:
      "Seek urgent medical care for sudden painful swelling of one leg, chest pain or breathlessness, or a bleeding vein.",
  },
  {
    slug: "lifestyle-wellness",
    name: "Lifestyle and General Wellness",
    icon: "sun",
    intro: "Consultations for stress, sleep, weight and overall wellbeing.",
    conditions: ["Stress Management", "Sleep-related Concerns", "Weight Management Support", "General Wellness"],
    h1: "Ayurvedic Consultation for Lifestyle & General Wellness",
    seoTitle: "Ayurvedic Wellness, Stress & Sleep Consultation | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Ayurvedic guidance for stress, sleep, weight management support and general wellness from experienced doctors in Kukatpally and Nallagandla, Hyderabad.",
    body: [
      "Ayurveda places strong emphasis on daily routine (Dinacharya), seasonal routine (Ritucharya), diet and sleep. A wellness consultation looks at these areas together.",
      "The doctor may offer guidance on diet, routine and activity, and may suggest therapies such as Abhyanga or Shirodhara where suitable.",
    ],
    approach: [
      "Understanding your routine, sleep, stress and diet",
      "Constitution-based guidance",
      "Therapies if appropriate, with follow-up",
    ],
    relatedTherapies: ["abhyanga", "shirodhara", "panchakarma"],
    seekUrgentCare:
      "If you are experiencing thoughts of self-harm or a mental-health crisis, please contact emergency services or a mental-health professional immediately.",
  },
  {
    slug: "other-health-concerns",
    name: "Other Health Concerns",
    icon: "heart",
    intro: "Consultations for migraine, uric acid, diabetes support and women's health.",
    conditions: ["Migraine", "Uric Acid Management", "Diabetes Care Support", "Women's Health"],
    h1: "Ayurvedic Consultation for Migraine, Uric Acid, Diabetes Support & Women's Health",
    seoTitle: "Ayurvedic Consultation for Migraine, Uric Acid & Women's Health | BBETTER Ayurveda",
    seoDescription:
      "Consult MD Ayurveda doctors in Hyderabad about migraine, uric acid, diabetes care support and women's health. Individual assessment in Kukatpally & Nallagandla.",
    body: [
      "These concerns often need a combined approach. Our doctors take a full history, review your reports and current medicines, and suggest supportive Ayurvedic measures where appropriate.",
      "For conditions such as diabetes, Ayurvedic care is offered as support alongside — not instead of — your ongoing medical treatment. Please do not change or stop prescribed medicines without your treating doctor's advice.",
    ],
    approach: [
      "Full history, reports and current medicines reviewed",
      "Diet, routine and lifestyle guidance",
      "Supportive medicines or therapies where suitable",
      "Regular follow-up and coordination with your existing care",
    ],
    relatedTherapies: ["nasya", "shirodhara", "panchakarma"],
    seekUrgentCare:
      "Seek urgent medical care for the 'worst headache of your life', headache with weakness or confusion, very high or very low blood sugar, or heavy bleeding.",
  },
  {
    slug: "heart-circulatory-health",
    name: "Heart and Circulatory Health",
    icon: "heart-pulse",
    intro: "Supportive consultations for blood pressure, cholesterol, uric acid and circulation concerns.",
    conditions: ["High Blood Pressure", "High Cholesterol", "High Uric Acid", "Circulation Problems"],
    h1: "Supportive Ayurvedic Consultation for Heart & Circulatory Health",
    seoTitle: "Ayurvedic Support for Blood Pressure & Cholesterol | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Supportive Ayurvedic consultations for blood pressure, cholesterol, uric acid and circulation concerns at BBETTER Ayurveda, Kukatpally & Nallagandla.",
    body: [
      "Blood pressure, cholesterol and uric acid levels are closely linked with diet, activity, sleep and stress. During the consultation, the doctor reviews your recent reports, current medicines and daily routine.",
      "Ayurvedic care for these concerns is offered as support alongside your ongoing medical treatment — not as a replacement. Recommendations may include diet and lifestyle guidance and, where suitable, Ayurvedic medicines.",
    ],
    approach: [
      "Review of recent blood tests, BP readings and current medicines",
      "Diet, activity, sleep and stress assessment",
      "Supportive recommendations where suitable",
      "Follow-up, with continued monitoring by your treating physician",
    ],
    relatedTherapies: ["abhyanga", "panchakarma"],
    monitoringNote:
      "Please continue regular BP, cholesterol and uric acid monitoring with your physician or cardiologist, and do not stop or change prescribed medicines without their advice.",
    seekUrgentCare:
      "Seek emergency care immediately for chest pain, breathlessness, fainting, sudden weakness on one side of the body, or a very high BP reading with headache or blurred vision.",
  },
  {
    slug: "metabolic-health",
    name: "Metabolic Health",
    icon: "gauge",
    intro: "Supportive consultations for diabetes, weight, thyroid and metabolic concerns.",
    conditions: [
      "Type 2 Diabetes",
      "Overweight / Obesity",
      "Abdominal Fat",
      "Thyroid Disorders",
      "Insulin Resistance",
      "Metabolic Syndrome",
    ],
    h1: "Supportive Ayurvedic Consultation for Metabolic Health",
    seoTitle: "Ayurvedic Support for Diabetes, Weight & Thyroid | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Supportive Ayurvedic consultations for type 2 diabetes, weight, thyroid and metabolic concerns with MD Ayurveda doctors in Kukatpally & Nallagandla.",
    body: [
      "Metabolic concerns such as type 2 diabetes, weight gain and thyroid imbalance usually develop over time and are influenced by diet, activity, sleep and stress. The doctor starts with your reports, current medicines and daily routine.",
      "Ayurvedic recommendations — diet, routine, activity and, where suitable, medicines — are offered as support alongside your existing medical care. Results vary from person to person.",
    ],
    approach: [
      "Review of HbA1c, thyroid, lipid and other recent reports",
      "Diet, activity and routine assessment",
      "Supportive, individual recommendations",
      "Regular follow-up alongside your physician's monitoring",
    ],
    relatedTherapies: ["panchakarma", "abhyanga", "virechana"],
    monitoringNote:
      "Keep testing blood sugar and thyroid levels as advised by your physician or endocrinologist. Never stop or reduce diabetes or thyroid medicines without your treating doctor's advice.",
    seekUrgentCare:
      "Seek urgent medical care for very high or very low blood sugar, confusion, fainting, excessive thirst with vomiting, or a rapid heartbeat.",
  },
  {
    slug: "neurological-pain-concerns",
    name: "Neurological and Pain Concerns",
    icon: "brain",
    intro: "Consultations for sciatica, migraine, headaches and numbness or tingling.",
    conditions: ["Sciatica", "Migraine", "Numbness / Tingling", "Frequent Headaches"],
    h1: "Ayurvedic Consultation for Sciatica, Migraine & Nerve-related Discomfort",
    seoTitle: "Ayurvedic Consultation for Sciatica & Migraine | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Consult MD Ayurveda doctors in Hyderabad about sciatica, migraine, frequent headaches and numbness or tingling. Kukatpally & Nallagandla clinics.",
    body: [
      "Radiating leg pain, recurring headaches and tingling can have many causes. Our doctors take a careful history, review any scans or neurologist reports, and look at triggers such as posture, sleep, screen time and stress.",
      "Depending on the assessment, the doctor may suggest Ayurvedic medicines, routine guidance and, where suitable, therapies such as Kati Basti, Nasya or Shirodhara. Some symptoms need neurological evaluation first, and the doctor will advise you if so.",
    ],
    approach: [
      "Detailed history and review of scans or reports",
      "Identification of possible triggers",
      "Individual recommendations, which may include therapies",
      "Follow-up and referral where further evaluation is needed",
    ],
    relatedTherapies: ["kati-basti", "nasya", "shirodhara", "abhyanga"],
    seekUrgentCare:
      "Seek emergency care for a sudden severe headache, headache with fever and stiff neck, sudden weakness, slurred speech, or loss of bladder or bowel control.",
  },
  {
    slug: "mens-health",
    name: "Men's Health",
    icon: "shield",
    intro: "Private consultations for prostate and sexual health concerns.",
    conditions: ["Prostate Problems", "Sexual Health Concerns"],
    h1: "Confidential Ayurvedic Consultation for Men's Health",
    seoTitle: "Ayurvedic Men's Health Consultation | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Confidential Ayurvedic consultations for prostate and sexual health concerns with experienced doctors at BBETTER Ayurveda, Kukatpally & Nallagandla.",
    body: [
      "Many men delay discussing urinary or sexual health concerns. Consultations are private and respectful. The doctor will ask about your symptoms, general health, sleep, stress and any medicines you take.",
      "Recommendations may include diet and routine guidance and, where suitable, Ayurvedic medicines. Some symptoms need urological evaluation, and the doctor will advise this where appropriate.",
    ],
    approach: [
      "Confidential history and review of any PSA or other reports",
      "General health, sleep and stress assessment",
      "Individual, supportive recommendations",
      "Referral to a urologist where needed",
    ],
    relatedTherapies: ["abhyanga", "panchakarma"],
    monitoringNote:
      "Prostate symptoms should be evaluated by a urologist. Please continue any prescribed treatment and follow-up tests.",
    seekUrgentCare:
      "Seek urgent medical care if you cannot pass urine, see blood in your urine, or have severe pain with fever.",
  },
  {
    slug: "hair-womens-health",
    name: "Hair and Women's Health",
    icon: "flower",
    intro: "Consultations for hair loss, PCOS, hormonal balance, menopause and iron deficiency.",
    conditions: ["Hair Loss", "PCOS", "Hormonal Imbalance", "Menopause Symptoms", "Iron Deficiency"],
    h1: "Ayurvedic Consultation for Hair & Women's Health",
    seoTitle: "Ayurvedic Consultation for PCOS, Hair Loss & Menopause | BBETTER Ayurveda Hyderabad",
    seoDescription:
      "Consult MD Ayurveda doctors about hair loss, PCOS, hormonal imbalance, menopause symptoms and iron deficiency at BBETTER Ayurveda, Hyderabad.",
    body: [
      "Hair fall, irregular cycles, hormonal changes and low energy are often connected with diet, sleep, stress and nutrition. The doctor reviews your history, cycle pattern and any blood reports such as haemoglobin, thyroid or hormone levels.",
      "Recommendations may include diet and routine guidance, Ayurvedic medicines and, where suitable, therapies such as Nasya or Shirodhara. Ayurvedic care is offered alongside, not instead of, your gynaecologist's advice.",
    ],
    approach: [
      "History, cycle pattern and review of blood reports",
      "Nutrition, sleep and stress assessment",
      "Individual recommendations, which may include therapies",
      "Follow-up and coordination with your gynaecologist where needed",
    ],
    relatedTherapies: ["nasya", "shirodhara", "abhyanga"],
    monitoringNote:
      "Iron deficiency and hormonal conditions need blood tests and medical follow-up. Please continue prescribed iron, hormone or other medicines unless your treating doctor advises otherwise.",
    seekUrgentCare:
      "Seek urgent medical care for very heavy bleeding, fainting, severe breathlessness or bleeding after menopause.",
  },
];

export const getTreatment = (slug: string) => TREATMENTS.find((t) => t.slug === slug);
