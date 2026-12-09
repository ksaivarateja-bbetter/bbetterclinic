import { JOINT_HEALTH_PAGES } from "./joint-health";
import { DIGESTIVE_HEALTH_PAGES } from "./digestive-health";
import { HEART_HEALTH_PAGES } from "./heart-health";
import { METABOLIC_HEALTH_PAGES } from "./metabolic-health";
import { SKIN_HEALTH_PAGES } from "./skin-health";
import { NEUROLOGICAL_HEALTH_PAGES } from "./neurological-health";
import { SLEEP_WELLNESS_PAGES } from "./sleep-wellness";
import { MENS_HEALTH_PAGES } from "./mens-health";
import { HAIR_WOMENS_HEALTH_PAGES } from "./hair-womens-health";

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
  ...JOINT_HEALTH_PAGES,
  ...DIGESTIVE_HEALTH_PAGES,
  ...HEART_HEALTH_PAGES,
  ...METABOLIC_HEALTH_PAGES,
  ...SKIN_HEALTH_PAGES,
  ...NEUROLOGICAL_HEALTH_PAGES,
  ...SLEEP_WELLNESS_PAGES,
  ...MENS_HEALTH_PAGES,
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
  ...HAIR_WOMENS_HEALTH_PAGES,
];

export const getTreatment = (slug: string) => TREATMENTS.find((t) => t.slug === slug);
