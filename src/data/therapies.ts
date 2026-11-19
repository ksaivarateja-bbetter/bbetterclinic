import panchakarma from "@/assets/therapy-panchakarma.jpg";
import abhyanga from "@/assets/therapy-abhyanga.jpg";
import januBasti from "@/assets/therapy-janu-basti.jpg";
import katiBasti from "@/assets/therapy-kati-basti.jpg";
import shirodhara from "@/assets/therapy-shirodhara.jpg";
import nasya from "@/assets/therapy-nasya.jpg";
import virechana from "@/assets/therapy-virechana.jpg";
import basti from "@/assets/therapy-basti.jpg";

export interface TherapyStep {
  title: string;
  text: string;
}

export interface TherapyFaq {
  q: string;
  a: string;
}

export interface Therapy {
  slug: string;
  name: string;
  sanskrit?: string;
  image: string;
  imageAlt: string;
  /** Homepage / card description (clinic-supplied). */
  short: string;
  seoTitle: string;
  seoDescription: string;
  /** H2 for the introduction, e.g. "What Is Panchakarma?" */
  introHeading: string;
  intro: string[];
  procedureIntro?: string;
  procedure: TherapyStep[];
  /** Optional extra section (e.g. Types of Basti). */
  extra?: { heading: string; intro: string; items: TherapyStep[]; note?: string };
  purpose: string[];
  benefits?: { heading: string; intro?: string; items?: string[]; paragraphs?: string[]; note?: string };
  suitabilityHeading: string;
  suitability: string[];
  precautionsHeading: string;
  precautions: string[];
  faqs: TherapyFaq[];
  relatedTherapies: string[];
  relatedTreatments: string[];
}

const SUPERVISION =
  "Performed only after a doctor's consultation and under the supervision of our qualified practitioners.";
export const THERAPY_SUPERVISION_NOTE = SUPERVISION;

export const THERAPY_SECTION_INTRO =
  "At BBETTER Ayurveda, we offer a range of traditional Ayurvedic therapies at our Kukatpally and Nallagandla clinics in Hyderabad. Each therapy is selected based on an individual's health requirements, medical history and consultation with our Ayurvedic doctors.";

export const WHY_CHOOSE_INTRO =
  "At BBETTER Ayurveda, we believe that appropriate care begins with understanding each individual's health requirements.";
export const WHY_CHOOSE_POINTS = [
  "Experienced Ayurvedic doctors.",
  "Individual consultations and health assessments.",
  "Traditional Ayurvedic therapies.",
  "Treatment recommendations based on suitability.",
  "Guidance regarding diet, lifestyle and follow-up.",
  "Consultations in Telugu, English and Hindi.",
];
export const BRANCH_AVAILABILITY_NOTE =
  "Both branches offer all eight therapies listed on this website, subject to individual assessment and clinical suitability.";

export const THERAPY_DISCLAIMER =
  "The therapies described on this website are traditional Ayurvedic procedures. Their suitability, expected effects and risks vary between individuals. Information provided here is for general educational purposes and does not replace a medical consultation, diagnosis or treatment. All procedures should be recommended and supervised by qualified practitioners. Ayurvedic care does not replace emergency or necessary conventional medical care. Do not stop prescribed medication without consulting your treating doctor.";

