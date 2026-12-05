import type { ConcernIcon } from "./treatments";

/**
 * Health concerns shown on the Treatments page and home page.
 * Each concern links to an existing consultation page (`page` = treatment slug).
 * Descriptions are consultation-focused and pending review by the clinic's doctors.
 */

export interface ConcernCategory {
  id: string;
  name: string;
  icon: ConcernIcon;
  /** Treatment page that covers this category. */
  page: string;
  intro: string;
}

export interface HealthConcern {
  slug: string;
  name: string;
  category: string;
  short: string;
  /** Treatment page for "Learn More". Omit where no suitable page exists — a consultation CTA is shown instead. */
  page?: string;
  /** Needs continued conventional medical monitoring. */
  monitoring?: boolean;
}

export const CONCERN_CATEGORIES: ConcernCategory[] = [
  { id: "joint-bone", name: "Joint & Bone Health", icon: "bone", page: "joint-musculoskeletal-health", intro: "Joint, back, neck and bone-related concerns." },
  { id: "digestive", name: "Digestive Health", icon: "leaf", page: "digestive-health", intro: "Gas, acidity, bowel and liver-related concerns." },
  { id: "heart-circulatory", name: "Heart & Circulatory Health", icon: "heart-pulse", page: "heart-circulatory-health", intro: "Supportive care for BP, cholesterol, veins and circulation." },
  { id: "metabolic", name: "Metabolic Health", icon: "gauge", page: "metabolic-health", intro: "Supportive care for diabetes, weight and thyroid concerns." },
  { id: "skin", name: "Skin Health", icon: "sparkles", page: "skin-health", intro: "Long-standing and recurring skin concerns." },
  { id: "neuro-pain", name: "Neurological & Pain Concerns", icon: "brain", page: "neurological-pain-concerns", intro: "Sciatica, migraine, headaches and tingling." },
  { id: "sleep-wellness", name: "Sleep & General Wellness", icon: "moon", page: "lifestyle-wellness", intro: "Sleep, energy and everyday wellbeing." },
  { id: "mens", name: "Men's Health", icon: "shield", page: "mens-health", intro: "Confidential prostate and sexual health consultations." },
  { id: "hair-womens", name: "Hair & Women's Health", icon: "flower", page: "hair-womens-health", intro: "Hair fall, PCOS, hormones, menopause and iron levels." },
];

const J = "joint-musculoskeletal-health";
const D = "digestive-health";
const H = "heart-circulatory-health";
const V = "vascular-health";
const M = "metabolic-health";
const S = "skin-health";
const N = "neurological-pain-concerns";
const W = "lifestyle-wellness";
const MH = "mens-health";
const HW = "hair-womens-health";

