export interface TreatmentCategory {
  slug: string;
  name: string;
  icon: "bone" | "leaf" | "sparkles" | "activity" | "sun" | "heart";
  intro: string;
  conditions: string[];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  body: string[];
  approach: string[];
  relatedTherapies: string[];
  seekUrgentCare?: string;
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
];

export const getTreatment = (slug: string) => TREATMENTS.find((t) => t.slug === slug);