export const THERAPIES: Therapy[] = [
  {
    slug: "panchakarma",
    name: "Panchakarma",
    sanskrit: "Five actions",
    image: panchakarma,
    imageAlt: "Traditional wooden Panchakarma therapy table with brass oil vessels in a calm treatment room",
    short:
      "A traditional Ayurvedic programme involving preparatory care and specialised procedures, planned according to individual health needs.",
    seoTitle: "Panchakarma Treatment in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Explore traditional Panchakarma therapies at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad. Consult our Ayurvedic doctors for personalised treatment guidance.",
    introHeading: "What Is Panchakarma?",
    intro: [
      "Panchakarma is a traditional Ayurvedic system of specialised therapeutic procedures intended to address imbalances described in Ayurveda. The term Panchakarma refers to five principal procedures, traditionally including Vamana, Virechana, Basti, Nasya and Raktamokshana.",
      "It is not a single massage or a standard treatment package. Panchakarma involves individual assessment, preparation, selected procedures and appropriate post-procedure care.",
      "At BBETTER Ayurveda, our doctors assess each person's health requirements before recommending any Panchakarma procedure.",
    ],
    procedureIntro: "A Panchakarma programme may involve three broad stages:",
    procedure: [
      { title: "Preparatory procedures (Purvakarma)", text: "Depending on the individual's condition, the doctor may recommend preparatory measures such as prescribed oil-based therapies, external oil application or other traditional procedures." },
      { title: "Main therapeutic procedures (Pradhana Karma)", text: "The doctor selects the appropriate procedure based on the individual's assessment. Different procedures have different methods and indications." },
      { title: "Post-procedure care (Paschat Karma)", text: "After the selected procedure, the doctor provides guidance regarding food, daily routine, rest and follow-up care." },
    ],
    purpose: [
      "Panchakarma is traditionally used in Ayurveda as part of selected therapeutic approaches for managing certain health conditions and addressing dosha imbalances.",
      "The procedures are not interchangeable, and not every patient requires every procedure.",
    ],
    suitabilityHeading: "Who May Be Considered for Panchakarma?",
    suitability: [
      "Panchakarma may be considered for individuals when an Ayurvedic doctor determines that a particular procedure is appropriate following an assessment.",
      "Age, general health, medical history, current medication, pregnancy status and other clinical factors must be considered.",
    ],
    precautionsHeading: "Important Precautions",
    precautions: [
      "Panchakarma procedures should not be undertaken independently or as an unsupervised detox programme. Some procedures may be unsuitable for people with particular health conditions or during certain stages of life.",
    ],
    faqs: [
      { q: "Is Panchakarma a single treatment?", a: "No. Panchakarma is a system of different traditional Ayurvedic procedures. The doctor selects the appropriate approach." },
      { q: "How many days does Panchakarma take?", a: "The duration varies depending on the selected procedure and individual assessment. Your doctor will explain the recommended schedule." },
      { q: "Is Panchakarma suitable for everyone?", a: "No. Suitability depends on age, health status, medical history and clinical assessment." },
      { q: "Do I need a consultation before Panchakarma?", a: "Yes. A consultation is important to determine whether Panchakarma is appropriate and which procedure may be considered." },
      { q: "Where can I consult for Panchakarma in Hyderabad?", a: "You can consult BBETTER Ayurveda at our Kukatpally and Nallagandla branches." },
    ],
    relatedTherapies: ["virechana", "basti", "nasya", "abhyanga"],
    relatedTreatments: ["joint-musculoskeletal-health", "digestive-health", "skin-health"],
  },
  {
    slug: "abhyanga",
    name: "Abhyanga",
    sanskrit: "Therapeutic oil application",
    image: abhyanga,
    imageAlt: "Brass bowls of warm herbal oil being gently heated beside folded white towels for Abhyanga",
    short:
      "A traditional full-body Ayurvedic massage using warm medicated oils and rhythmic techniques selected according to individual requirements.",
    seoTitle: "Abhyanga Ayurvedic Oil Massage in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Abhyanga, a traditional Ayurvedic full-body oil massage, at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad.",
    introHeading: "What Is Abhyanga?",
    intro: [
      "Abhyanga is a traditional Ayurvedic oil massage performed using suitable oils and specific massage techniques.",
      "In this procedure, warm medicated oil is applied to the body using systematic and rhythmic movements. The type of oil, massage technique and duration may vary according to the individual's health requirements and the doctor's recommendation.",
      "Abhyanga is an established part of traditional Ayurvedic external therapies and may also be included as a preparatory procedure in selected Panchakarma programmes.",
    ],
    procedure: [
      { title: "Initial assessment", text: "The practitioner considers the individual's health condition and the oil recommended by the doctor." },
      { title: "Oil application", text: "Suitable medicated oil is gently applied to the body." },
      { title: "Therapeutic massage", text: "The practitioner performs rhythmic massage movements according to the traditional technique and the individual's comfort." },
      { title: "Post-therapy care", text: "After the session, the practitioner provides guidance regarding bathing, rest and other recommended care." },
    ],
    purpose: [
      "Abhyanga is traditionally used to support relaxation, nourishment of the skin and overall physical comfort.",
      "It is also traditionally associated with supporting a balanced daily wellness routine.",
    ],
    benefits: {
      heading: "Potential Wellness Benefits",
      intro: "Depending on the individual and the procedure, Abhyanga may:",
      items: [
        "Promote relaxation and physical comfort.",
        "Help ease the feeling of muscular tightness.",
        "Support skin conditioning through oil application.",
        "Provide a calming massage experience.",
        "Form part of selected Ayurvedic treatment programmes.",
      ],
      note: "These effects vary between individuals and should not be interpreted as guaranteed medical outcomes.",
    },
    suitabilityHeading: "Who May Be Suitable?",
    suitability: [
      "Abhyanga may be considered for individuals seeking a traditional Ayurvedic massage or when recommended as part of a personalised treatment plan.",
    ],
    precautionsHeading: "Precautions",
    precautions: [
      "Abhyanga may not be appropriate in every situation. Fever, acute illness, certain skin conditions, injuries or other medical concerns may require postponement or modification.",
      "The doctor or practitioner should assess suitability before the session.",
    ],
    faqs: [
      { q: "What oil is used for Abhyanga?", a: "The oil is selected according to the individual's requirements and the doctor's recommendation." },
      { q: "Is Abhyanga a full-body massage?", a: "Traditional Sarvanga Abhyanga involves oil application and massage over the body. The exact areas covered depend on the prescribed procedure." },
      { q: "How long does an Abhyanga session take?", a: "The duration depends on the treatment plan and the individual's requirements. Confirm the session duration with the clinic." },
      { q: "Can Abhyanga be performed regularly?", a: "The frequency should be decided according to individual suitability and professional guidance." },
      { q: "Where is Abhyanga available in Hyderabad?", a: "BBETTER Ayurveda offers Abhyanga at both Kukatpally and Nallagandla branches." },
    ],
    relatedTherapies: ["panchakarma", "shirodhara", "kati-basti"],
    relatedTreatments: ["joint-musculoskeletal-health", "lifestyle-wellness"],
  },
  {
    slug: "janu-basti",
    name: "Janu Basti",
    sanskrit: "Knee oil pooling",
    image: januBasti,
    imageAlt: "Janu Basti: a ring of black gram dough holding warm herbal oil around the knee",
    short:
      "A specialised Ayurvedic therapy in which warm medicated oil is retained over the knee using a carefully prepared herbal dough ring.",
    seoTitle: "Janu Basti Therapy for Knee Care in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Discover Janu Basti, a traditional Ayurvedic knee therapy using warm medicated oil, at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad.",
    introHeading: "What Is Janu Basti?",
    intro: [
      "Janu Basti is a localised Ayurvedic external therapy traditionally performed around the knee joint.",
      "The word Janu refers to the knee, while Basti in this context describes the retention of a substance within a defined area.",
      "During this procedure, a ring made from specially prepared herbal dough is placed around the knee. Warm medicated oil is then poured into the enclosed area and retained for a prescribed period.",
      "At BBETTER Ayurveda, the suitability of Janu Basti is determined after assessing the individual's knee-related concerns.",
    ],
    procedure: [
      { title: "Initial assessment", text: "The doctor assesses the knee-related concern and determines whether the procedure is appropriate." },
      { title: "Preparation", text: "The individual is positioned comfortably, and the treatment area is prepared." },
      { title: "Herbal dough ring", text: "A ring made from herbal dough is carefully placed around the knee to create an enclosed area." },
      { title: "Warm oil retention", text: "Suitable warm medicated oil is gently poured into the ring and maintained at a comfortable temperature." },
      { title: "Completion", text: "The oil and dough ring are removed, and the area is cleaned." },
    ],
    purpose: [
      "Janu Basti is traditionally used as a localised external therapy for the knee region.",
      "In Ayurvedic practice, it may be considered as part of an individual treatment plan for certain knee-related concerns.",
    ],
    benefits: {
      heading: "Potential Wellness Benefits",
      intro: "When appropriately selected, Janu Basti may:",
      items: [
        "Provide a soothing experience around the knee.",
        "Support local relaxation and comfort.",
        "Help ease the feeling of stiffness in the treated area.",
        "Form part of a broader Ayurvedic approach to knee care.",
      ],
      note: "It should not be presented as a cure for arthritis, cartilage damage or other structural knee conditions.",
    },
    suitabilityHeading: "Who May Be Considered for Janu Basti?",
    suitability: [
      "An Ayurvedic doctor may consider this procedure for individuals with selected knee-related concerns after assessing their symptoms, medical history and examination findings.",
    ],
    precautionsHeading: "Precautions",
    precautions: [
      "The procedure may require modification or avoidance in cases involving acute injury, significant swelling, skin infection, open wounds or other conditions affecting the knee.",
      "A medical assessment is important, especially when knee pain is sudden, severe or associated with an inability to bear weight.",
    ],
    faqs: [
      { q: "What is the purpose of Janu Basti?", a: "It is a traditional Ayurvedic localised therapy involving warm medicated oil retained around the knee." },
      { q: "Is Janu Basti a knee massage?", a: "No. It is different from a regular massage. The oil is retained in a dough ring placed around the knee." },
      { q: "Which oil is used?", a: "The oil is selected according to the individual's condition and the doctor's recommendation." },
      { q: "How many sessions are required?", a: "The number of sessions depends on the assessment and prescribed treatment plan." },
      { q: "Is Janu Basti available at both BBETTER branches?", a: "Yes. It is available at our Kukatpally and Nallagandla clinics in Hyderabad, subject to clinical suitability." },
    ],
    relatedTherapies: ["kati-basti", "abhyanga", "panchakarma"],
    relatedTreatments: ["joint-musculoskeletal-health"],
  },
  {
    slug: "kati-basti",
    name: "Kati Basti",
    sanskrit: "Lower back oil pooling",
    image: katiBasti,
    imageAlt: "A ring of black gram dough and a brass vessel of warm oil prepared for Kati Basti",
    short: "A localised Ayurvedic therapy involving the retention of warm medicated oil over the lower back.",
    seoTitle: "Kati Basti Ayurvedic Lower Back Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Kati Basti, a traditional Ayurvedic therapy for the lower back using warm medicated oil, at BBETTER Ayurveda in Hyderabad.",
    introHeading: "What Is Kati Basti?",
    intro: [
      "Kati Basti is a traditional Ayurvedic external therapy focused on the lower-back region.",
      "In this procedure, warm medicated oil is retained over the lower back using a specially prepared ring made from herbal dough.",
      "The procedure is designed to provide localised oil application while the individual rests comfortably.",
      "At BBETTER Ayurveda, Kati Basti is recommended only after an individual consultation and assessment.",
    ],
    procedure: [
      { title: "Consultation and assessment", text: "The doctor evaluates the individual's lower-back concern and determines whether Kati Basti is appropriate." },
      { title: "Positioning", text: "The individual is asked to lie comfortably in a suitable position." },
      { title: "Preparation of the treatment area", text: "A ring made from herbal dough is placed over the selected lower-back region." },
      { title: "Warm medicated oil application", text: "Suitable warm medicated oil is poured into the enclosed area and maintained at a comfortable temperature for the prescribed period." },
      { title: "Completion and aftercare", text: "The oil and dough ring are removed, and the treatment area is cleaned." },
    ],
    purpose: [
      "Kati Basti is traditionally used as a localised external therapy for the lower-back region.",
      "It may be considered as one component of an Ayurvedic treatment plan for selected lower-back and musculoskeletal concerns.",
    ],
    benefits: {
      heading: "Potential Wellness Benefits",
      intro: "Depending on individual suitability, Kati Basti may:",
      items: [
        "Provide a soothing experience over the lower-back region.",
        "Support local relaxation.",
        "Help ease the feeling of muscular tightness.",
        "Form part of a personalised Ayurvedic care plan.",
      ],
      note: "It does not replace medical evaluation for spinal conditions or nerve-related symptoms.",
    },
    suitabilityHeading: "Who May Be Considered for Kati Basti?",
    suitability: [
      "The doctor may consider Kati Basti for individuals with selected lower-back concerns after reviewing their symptoms, health history and examination findings.",
    ],
    precautionsHeading: "Precautions",
    precautions: [
      "Kati Basti may not be appropriate in cases involving recent injury, acute inflammation, skin infection, open wounds or certain spinal conditions.",
      "Sudden severe back pain, leg weakness, loss of bladder or bowel control, or numbness around the groin requires urgent medical assessment rather than a routine therapy appointment.",
    ],
    faqs: [
      { q: "What is Kati Basti used for?", a: "It is a traditional localised Ayurvedic therapy performed over the lower-back region." },
      { q: "Does Kati Basti involve massage?", a: "The main procedure involves retaining warm medicated oil over the lower back rather than performing a conventional massage." },
      { q: "Which oil is used?", a: "The doctor selects suitable medicated oil according to the individual's requirements." },
      { q: "How long does Kati Basti take?", a: "The duration is determined by the prescribed procedure and the individual's comfort." },
      { q: "Can I take Kati Basti for long-standing back pain?", a: "You should first undergo an assessment. The doctor will determine whether this therapy is suitable or whether further medical evaluation is needed." },
    ],
    relatedTherapies: ["janu-basti", "abhyanga", "basti"],
    relatedTreatments: ["joint-musculoskeletal-health"],
  },
  {
    slug: "shirodhara",
    name: "Shirodhara",
    sanskrit: "Stream on the forehead",
    image: shirodhara,
    imageAlt: "Shirodhara therapy: a steady stream of warm oil flowing from a brass vessel onto the forehead",
    short:
      "A traditional relaxation therapy in which a gentle, continuous stream of warm oil or another prescribed liquid is poured over the forehead.",
    seoTitle: "Shirodhara Ayurvedic Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Experience traditional Shirodhara therapy at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad. Learn about the procedure and its traditional wellness applications.",
    introHeading: "What Is Shirodhara?",
    intro: [
      "Shirodhara is a traditional Ayurvedic therapy in which a continuous, gentle stream of warm oil or another prescribed liquid is poured over the forehead.",
      "The term Shiro refers to the head, while Dhara refers to a continuous flow.",
      "The procedure is traditionally performed in a quiet and comfortable setting, with the individual resting in a relaxed position.",
      "The liquid used may include medicated oil or other traditional preparations selected according to the doctor's recommendation.",
    ],
    procedure: [
      { title: "Consultation", text: "The doctor evaluates the individual's health requirements and determines whether Shirodhara is suitable." },
      { title: "Preparation", text: "The individual is positioned comfortably on the therapy table." },
      { title: "Selection of liquid", text: "The practitioner prepares the prescribed oil or other suitable liquid." },
      { title: "Continuous stream", text: "The liquid is gently poured in a controlled, continuous stream over the forehead for the prescribed duration." },
      { title: "Completion", text: "The procedure is completed, and the practitioner provides suitable post-therapy guidance." },
    ],
    purpose: [
      "Shirodhara is traditionally associated with relaxation and calming Ayurvedic wellness practices.",
      "It may be included in selected treatment plans where the doctor considers the procedure appropriate.",
    ],
    benefits: {
      heading: "Potential Wellness Benefits",
      intro: "Shirodhara may offer:",
      items: [
        "A calming and relaxing therapy experience.",
        "An opportunity for rest and relaxation.",
        "Support for general wellbeing.",
        "A traditional wellness experience within an individual Ayurvedic care plan.",
      ],
      note: "It should not be advertised as a guaranteed treatment for insomnia, anxiety, depression, migraine or neurological conditions.",
    },
    suitabilityHeading: "Who May Be Considered for Shirodhara?",
    suitability: [
      "The doctor may consider Shirodhara for individuals seeking a traditional relaxation-oriented Ayurvedic procedure, provided it is appropriate for their health status.",
    ],
    precautionsHeading: "Precautions",
    precautions: [
      "People with certain scalp or skin conditions, acute illness, recent head injuries or other medical concerns may need to avoid or modify the procedure.",
      "The doctor should assess suitability before treatment.",
    ],
    faqs: [
      { q: "What is poured during Shirodhara?", a: "Depending on the treatment plan, medicated oil or another traditional liquid may be used." },
      { q: "Is Shirodhara painful?", a: "It is generally intended to be a gentle procedure. The temperature and flow should be adjusted for comfort." },
      { q: "How long does a Shirodhara session take?", a: "The duration varies according to the prescribed procedure." },
      { q: "Is Shirodhara suitable for everyone?", a: "No. Individual assessment is important before undergoing the procedure." },
      { q: "Where can I experience Shirodhara in Hyderabad?", a: "BBETTER Ayurveda offers Shirodhara at both Kukatpally and Nallagandla branches." },
    ],
    relatedTherapies: ["abhyanga", "nasya", "panchakarma"],
    relatedTreatments: ["lifestyle-wellness", "other-health-concerns"],
  },
  {
    slug: "nasya",
    name: "Nasya",
    sanskrit: "Nasal administration",
    image: nasya,
    imageAlt: "Amber dropper bottles of herbal oil with tulsi leaves, used in Nasya therapy",
    short: "An Ayurvedic procedure involving the administration of prescribed medicated preparations through the nasal passages.",
    seoTitle: "Nasya Ayurvedic Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Understand Nasya, a traditional Ayurvedic nasal therapy, at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad. Consult our doctors for individual guidance.",
    introHeading: "What Is Nasya?",
    intro: [
      "Nasya is a traditional Ayurvedic procedure involving the administration of prescribed medicinal preparations through the nasal passages.",
      "In Ayurveda, Nasya is one of the classical Panchakarma procedures and is traditionally associated with the head and neck region.",
      "Depending on the individual's health requirements, the preparation may involve prescribed medicated oils or other suitable formulations.",
      "Nasya should always be performed according to professional guidance and should not be confused with ordinary self-administered nasal drops.",
    ],
    procedure: [
      { title: "Initial consultation", text: "The doctor assesses the individual's health condition and determines whether Nasya is suitable." },
      { title: "Preparation", text: "Depending on the prescribed method, preparatory measures may include gentle massage or warming around the face and neck." },
      { title: "Administration", text: "The prescribed preparation is administered through the nasal passages in the quantity and manner determined by the practitioner." },
      { title: "Post-procedure care", text: "The practitioner provides appropriate aftercare instructions based on the type of Nasya performed." },
    ],
    purpose: [
      "Nasya is traditionally used in Ayurveda as part of selected therapeutic approaches involving the head and neck region.",
      "The specific type and preparation are selected according to individual assessment.",
    ],
    benefits: {
      heading: "Potential Wellness Benefits",
      paragraphs: [
        "Nasya may be considered within a personalised Ayurvedic care plan for selected concerns involving the head and neck region.",
        "The effects and suitability depend on the preparation, procedure and individual health status.",
      ],
      note: "It should not be promoted as a guaranteed cure for sinusitis, migraine, allergies or neurological conditions.",
    },
    suitabilityHeading: "Who May Be Considered for Nasya?",
    suitability: [
      "An Ayurvedic doctor may consider Nasya for individuals who are appropriate candidates for the specific procedure.",
      "The doctor should review existing nasal, respiratory and other medical conditions before recommending it.",
    ],
    precautionsHeading: "Precautions",
    precautions: [
      "Nasya may be unsuitable during certain acute illnesses or in individuals with specific nasal, respiratory or other medical conditions.",
      "It should not be self-administered as a substitute for medical treatment.",
    ],
    faqs: [
      { q: "What is the purpose of Nasya?", a: "Nasya is a traditional Ayurvedic nasal procedure involving the administration of prescribed preparations through the nose." },
      { q: "Which oil is used for Nasya?", a: "The preparation depends on the individual's requirements and the doctor's prescription." },
      { q: "Is Nasya part of Panchakarma?", a: "Yes. Nasya is traditionally recognised as one of the five principal Panchakarma procedures." },
      { q: "Can everyone undergo Nasya?", a: "No. The procedure requires an individual assessment to determine suitability." },
      { q: "Where is Nasya available in Hyderabad?", a: "You can consult BBETTER Ayurveda at our Kukatpally and Nallagandla clinics." },
    ],
    relatedTherapies: ["panchakarma", "shirodhara", "virechana"],
    relatedTreatments: ["other-health-concerns", "lifestyle-wellness"],
  },
  {
    slug: "virechana",
    name: "Virechana",
    sanskrit: "Therapeutic purgation",
    image: virechana,
    imageAlt: "Ayurvedic herbs, triphala powder and a copper cup of herbal decoction associated with Virechana",
    short: "A classical Panchakarma procedure involving doctor-supervised therapeutic purgation using prescribed preparations.",
    seoTitle: "Virechana Panchakarma Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Virechana, a doctor-supervised traditional Ayurvedic Panchakarma procedure, at BBETTER Ayurveda in Kukatpally and Nallagandla, Hyderabad.",
    introHeading: "What Is Virechana?",
    intro: [
      "Virechana is a classical Ayurvedic Panchakarma procedure traditionally involving therapeutic purgation.",
      "It uses prescribed preparations to induce controlled bowel evacuation under professional supervision.",
      "In Ayurvedic practice, Virechana is traditionally associated with the management of selected Pitta-related imbalances.",
      "It is a specialised procedure that requires careful preparation, individual assessment and appropriate follow-up care.",
    ],
    procedure: [
      { title: "Detailed health assessment", text: "The doctor reviews the individual's medical history, current health status and suitability for the procedure." },
      { title: "Preparatory stage", text: "The doctor may recommend specific preparatory measures, dietary guidance and other procedures depending on the individual's condition." },
      { title: "Prescribed preparation", text: "The doctor selects the appropriate preparation and determines the administration method." },
      { title: "Supervised procedure", text: "The procedure is performed according to the prescribed plan, with monitoring and professional guidance." },
      { title: "Recovery and dietary guidance", text: "After the procedure, the doctor provides appropriate dietary and lifestyle instructions to support recovery." },
    ],
    purpose: [
      "Virechana is traditionally used in Ayurveda as one of the five principal Panchakarma procedures.",
      "It is not a routine laxative treatment or a general-purpose weight-loss or detox programme.",
    ],
    benefits: {
      heading: "Potential Role in Ayurvedic Care",
      paragraphs: [
        "When specifically indicated, Virechana may form part of an individualised Ayurvedic treatment plan.",
        "The procedure and expected course vary according to the person's condition and the doctor's clinical assessment.",
      ],
    },
    suitabilityHeading: "Who May Be Considered for Virechana?",
    suitability: [
      "Only individuals assessed as suitable by an experienced Ayurvedic doctor should undergo Virechana.",
      "Age, hydration, digestive health, medical history, medications and general physical condition are important considerations.",
    ],
    precautionsHeading: "Important Precautions",
    precautions: [
      "Virechana can cause significant fluid and electrolyte loss. It should never be attempted independently or using unsupervised purgative preparations.",
      "It may be unsuitable for people with dehydration, significant weakness, acute gastrointestinal illness, certain chronic conditions or during pregnancy.",
      "If severe abdominal pain, fainting, persistent vomiting or signs of dehydration occur, immediate medical attention is necessary.",
    ],
    faqs: [
      { q: "Is Virechana a Panchakarma procedure?", a: "Yes. It is one of the five classical Panchakarma procedures." },
      { q: "Does Virechana involve purgation?", a: "Yes. It involves controlled therapeutic purgation using prescribed preparations under professional supervision." },
      { q: "Can I do Virechana at home?", a: "No. It requires assessment, prescription and appropriate supervision." },
      { q: "How long does the procedure take?", a: "The schedule depends on the preparation, individual assessment and recovery requirements." },
      { q: "Is Virechana suitable for everyone?", a: "No. It has specific indications and contraindications, and a doctor must assess suitability." },
    ],
    relatedTherapies: ["panchakarma", "basti", "nasya"],
    relatedTreatments: ["digestive-health", "skin-health"],
  },
  {
    slug: "basti",
    name: "Basti",
    sanskrit: "Medicated enema therapy",
    image: basti,
    imageAlt: "Traditional brass vessels holding herbal decoction and medicated oil used in Basti therapy",
    short:
      "A traditional Panchakarma procedure involving the administration of prescribed medicated oils or herbal decoctions through the rectal route.",
    seoTitle: "Basti Panchakarma Therapy in Hyderabad | BBETTER Ayurveda",
    seoDescription:
      "Learn about Basti, a traditional Ayurvedic Panchakarma therapy using prescribed medicated oils or herbal decoctions, at BBETTER Ayurveda in Hyderabad.",
    introHeading: "What Is Basti?",
    intro: [
      "Basti is a classical Ayurvedic Panchakarma procedure involving the administration of prescribed medicated substances through the rectal route.",
      "Traditional Basti preparations may include medicated oils or herbal decoctions, depending on the type of procedure recommended.",
      "In Ayurveda, Basti is traditionally associated with therapeutic approaches involving Vata-related imbalances.",
      "It is a specialised procedure that requires individual assessment and professional supervision.",
    ],
    extra: {
      heading: "Types of Basti",
      intro: "Different types of Basti are described in traditional Ayurveda.",
      items: [
        { title: "Anuvasana Basti", text: "A type of Basti that primarily uses prescribed medicated oil or other unctuous preparations." },
        { title: "Niruha or Asthapana Basti", text: "A type of Basti traditionally prepared using herbal decoctions and other prescribed ingredients." },
      ],
      note: "The selection depends on the individual's condition and the doctor's assessment.",
    },
    procedure: [
      { title: "Initial assessment", text: "The doctor evaluates the individual's health condition and determines whether Basti is appropriate." },
      { title: "Preparation", text: "The prescribed preparation is selected and prepared according to the traditional method." },
      { title: "Administration", text: "The procedure is carried out by a trained practitioner using the appropriate equipment and technique." },
      { title: "Observation", text: "The individual is monitored according to the prescribed procedure." },
      { title: "Post-procedure care", text: "The doctor provides dietary, lifestyle and follow-up instructions." },
    ],
    purpose: [
      "Basti is traditionally considered an important Panchakarma procedure, particularly in Ayurvedic approaches involving Vata-related imbalances.",
      "The specific type of Basti and its suitability depend on individual assessment.",
    ],
    benefits: {
      heading: "Potential Role in Ayurvedic Care",
      paragraphs: ["Basti may be considered as part of a personalised Ayurvedic treatment programme when clinically appropriate."],
      note: "It should not be described as a guaranteed treatment for constipation, neurological conditions, joint disorders or other diseases.",
    },
    suitabilityHeading: "Who May Be Considered for Basti?",
    suitability: [
      "The procedure may be considered for selected individuals after the doctor reviews their medical history, symptoms and general health.",
    ],
    precautionsHeading: "Important Precautions",
    precautions: [
      "Basti should only be performed under appropriate professional supervision.",
      "It may be unsuitable for people with certain intestinal or rectal conditions, acute abdominal illness, active bleeding, severe dehydration or other medical concerns.",
      "It should not be attempted at home using unprescribed oils, herbal preparations or equipment.",
    ],
    faqs: [
      { q: "Is Basti part of Panchakarma?", a: "Yes. Basti is one of the five principal classical Panchakarma procedures." },
      { q: "What substances are used in Basti?", a: "Depending on the type, prescribed medicated oils or herbal decoctions may be used." },
      { q: "Are there different types of Basti?", a: "Yes. Traditional Ayurveda describes different types, including Anuvasana and Niruha Basti." },
      { q: "Is Basti suitable for everyone?", a: "No. It requires individual assessment and is not appropriate in every health condition." },
      { q: "Where can I consult for Basti therapy in Hyderabad?", a: "BBETTER Ayurveda offers Basti at its Kukatpally and Nallagandla branches, subject to the doctor's assessment." },
    ],
    relatedTherapies: ["panchakarma", "virechana", "kati-basti"],
    relatedTreatments: ["joint-musculoskeletal-health", "digestive-health"],
  },
];

export const getTherapy = (slug: string) => THERAPIES.find((t) => t.slug === slug);