export const HEALTH_CONCERNS: HealthConcern[] = [
  // Joint & Bone
  { slug: "knee-pain", name: "Knee Pain", category: "joint-bone", page: "knee-pain", short: "Assessment of knee pain and stiffness, with therapies such as Janu Basti considered where suitable." },
  { slug: "joint-pain", name: "Joint Pain", category: "joint-bone", page: "joint-pain", short: "Consultation for aching or stiff joints, looking at activity, diet and any existing reports." },
  { slug: "lower-back-pain", name: "Lower Back Pain", category: "joint-bone", page: "back-pain", short: "Evaluation of lower back discomfort, posture and routine, with Kati Basti considered if appropriate." },
  { slug: "neck-cervical-pain", name: "Neck / Cervical Pain", category: "joint-bone", page: "neck-pain", short: "Consultation for neck stiffness and cervical discomfort, including work posture and screen habits." },
  { slug: "shoulder-pain", name: "Shoulder Pain", category: "joint-bone", page: J, short: "Assessment of shoulder pain and restricted movement, alongside any scans you already have." },
  { slug: "muscle-stiffness", name: "Muscle Stiffness", category: "joint-bone", page: J, short: "Guidance for muscle tightness and stiffness, with Abhyanga considered where suitable." },
  { slug: "osteoarthritis", name: "Osteoarthritis", category: "joint-bone", page: "osteoarthritis", short: "Supportive consultation for osteoarthritis symptoms, focused on comfort, mobility and routine." },
  { slug: "low-bone-density", name: "Low Bone Density", category: "joint-bone", page: J, short: "Supportive diet and lifestyle guidance alongside your physician's bone-density monitoring.", monitoring: true },

  // Digestive
  { slug: "gas", name: "Gas", category: "digestive", page: D, short: "Consultation for recurring gas, looking closely at meal timing, food choices and digestion." },
  { slug: "acidity", name: "Acidity", category: "digestive", page: "acidity", short: "Assessment of acidity and heartburn patterns, with individual diet and routine guidance." },
  { slug: "constipation", name: "Constipation", category: "digestive", page: "constipation", short: "Evaluation of bowel habits, fluid intake and diet, with suitable recommendations." },
  { slug: "indigestion", name: "Indigestion", category: "digestive", page: D, short: "Consultation for heaviness or discomfort after meals, based on the Ayurvedic view of Agni." },
  { slug: "piles-hemorrhoids", name: "Piles / Hemorrhoids", category: "digestive", page: "piles", short: "Discreet consultation for piles-related symptoms, with diet and bowel-habit guidance." },
  { slug: "fatty-liver", name: "Fatty Liver", category: "digestive", page: "fatty-liver", short: "Supportive diet and lifestyle guidance, with continued liver tests and physician follow-up.", monitoring: true },
  { slug: "bloating", name: "Bloating", category: "digestive", page: D, short: "Assessment of bloating and fullness, including food triggers and eating patterns." },

  // Heart & Circulatory
  { slug: "varicose-veins", name: "Varicose Veins", category: "heart-circulatory", page: "varicose-veins", short: "Consultation for visible veins, leg heaviness and aching, with lifestyle and activity advice." },
  { slug: "high-blood-pressure", name: "High Blood Pressure", category: "heart-circulatory", page: H, short: "Supportive lifestyle guidance alongside regular BP monitoring and your prescribed medicines.", monitoring: true },
  { slug: "high-cholesterol", name: "High Cholesterol", category: "heart-circulatory", page: H, short: "Diet and activity guidance as support, with ongoing lipid tests by your physician.", monitoring: true },
  { slug: "high-uric-acid", name: "High Uric Acid", category: "heart-circulatory", page: H, short: "Diet and routine guidance for raised uric acid, with continued blood-test monitoring.", monitoring: true },
  { slug: "leg-swelling", name: "Leg Swelling", category: "heart-circulatory", page: V, short: "Assessment of leg swelling and heaviness; some causes need medical tests first.", monitoring: true },
  { slug: "circulation-problems", name: "Circulation Problems", category: "heart-circulatory", page: "poor-circulation", short: "Consultation for cold limbs or poor circulation, with referral where further tests are needed.", monitoring: true },

  // Metabolic
  { slug: "type-2-diabetes", name: "Type 2 Diabetes", category: "metabolic", page: "diabetes", short: "Supportive diet and routine guidance alongside your diabetes medicines and sugar monitoring.", monitoring: true },
  { slug: "overweight-obesity", name: "Overweight / Obesity", category: "metabolic", page: "obesity", short: "Individual guidance on diet, activity and routine to support healthy weight management." },
  { slug: "abdominal-fat", name: "Abdominal Fat", category: "metabolic", page: M, short: "Lifestyle-focused consultation for central weight gain and related metabolic risk." },
  { slug: "thyroid-disorders", name: "Thyroid Disorders", category: "metabolic", page: M, short: "Supportive care alongside your thyroid medicines and regular thyroid tests.", monitoring: true },
  { slug: "insulin-resistance", name: "Insulin Resistance", category: "metabolic", page: M, short: "Diet, activity and sleep guidance as support, with continued blood-sugar monitoring.", monitoring: true },
  { slug: "metabolic-syndrome", name: "Metabolic Syndrome", category: "metabolic", page: M, short: "A combined look at weight, sugar, BP and cholesterol, alongside your physician's care.", monitoring: true },

  // Skin
  { slug: "psoriasis", name: "Psoriasis", category: "skin", page: "psoriasis", short: "Consultation for long-standing psoriasis, looking at triggers, diet, stress and season." },
  { slug: "eczema", name: "Eczema", category: "skin", page: "eczema", short: "Assessment of eczema flare-ups and skin care routine, with individual recommendations." },
  { slug: "dry-skin", name: "Dry Skin", category: "skin", page: S, short: "Guidance for persistent dryness, including diet, hydration and oil-based routines." },
  { slug: "itching-allergies", name: "Itching / Allergies", category: "skin", page: S, short: "Consultation for recurring itching and skin allergies, with attention to possible triggers." },
  { slug: "skin-discoloration-spots", name: "Skin Discoloration / Spots", category: "skin", page: S, short: "Assessment of uneven pigmentation and spots; some changes need a dermatologist's review." },

  // Neurological & Pain
  { slug: "sciatica", name: "Sciatica", category: "neuro-pain", page: "sciatica", short: "Assessment of radiating leg pain, with Kati Basti and other therapies considered where suitable." },
  { slug: "migraine", name: "Migraine", category: "neuro-pain", page: "migraine", short: "Consultation to understand migraine triggers, sleep and routine, with therapies such as Nasya if suitable." },
  { slug: "numbness-tingling", name: "Numbness / Tingling", category: "neuro-pain", page: "neuropathy", short: "Initial assessment of numbness or tingling; some causes need neurological tests first.", monitoring: true },
  { slug: "frequent-headaches", name: "Frequent Headaches", category: "neuro-pain", page: N, short: "Consultation for recurring headaches, looking at sleep, screen time, stress and diet." },

  // Sleep & Wellness
  { slug: "insomnia", name: "Insomnia", category: "sleep-wellness", page: W, short: "Guidance on sleep routine and stress, with Shirodhara or Abhyanga considered where suitable." },
  { slug: "low-energy-fatigue", name: "Low Energy / Fatigue", category: "sleep-wellness", page: W, short: "A review of sleep, diet and routine; blood tests may be advised to rule out other causes." },

  // Men's
  { slug: "prostate-problems", name: "Prostate Problems", category: "mens", page: MH, short: "Confidential, supportive consultation alongside urological evaluation and follow-up.", monitoring: true },
  { slug: "sexual-health-concerns", name: "Sexual Health Concerns", category: "mens", page: MH, short: "Private consultation looking at general health, stress, sleep and lifestyle." },

  // Hair & Women's
  { slug: "hair-loss", name: "Hair Loss", category: "hair-womens", page: "hair-scalp-conditions", short: "Assessment of hair fall, including diet, stress, scalp care and any blood reports." },
  { slug: "pcos", name: "PCOS", category: "hair-womens", page: HW, short: "Supportive diet and routine guidance for PCOS, alongside your gynaecologist's care." },
  { slug: "hormonal-imbalance", name: "Hormonal Imbalance", category: "hair-womens", page: HW, short: "Consultation for cycle changes and hormonal symptoms, with reports reviewed carefully.", monitoring: true },
  { slug: "menopause-symptoms", name: "Menopause Symptoms", category: "hair-womens", page: HW, short: "Guidance for hot flushes, sleep and mood changes during the menopause transition." },
  { slug: "iron-deficiency", name: "Iron Deficiency", category: "hair-womens", page: HW, short: "Diet guidance as support, with continued haemoglobin tests and prescribed iron if advised.", monitoring: true },
];

export const concernsForCategory = (id: string) => HEALTH_CONCERNS.filter((c) => c.category === id);
export const concernsForPage = (slug: string) => HEALTH_CONCERNS.filter((c) => c.page === slug);
