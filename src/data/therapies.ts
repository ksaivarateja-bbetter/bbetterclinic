import panchakarma from "@/assets/therapy-panchakarma.jpg";
import abhyanga from "@/assets/therapy-abhyanga.jpg";
import januBasti from "@/assets/therapy-janu-basti.jpg";
import katiBasti from "@/assets/therapy-kati-basti.jpg";
import shirodhara from "@/assets/therapy-shirodhara.jpg";
import nasya from "@/assets/therapy-nasya.jpg";
import virechana from "@/assets/therapy-virechana.jpg";
import basti from "@/assets/therapy-basti.jpg";

export interface Therapy {
  slug: string;
  name: string;
  sanskrit?: string;
  image: string;
  imageAlt: string;
  short: string;
  seoTitle: string;
  seoDescription: string;
  overview: string[];
  background: string;
  procedure: string[];
  consideredFor: string[];
  precautions: string[];
  relatedTreatments: string[];
}

const SUPERVISION =
  "Performed only after a doctor's consultation and under the supervision of our qualified practitioners.";
export const THERAPY_SUPERVISION_NOTE = SUPERVISION;

export const THERAPIES: Therapy[] = [
  {
    slug: "panchakarma",
    name: "Panchakarma",
    sanskrit: "Five actions",
    image: panchakarma,
    imageAlt: "Traditional wooden Panchakarma therapy table with brass oil vessels in a calm treatment room",
    short:
      "A structured Ayurvedic programme of preparatory and cleansing procedures, planned individually by the doctor.",
    seoTitle: "Panchakarma in Hyderabad | BBETTER Ayurveda Kukatpally & Nallagandla",
    seoDescription:
      "Learn about Panchakarma at BBETTER Ayurveda, Hyderabad. Doctor-planned programmes after individual assessment at our Kukatpally and Nallagandla clinics.",
    overview: [
      "Panchakarma is one of the best-known approaches in classical Ayurveda. The name refers to five principal procedures described in traditional texts, used selectively according to the individual.",
      "At BBETTER Ayurveda, Panchakarma is never a fixed package. After a detailed consultation, the doctor decides whether any Panchakarma procedure is appropriate, which ones, and for how long.",
    ],
    background:
      "Classical Ayurvedic literature describes Panchakarma as a set of purification procedures preceded by preparatory steps (Purvakarma) such as oleation and sudation, and followed by a period of dietary and lifestyle guidance (Paschatkarma).",
    procedure: [
      "Detailed consultation and health assessment with an MD Ayurveda doctor",
      "Preparatory therapies such as internal or external oleation and fomentation, if advised",
      "One or more main procedures selected by the doctor",
      "Post-therapy dietary and lifestyle guidance, with follow-up consultation",
    ],
    consideredFor: [
      "Patients for whom the doctor considers a structured cleansing programme appropriate",
      "Selected musculoskeletal, digestive, skin and lifestyle-related concerns, after assessment",
    ],
    precautions: [
      "Not suitable for everyone — pregnancy, certain heart, kidney or other medical conditions, recent surgery, and some acute illnesses may be contraindications",
      "Please share your complete medical history and current medicines with the doctor",
      "Do not stop any prescribed medicine without advice from the prescribing doctor",
    ],
    relatedTreatments: ["joint-musculoskeletal-health", "digestive-health", "skin-health"],
  },
  {
    slug: "abhyanga",
    name: "Abhyanga",
    sanskrit: "Therapeutic oil application",
    image: abhyanga,
    imageAlt: "Brass bowls of warm herbal oil being gently heated beside folded white towels for Abhyanga",
    short:
      "A traditional full-body application of warm medicated oil with rhythmic strokes, chosen to suit the individual.",
    seoTitle: "Abhyanga Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Traditional Abhyanga (warm herbal oil therapy) at BBETTER Ayurveda, Kukatpally and Nallagandla, Hyderabad — recommended after consultation with our doctors.",
    overview: [
      "Abhyanga is the Ayurvedic practice of applying warm, medicated oil to the body using specific, rhythmic strokes. It is often used on its own or as a preparatory step before other therapies.",
      "The type of oil, pressure and duration are selected by the doctor based on your consultation.",
    ],
    background:
      "Abhyanga is described in Ayurvedic texts as part of a recommended daily routine (Dinacharya) and as a preparatory therapy (Snehana) in clinical practice.",
    procedure: [
      "Brief consultation to confirm suitability and select the oil",
      "Warm oil applied to the body by a trained therapist",
      "Optional mild steam (Swedana) if advised by the doctor",
      "Rest period followed by guidance on bathing and diet",
    ],
    consideredFor: [
      "General wellness and relaxation, as advised",
      "Muscle stiffness and body aches, after assessment",
      "Preparation for other Ayurvedic procedures",
    ],
    precautions: [
      "May not be advised during fever, indigestion, acute inflammation or certain skin conditions",
      "Inform the team of any allergies or skin sensitivities",
    ],
    relatedTreatments: ["joint-musculoskeletal-health", "lifestyle-wellness"],
  },
  {
    slug: "janu-basti",
    name: "Janu Basti",
    sanskrit: "Knee oil pooling",
    image: januBasti,
    imageAlt: "Janu Basti: a ring of black gram dough holding warm herbal oil around the knee",
    short:
      "Warm medicated oil is retained over the knee within a ring of herbal dough — a traditional localised therapy.",
    seoTitle: "Janu Basti Knee Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Janu Basti, a traditional Ayurvedic knee therapy, at BBETTER Ayurveda in Kukatpally and Nallagandla. Recommended only after individual assessment.",
    overview: [
      "Janu Basti is a localised Ayurvedic therapy for the knee area. A ring made from black gram (urad) dough is placed around the knee and filled with warm medicated oil, which is kept at a steady temperature for a set time.",
      "Whether Janu Basti is suitable — and how many sessions are advised — depends on the doctor's assessment of your knee concern and overall health.",
    ],
    background:
      "Janu Basti is one of several 'Bahya Basti' (external retention) therapies used in Ayurvedic clinical practice, alongside Kati Basti and Greeva Basti.",
    procedure: [
      "Consultation and examination of the knee",
      "A dough ring is shaped and sealed around the knee",
      "Warm medicated oil is poured in and kept warm for the advised duration",
      "Oil is removed, followed by gentle massage or fomentation if advised",
    ],
    consideredFor: [
      "Knee pain and stiffness, after clinical assessment",
      "Arthritis-related knee symptoms, as part of an individual plan",
    ],
    precautions: [
      "Not advised over open wounds, active infections or acute swelling without assessment",
      "Recent injuries or surgery need to be discussed with the doctor first",
      "Results vary between individuals",
    ],
    relatedTreatments: ["joint-musculoskeletal-health"],
  },
  {
    slug: "kati-basti",
    name: "Kati Basti",
    sanskrit: "Lower back oil pooling",
    image: katiBasti,
    imageAlt: "A ring of black gram dough and a brass vessel of warm oil prepared for Kati Basti",
    short:
      "A localised therapy where warm medicated oil is retained over the lower back within a dough ring.",
    seoTitle: "Kati Basti for Lower Back in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Understand Kati Basti, a traditional Ayurvedic lower-back therapy, at BBETTER Ayurveda Kukatpally & Nallagandla. Advised after a doctor's consultation.",
    overview: [
      "Kati Basti focuses on the lower back (Kati). As with Janu Basti, a ring of herbal dough holds warm medicated oil over the area for a defined time.",
      "The doctor decides whether Kati Basti fits your situation after understanding your back concern, history and any investigations you may have.",
    ],
    background:
      "Kati Basti belongs to the group of external Basti therapies practised in traditional Ayurveda for localised application of warm oil.",
    procedure: [
      "Consultation and assessment of the back concern",
      "Patient lies face-down; a dough ring is placed over the lower back",
      "Warm medicated oil is retained and kept at a comfortable temperature",
      "Followed by gentle massage or fomentation if advised",
    ],
    consideredFor: [
      "Lower back pain and stiffness, after assessment",
      "Sciatica-related symptoms, as part of an individual plan",
    ],
    precautions: [
      "Red-flag symptoms such as loss of bladder/bowel control, sudden weakness or numbness need urgent conventional medical care",
      "Not advised over broken skin or during certain acute conditions",
      "Pregnancy and recent spinal surgery must be discussed with the doctor",
    ],
    relatedTreatments: ["joint-musculoskeletal-health"],
  },
  {
    slug: "shirodhara",
    name: "Shirodhara",
    sanskrit: "Stream on the forehead",
    image: shirodhara,
    imageAlt: "Shirodhara therapy: a steady stream of warm oil flowing from a brass vessel onto the forehead",
    short:
      "A continuous, gentle stream of warm oil or herbal liquid poured over the forehead in a calm setting.",
    seoTitle: "Shirodhara Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Shirodhara at BBETTER Ayurveda, Hyderabad: a traditional calming therapy offered after consultation at our Kukatpally and Nallagandla clinics.",
    overview: [
      "In Shirodhara, a thin, steady stream of warm medicated oil — or another herbal liquid chosen by the doctor — flows over the forehead from a suspended vessel.",
      "It is commonly associated with relaxation in Ayurvedic practice. The doctor determines the liquid, duration and number of sessions.",
    ],
    background:
      "Shirodhara is one of the 'Murdha Taila' (head-oil) therapies described in Ayurveda and is widely practised in traditional Kerala Ayurveda.",
    procedure: [
      "Consultation to confirm suitability",
      "Patient lies comfortably; eyes are protected",
      "Warm liquid is poured in a steady stream over the forehead",
      "Rest afterwards, with advice on bathing and activity",
    ],
    consideredFor: [
      "Stress-related concerns, as advised",
      "Sleep-related concerns, after assessment",
      "General wellness",
    ],
    precautions: [
      "May not be suitable with fever, cold or congestion, recent head injury, or certain scalp conditions",
      "Shirodhara does not replace care for anxiety, depression or other mental-health conditions — please continue any treatment you are receiving",
    ],
    relatedTreatments: ["lifestyle-wellness", "other-health-concerns"],
  },
  {
    slug: "nasya",
    name: "Nasya",
    sanskrit: "Nasal administration",
    image: nasya,
    imageAlt: "Amber dropper bottles of herbal oil with tulsi leaves, used in Nasya therapy",
    short:
      "Administration of prescribed medicated oils or preparations through the nose, usually after facial preparation.",
    seoTitle: "Nasya Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Nasya, a traditional Ayurvedic nasal therapy, at BBETTER Ayurveda Kukatpally and Nallagandla. Given only after doctor assessment.",
    overview: [
      "Nasya involves instilling specific medicated oils or preparations into the nostrils in measured doses, typically preceded by gentle facial massage and steam.",
      "It is one of the five classical Panchakarma procedures. The doctor selects the preparation and dose for each person.",
    ],
    background:
      "Ayurvedic texts describe the nose as a pathway to the head region, and Nasya as a key therapy for concerns above the shoulders.",
    procedure: [
      "Consultation to confirm suitability and choose the preparation",
      "Gentle facial and neck massage with mild steam",
      "Measured drops instilled into each nostril",
      "Short rest with guidance on what to avoid afterwards",
    ],
    consideredFor: [
      "Selected head, neck and sinus-related concerns, after assessment",
      "Migraine-related concerns, as part of an individual plan",
    ],
    precautions: [
      "Not given immediately after meals, bathing or during acute infection or fever",
      "Not advised in pregnancy without specific medical advice",
      "Self-administration at home should only follow your doctor's instructions",
    ],
    relatedTreatments: ["other-health-concerns", "lifestyle-wellness"],
  },
  {
    slug: "virechana",
    name: "Virechana",
    sanskrit: "Therapeutic purgation",
    image: virechana,
    imageAlt: "Ayurvedic herbs, triphala powder and a copper cup of herbal decoction associated with Virechana",
    short:
      "A classical Panchakarma procedure using prescribed herbal preparations, planned and monitored by the doctor.",
    seoTitle: "Virechana (Panchakarma) in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Understand Virechana, a classical Panchakarma procedure, at BBETTER Ayurveda Hyderabad. Planned and supervised by our MD Ayurveda doctors.",
    overview: [
      "Virechana is a controlled therapeutic purgation using herbal preparations prescribed by the doctor. It is one of the main Panchakarma procedures.",
      "Because it affects digestion and fluid balance, Virechana requires careful selection of patients, preparation over several days and close monitoring.",
    ],
    background:
      "In classical Ayurveda, Virechana is traditionally associated with Pitta dosha and is always preceded by preparatory oleation and fomentation.",
    procedure: [
      "Detailed consultation and assessment",
      "Preparatory days of internal oleation and external therapies as advised",
      "Administration of the prescribed preparation on the therapy day, with monitoring",
      "A graded diet plan (Samsarjana Krama) afterwards",
    ],
    consideredFor: [
      "Selected digestive and skin-related concerns, after assessment",
      "Only when the doctor considers the patient fit for the procedure",
    ],
    precautions: [
      "Not suitable for children, the elderly or weak, during pregnancy, or with certain bowel, heart or kidney conditions — assessed individually",
      "Must only be done under medical supervision — never as self-treatment",
      "Hydration and diet instructions must be followed closely",
    ],
    relatedTreatments: ["digestive-health", "skin-health"],
  },
  {
    slug: "basti",
    name: "Basti",
    sanskrit: "Medicated enema therapy",
    image: basti,
    imageAlt: "Traditional brass vessels holding herbal decoction and medicated oil used in Basti therapy",
    short:
      "A classical Panchakarma therapy in which prescribed herbal decoctions or oils are administered rectally.",
    seoTitle: "Basti Therapy (Panchakarma) in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Basti, a classical Panchakarma therapy, at BBETTER Ayurveda Kukatpally & Nallagandla. Advised only after individual doctor assessment.",
    overview: [
      "Basti involves the administration of herbal decoctions (Niruha) or medicated oils (Anuvasana) through the rectum, in a planned sequence decided by the doctor.",
      "It is regarded in Ayurveda as an important therapy, particularly in relation to Vata dosha. Suitability is decided only after consultation.",
    ],
    background:
      "Classical texts describe many Basti formulations and schedules (for example Karma, Kala and Yoga Basti), chosen according to the patient's condition and strength.",
    procedure: [
      "Consultation and assessment",
      "Preparatory oil massage and fomentation",
      "Administration of the prescribed Basti in a clinical setting",
      "Rest and diet advice; the course may span several days",
    ],
    consideredFor: [
      "Selected musculoskeletal and digestive concerns, after assessment",
      "As part of a broader Panchakarma plan, where advised",
    ],
    precautions: [
      "Not suitable with certain rectal, bowel or abdominal conditions, during pregnancy, or with some systemic illnesses",
      "Performed only by trained staff under doctor supervision",
    ],
    relatedTreatments: ["joint-musculoskeletal-health", "digestive-health"],
  },
];

export const getTherapy = (slug: string) => THERAPIES.find((t) => t.slug === slug);
