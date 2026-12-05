import type { TreatmentCategory } from "./treatments";

export interface NeurologicalHealthContent extends TreatmentCategory {
  sections: { heading: string; blocks: { kind: "paragraph" | "bullet"; text: string }[] }[];
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string; linkText: string }[];
  emergency: string;
  ctaTitle: string;
  ctaParagraphs: string[];
}

// Complete clinic-supplied Batch 6 copy. Category SEO and navigation labels are editorial.
// Preview only: BBETTER doctor review and explicit publication approval are required.
export const NEUROLOGICAL_HEALTH_DISCLAIMER = "This page is for general information and does not provide a diagnosis or replace advice from a qualified healthcare professional. Pain and neurological symptoms can have different causes and may require examination, tests, emergency care or specialist treatment. Do not stop, reduce, delay or replace prescribed medicines, stroke treatment, diabetes treatment, pain treatment or rehabilitation based on this page or a consultation about traditional care. Seek emergency medical help for sudden or severe neurological symptoms.";

const CATEGORY_SLUG = "neurological-pain-concerns";
const CTA_PARAGRAPHS = ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."];

export const NEUROLOGICAL_HEALTH_PAGES: NeurologicalHealthContent[] = [
  {
    slug: CATEGORY_SLUG,
    name: "Neurological & Pain Concerns",
    icon: "brain",
    h1: "Neurological & Pain Concerns",
    seoTitle: "Neurological & Pain Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Explore sciatica, back pain, neck pain, migraine, paralysis and neuropathy consultations at BBETTER Ayurveda, Hyderabad.",
    intro: "Pain, altered sensation and changes in movement can have many different causes. Sciatica, back pain, neck pain, migraine, paralysis and neuropathy are not interchangeable conditions, and some symptoms need urgent medical assessment. At BBETTER Ayurveda, consultation begins with understanding the symptoms, medical history and current treatment. An individual discussion can help determine whether an Ayurvedic approach may be appropriate alongside necessary medical care. The right next step depends on the cause and clinical assessment.",
    body: ["Pain, altered sensation and changes in movement can have many different causes. Sciatica, back pain, neck pain, migraine, paralysis and neuropathy are not interchangeable conditions, and some symptoms need urgent medical assessment. At BBETTER Ayurveda, consultation begins with understanding the symptoms, medical history and current treatment. An individual discussion can help determine whether an Ayurvedic approach may be appropriate alongside necessary medical care. The right next step depends on the cause and clinical assessment."],
    conditions: ["Sciatica", "Back Pain", "Neck Pain", "Migraine", "Paralysis", "Neuropathy"],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Individual assessment",
        blocks: [
          {
            kind: "paragraph",
            text: "The cause of pain or neurological symptoms may require physical and neurological examination, imaging, blood tests or specialist assessment. Traditional therapies should only be considered after a clinician reviews the condition, medical history, medicines and safety risks. They must not replace emergency treatment, rehabilitation or prescribed care.",
          },
        ],
      },
    ],
    faqs: [],
    relatedConditions: ["joint-musculoskeletal-health", "lifestyle-wellness", "metabolic-health"],
    conditionCards: [
      {
        slug: "sciatica",
        name: "Sciatica",
        description: "Pain that travels along the path of the sciatic nerve, often from the lower back or buttock into one leg. Other causes of leg pain must be considered.",
        linkText: "Learn More",
      },
      {
        slug: "back-pain",
        name: "Back Pain",
        description: "Pain or discomfort in the upper, middle or lower back. Causes range from muscle or joint problems to conditions requiring specific medical assessment.",
        linkText: "Learn More",
      },
      {
        slug: "neck-pain",
        name: "Neck Pain",
        description: "Pain, stiffness or reduced movement around the neck. Symptoms may sometimes be associated with nerve irritation or other underlying conditions.",
        linkText: "Learn More",
      },
      {
        slug: "migraine",
        name: "Migraine",
        description: "A neurological condition that can cause recurrent headache attacks, often with nausea and sensitivity to light or sound; some people experience aura.",
        linkText: "Learn More",
      },
      {
        slug: "paralysis",
        name: "Paralysis",
        description: "Loss of muscle function in part of the body. Sudden paralysis or weakness may be a medical emergency, including possible stroke.",
        linkText: "Learn More",
      },
      {
        slug: "neuropathy",
        name: "Neuropathy",
        description: "Nerve damage or dysfunction that can cause numbness, tingling, burning pain, weakness or balance problems.",
        linkText: "Learn More",
      },
    ],
    emergency: "Sudden facial drooping, arm or leg weakness, speech difficulty, sudden vision loss, severe sudden headache, new loss of bladder or bowel control, numbness around the groin or saddle area, or rapidly worsening weakness requires emergency medical assessment. Do not delay emergency care to arrange an Ayurveda consultation.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "sciatica",
    name: "Sciatica",
    icon: "brain",
    h1: "Sciatica",
    seoTitle: "Sciatica Consultation & Care in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Understand sciatica symptoms, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    intro: "Sciatica describes pain that travels along the path of the sciatic nerve, usually from the lower back or buttock into the back of one leg. It may be accompanied by tingling, numbness or weakness. Sciatica is a symptom pattern rather than a diagnosis of the exact cause, and not all pain travelling down the leg is sciatica.",
    body: ["Sciatica describes pain that travels along the path of the sciatic nerve, usually from the lower back or buttock into the back of one leg. It may be accompanied by tingling, numbness or weakness. Sciatica is a symptom pattern rather than a diagnosis of the exact cause, and not all pain travelling down the leg is sciatica."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common symptoms",
        blocks: [
          { kind: "bullet", text: "Pain that travels from the lower back or buttock into one leg, sometimes reaching the foot." },
          { kind: "bullet", text: "Tingling, pins and needles or numbness in part of the leg or foot." },
          { kind: "bullet", text: "In some cases, weakness affecting the leg or foot." },
          { kind: "bullet", text: "Symptoms may worsen with certain movements, coughing or sneezing; patterns vary." },
        ],
      },
      {
        heading: "Possible causes and contributing factors",
        blocks: [
          { kind: "bullet", text: "Irritation or compression of a spinal nerve root, sometimes related to a herniated disc or age-related spinal changes." },
          { kind: "bullet", text: "Spinal canal narrowing or other spinal conditions may cause similar symptoms." },
          { kind: "bullet", text: "Hip, muscle or peripheral nerve problems can also cause leg pain and need to be considered." },
          { kind: "bullet", text: "A clinical assessment is needed to identify the likely cause; symptoms alone do not confirm a specific spinal diagnosis." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A clinician may assess back and leg symptoms, strength, sensation, reflexes and walking; imaging is considered when clinically indicated." },
          { kind: "bullet", text: "Many episodes improve over time, but persistent, severe or worsening symptoms need review." },
          { kind: "bullet", text: "A clinician or physiotherapist may advise appropriate activity and exercises; prolonged bed rest is generally not helpful unless specifically advised." },
          { kind: "bullet", text: "Treatment depends on the cause. Do not stop prescribed pain medicines or other treatment without consulting the prescriber." },
        ],
      },
    ],
    faqs: [
      { q: "Is sciatica the same as ordinary back pain?", a: "No. Sciatica refers to pain travelling along the sciatic nerve pathway, often into the leg. Back pain may occur without sciatica." },
      { q: "Can sciatica affect both legs?", a: "It most often affects one side, but symptoms in both legs can occur and need prompt medical assessment, especially with weakness or bladder/bowel changes." },
      { q: "Does every case of sciatica need an MRI?", a: "No. Imaging is not required for everyone. A clinician decides based on symptoms, examination and whether imaging would change management." },
      { q: "Should I rest in bed until the pain goes away?", a: "Long periods of bed rest are usually not recommended. Follow individual advice about safe movement and activity." },
      { q: "Can Ayurveda cure sciatica?", a: "A cure cannot be promised. Any traditional approach must be assessed individually and must not delay investigation or treatment of nerve compression or other causes." },
    ],
    relatedConditions: [CATEGORY_SLUG, "back-pain", "joint-musculoskeletal-health"],
    emergency: "Seek emergency assessment for new bladder or bowel control problems, difficulty passing urine, numbness around the genitals or anus, or severe/progressive weakness, especially if symptoms affect both legs. Seek prompt medical review for new foot drop, worsening numbness or rapidly increasing pain.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "back-pain",
    name: "Back Pain",
    icon: "brain",
    h1: "Back Pain",
    seoTitle: "Back Pain Consultation & Care in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Learn about back pain, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    intro: "Back pain is discomfort anywhere along the back, including the upper, middle or lower region. It may be related to muscles, joints, discs, nerves or other medical conditions. Most back pain is not caused by a serious disease, but certain warning signs require urgent assessment. The pattern, duration and associated symptoms help guide evaluation.",
    body: ["Back pain is discomfort anywhere along the back, including the upper, middle or lower region. It may be related to muscles, joints, discs, nerves or other medical conditions. Most back pain is not caused by a serious disease, but certain warning signs require urgent assessment. The pattern, duration and associated symptoms help guide evaluation."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common symptoms",
        blocks: [
          { kind: "bullet", text: "Aching, stiffness, tightness or sharp pain in the back." },
          { kind: "bullet", text: "Pain that may worsen with particular movements, lifting or prolonged positions." },
          { kind: "bullet", text: "Pain that may spread to the buttock or leg if a nerve is irritated." },
          { kind: "bullet", text: "Reduced comfort with everyday activities; associated symptoms vary with the cause." },
        ],
      },
      {
        heading: "Possible causes",
        blocks: [
          { kind: "bullet", text: "Muscle or ligament strain and changes in spinal joints or discs." },
          { kind: "bullet", text: "Nerve irritation or compression, which may cause pain, tingling, numbness or weakness in a limb." },
          { kind: "bullet", text: "Inflammatory, infectious, fracture-related or other medical causes are less common but important to identify when warning signs are present." },
          { kind: "bullet", text: "The cause cannot be reliably determined from pain location alone." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A clinician reviews the location, onset, injury history, function, medicines and associated symptoms and performs an examination." },
          { kind: "bullet", text: "Imaging or laboratory tests are used when indicated by the history or examination, not automatically for every episode." },
          { kind: "bullet", text: "Appropriate movement, gradual return to activity and clinician-guided exercises may support recovery." },
          { kind: "bullet", text: "Persistent, recurrent or function-limiting pain deserves assessment; treatment should address the likely cause and individual needs." },
        ],
      },
    ],
    faqs: [
      { q: "Does every episode of back pain mean a slipped disc?", a: "No. Back pain has many possible causes, and symptoms alone cannot confirm a disc problem." },
      { q: "Should I avoid all movement when my back hurts?", a: "Not usually. Gentle, appropriate activity is often encouraged, but follow medical advice if there has been an injury or a specific diagnosis." },
      { q: "When is back pain an emergency?", a: "Back pain with new bladder or bowel dysfunction, saddle-area numbness, progressive leg weakness, major trauma, fever or severe systemic illness needs urgent assessment." },
      { q: "Do I need an X-ray or MRI?", a: "Not everyone does. A healthcare professional decides whether imaging is appropriate based on symptoms and examination." },
      { q: "Can Ayurveda replace physiotherapy or prescribed treatment?", a: "No. Any traditional approach should be considered only when appropriate and should not replace prescribed care, rehabilitation or investigations." },
    ],
    relatedConditions: [CATEGORY_SLUG, "sciatica", "joint-musculoskeletal-health"],
    emergency: "Seek emergency care for new bladder or bowel dysfunction, numbness around the groin or saddle area, or progressive leg weakness. Prompt assessment is also important after significant trauma or with fever, unexplained weight loss, a history of cancer, or severe pain with feeling very unwell.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "neck-pain",
    name: "Neck Pain",
    icon: "brain",
    h1: "Neck Pain",
    seoTitle: "Neck Pain Consultation & Care in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Understand neck pain, stiffness, possible causes and warning signs. Book an individual consultation at BBETTER Ayurveda.",
    intro: "Neck pain may involve discomfort, stiffness or reduced movement in the cervical region. It can be associated with muscle strain, joint changes, nerve irritation or other conditions. Pain may sometimes spread to the shoulder or arm. A new neurological symptom, significant injury or signs of infection require prompt medical assessment.",
    body: ["Neck pain may involve discomfort, stiffness or reduced movement in the cervical region. It can be associated with muscle strain, joint changes, nerve irritation or other conditions. Pain may sometimes spread to the shoulder or arm. A new neurological symptom, significant injury or signs of infection require prompt medical assessment."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common symptoms",
        blocks: [
          { kind: "bullet", text: "Pain, tightness or stiffness in the neck." },
          { kind: "bullet", text: "Reduced range of movement or discomfort when turning the head." },
          { kind: "bullet", text: "Pain that may spread to the shoulder, arm or upper back." },
          { kind: "bullet", text: "Tingling, numbness or weakness in an arm or hand can indicate nerve involvement and needs assessment." },
        ],
      },
      {
        heading: "Possible contributing factors",
        blocks: [
          { kind: "bullet", text: "Muscle strain or prolonged positions and repetitive activities." },
          { kind: "bullet", text: "Age-related changes affecting spinal joints or discs." },
          { kind: "bullet", text: "Nerve irritation or compression in the neck." },
          { kind: "bullet", text: "Injury, inflammatory conditions or infection may cause neck symptoms and require specific evaluation." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A clinician reviews the onset, injury history, pain pattern, fever, headache and any arm or leg symptoms." },
          { kind: "bullet", text: "Examination may include neck movement, strength, sensation, reflexes and coordination." },
          { kind: "bullet", text: "Imaging or other tests may be considered based on trauma, neurological findings or suspected underlying disease." },
          { kind: "bullet", text: "Avoid forceful neck manipulation, especially after injury or when there is numbness, weakness, dizziness or severe headache." },
        ],
      },
    ],
    faqs: [
      { q: "Can mobile or computer use cause neck pain?", a: "Long periods in one position may contribute to discomfort for some people. Regular breaks and a comfortable workstation may help, but persistent pain should be assessed." },
      { q: "Does neck pain always mean cervical spondylosis?", a: "No. Neck pain has many possible causes; a clinical assessment is needed before assigning a diagnosis." },
      { q: "What if neck pain travels into my arm?", a: "Pain, tingling, numbness or weakness spreading into an arm may indicate nerve involvement. Arrange medical assessment, particularly if symptoms are new or worsening." },
      { q: "Is forceful neck cracking or manipulation safe?", a: "Avoid forceful manipulation. It may be unsafe in some conditions, particularly after injury or when neurological or vascular warning symptoms are present." },
      { q: "Can Ayurveda cure chronic neck pain?", a: "No cure can be guaranteed. A traditional approach should be considered only after assessment and must not replace necessary diagnosis, rehabilitation or prescribed care." },
    ],
    relatedConditions: [CATEGORY_SLUG, "back-pain", "joint-musculoskeletal-health"],
    emergency: "Seek emergency care for neck pain after major trauma, new weakness or numbness in an arm or leg, difficulty walking, loss of coordination, severe headache with fever or marked stiffness, or sudden neurological symptoms.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "migraine",
    name: "Migraine",
    icon: "brain",
    h1: "Migraine",
    seoTitle: "Migraine Consultation & Care in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Learn about migraine symptoms, common triggers and headache warning signs. Book an individual consultation at BBETTER Ayurveda.",
    intro: "Migraine is a neurological condition involving recurrent attacks that can include moderate to severe headache, nausea and sensitivity to light or sound. Some people experience aura, such as temporary visual, sensory or speech symptoms. Migraine patterns differ, and a new or unusual severe headache should not automatically be assumed to be migraine.",
    body: ["Migraine is a neurological condition involving recurrent attacks that can include moderate to severe headache, nausea and sensitivity to light or sound. Some people experience aura, such as temporary visual, sensory or speech symptoms. Migraine patterns differ, and a new or unusual severe headache should not automatically be assumed to be migraine."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common symptoms",
        blocks: [
          { kind: "bullet", text: "Headache that may be throbbing or pulsating and may affect one or both sides." },
          { kind: "bullet", text: "Nausea or vomiting and sensitivity to light, sound or smells." },
          { kind: "bullet", text: "Some people experience aura, such as flashing lights, blind spots, tingling or temporary speech difficulty." },
          { kind: "bullet", text: "An attack may have warning, headache and recovery phases, but not everyone experiences each phase." },
        ],
      },
      {
        heading: "Possible triggers and contributing factors",
        blocks: [
          { kind: "bullet", text: "Changes in sleep, missed meals, dehydration, stress or hormonal fluctuations may be associated with attacks for some people." },
          { kind: "bullet", text: "Bright light, strong smells, certain foods or changes in routine may be personal triggers, but triggers vary." },
          { kind: "bullet", text: "Frequent use of acute headache medicines can contribute to medication-overuse headache." },
          { kind: "bullet", text: "A headache diary may help identify individual patterns; avoid unnecessarily restrictive lifestyle rules." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A clinician reviews headache frequency, duration, associated symptoms, aura, medicines and family history." },
          { kind: "bullet", text: "A new headache pattern, a change in severity or neurological symptoms may require further assessment." },
          { kind: "bullet", text: "Migraine management may include prescribed acute medicines, preventive treatment and practical lifestyle strategies." },
          { kind: "bullet", text: "Do not exceed medicine directions or frequently use pain relievers without medical advice." },
        ],
      },
    ],
    faqs: [
      { q: "Is every severe headache a migraine?", a: "No. Headaches have many causes. A sudden, unusual or severe headache needs assessment rather than self-diagnosis." },
      { q: "Can migraine happen without a headache?", a: "Some people experience aura or other migraine-associated symptoms with little or no headache. New neurological symptoms still need medical assessment." },
      { q: "Should I avoid every food that might trigger migraine?", a: "No. Triggers are individual. A diary can help identify consistent patterns; broad restrictive diets are not usually necessary." },
      { q: "Can frequent painkiller use worsen headaches?", a: "Yes. Frequent use of some acute headache medicines can contribute to medication-overuse headache. Discuss frequency and options with a clinician." },
      { q: "Can Ayurveda guarantee that migraine will stop?", a: "No. A guaranteed outcome cannot be promised. Traditional approaches must not replace medical assessment or prescribed acute and preventive treatment." },
    ],
    relatedConditions: [CATEGORY_SLUG, "lifestyle-wellness", "other-health-concerns"],
    emergency: "Seek emergency help for a sudden 'worst-ever' headache, headache with weakness, facial droop, confusion, fainting, seizure, new vision loss or speech difficulty, fever with neck stiffness, or headache after significant head injury. New neurological symptoms should not be assumed to be aura without assessment.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "paralysis",
    name: "Paralysis",
    icon: "brain",
    h1: "Paralysis",
    seoTitle: "Paralysis Assessment & Support Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Learn about paralysis, possible causes, rehabilitation and emergency warning signs. Book a consultation at BBETTER Ayurveda only after urgent medical needs are addressed.",
    intro: "Paralysis means loss of muscle function in part of the body. It may affect one limb, one side of the body or multiple areas, and can result from conditions affecting the brain, spinal cord, nerves or muscles. Sudden weakness or paralysis can be a sign of stroke or another emergency. Immediate hospital assessment is essential; do not delay emergency care for an alternative therapy consultation.",
    body: ["Paralysis means loss of muscle function in part of the body. It may affect one limb, one side of the body or multiple areas, and can result from conditions affecting the brain, spinal cord, nerves or muscles. Sudden weakness or paralysis can be a sign of stroke or another emergency. Immediate hospital assessment is essential; do not delay emergency care for an alternative therapy consultation."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Possible signs and patterns",
        blocks: [
          { kind: "bullet", text: "Sudden or gradual loss of strength or movement in an arm, leg or other body area." },
          { kind: "bullet", text: "Weakness or paralysis affecting one side of the face or body." },
          { kind: "bullet", text: "Changes in speech, swallowing, sensation, balance or coordination may occur depending on the cause." },
          { kind: "bullet", text: "The pattern and onset provide important clues, but only urgent clinical evaluation can determine the cause." },
        ],
      },
      {
        heading: "Possible causes",
        blocks: [
          { kind: "bullet", text: "Stroke or transient ischaemic attack can cause sudden weakness or paralysis and require emergency assessment." },
          { kind: "bullet", text: "Spinal cord injury or compression may affect movement and sensation below the affected level." },
          { kind: "bullet", text: "Other neurological, nerve, muscle or inflammatory conditions can also cause weakness or paralysis." },
          { kind: "bullet", text: "Causes differ greatly, so treatment and rehabilitation must be diagnosis-specific." },
        ],
      },
      {
        heading: "Medical care and rehabilitation",
        blocks: [
          { kind: "bullet", text: "For sudden symptoms, call emergency services immediately and note when the person was last known to be well; do not wait for symptoms to improve." },
          { kind: "bullet", text: "Hospital assessment may include brain or spine imaging, blood tests and specialist evaluation depending on the suspected cause." },
          { kind: "bullet", text: "After stabilisation, rehabilitation may involve a multidisciplinary team and individually planned physiotherapy, occupational therapy, speech and swallowing support." },
          { kind: "bullet", text: "Do not stop prescribed stroke-prevention, blood-pressure, diabetes or other medicines. Any complementary approach requires approval from the treating team and must not interfere with rehabilitation." },
        ],
      },
    ],
    faqs: [
      { q: "What should I do if one side of the body suddenly becomes weak?", a: "Treat it as an emergency and call emergency services immediately. It may be a stroke. Do not wait or arrange an alternative therapy appointment first." },
      { q: "Can paralysis have different causes?", a: "Yes. It can result from stroke, spinal cord conditions and other neurological or muscular disorders. The cause determines treatment." },
      { q: "Can paralysis always be reversed?", a: "No. Recovery varies with the cause, severity, timing of treatment and other factors. No recovery outcome should be guaranteed." },
      { q: "Is rehabilitation important after paralysis?", a: "Rehabilitation is often an important part of recovery after medical stabilisation. The plan depends on the person's needs and should be guided by the treating team." },
      { q: "Can Ayurveda replace stroke treatment or physiotherapy?", a: "No. Ayurveda must never replace emergency stroke care, hospital treatment, prescribed medicines or rehabilitation. Any complementary care must be cleared by the treating team." },
    ],
    relatedConditions: [CATEGORY_SLUG, "neuropathy", "heart-circulatory-health"],
    emergency: "SUDDEN facial drooping, arm weakness, speech difficulty, sudden vision or balance problems, or sudden one-sided weakness: call emergency services immediately. Do not drive the person yourself if emergency transport is available. Record the time symptoms began or when the person was last known to be well. New paralysis after injury, breathing difficulty or rapidly progressing weakness is also an emergency.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
  {
    slug: "neuropathy",
    name: "Neuropathy",
    icon: "brain",
    h1: "Neuropathy",
    seoTitle: "Neuropathy Consultation & Care in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Understand neuropathy symptoms, possible causes and foot-care precautions. Book an individual consultation at BBETTER Ayurveda.",
    intro: "Neuropathy refers to damage or dysfunction of one or more peripheral nerves. It may cause numbness, tingling, burning pain, sensitivity, weakness or balance problems. Diabetes is one possible cause, but vitamin deficiencies, alcohol, some medicines, infections and other conditions can also affect nerves. Identifying the cause is important because some causes are treatable.",
    body: ["Neuropathy refers to damage or dysfunction of one or more peripheral nerves. It may cause numbness, tingling, burning pain, sensitivity, weakness or balance problems. Diabetes is one possible cause, but vitamin deficiencies, alcohol, some medicines, infections and other conditions can also affect nerves. Identifying the cause is important because some causes are treatable."],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common symptoms",
        blocks: [
          { kind: "bullet", text: "Tingling, pins and needles, burning or electric-shock-like pain." },
          { kind: "bullet", text: "Reduced sensation or numbness, often beginning in the feet or hands in some types." },
          { kind: "bullet", text: "Muscle weakness, cramps, reduced coordination or balance difficulties." },
          { kind: "bullet", text: "Symptoms may be symmetrical or affect a specific nerve area, depending on the cause." },
        ],
      },
      {
        heading: "Possible causes",
        blocks: [
          { kind: "bullet", text: "Diabetes and persistently elevated blood glucose are common causes of peripheral neuropathy." },
          { kind: "bullet", text: "Vitamin B12 deficiency, thyroid or kidney conditions and some nutritional problems may contribute." },
          { kind: "bullet", text: "Some medicines, alcohol exposure, infections, inherited conditions or nerve compression can cause neuropathy." },
          { kind: "bullet", text: "The cause is not always identified immediately; assessment may include blood tests and nerve studies when appropriate." },
        ],
      },
      {
        heading: "Assessment and day-to-day safety",
        blocks: [
          { kind: "bullet", text: "A clinician reviews symptoms, medical conditions, medicines, nutrition and alcohol exposure and examines strength, reflexes and sensation." },
          { kind: "bullet", text: "Tests may include blood glucose, vitamin levels, thyroid or kidney tests and nerve conduction studies depending on the presentation." },
          { kind: "bullet", text: "If sensation in the feet is reduced, inspect feet regularly for cuts, blisters, burns or pressure areas and wear well-fitting footwear." },
          { kind: "bullet", text: "Do not walk barefoot or use hot water bottles/heating pads on numb areas; reduced sensation can make injuries harder to detect." },
          { kind: "bullet", text: "Treatment focuses on the underlying cause, symptom control and prevention of injury. Do not change prescribed diabetes or other medicines without medical advice." },
        ],
      },
    ],
    faqs: [
      { q: "Does neuropathy always mean diabetes?", a: "No. Diabetes is one cause, but neuropathy can have many other causes. Assessment helps identify what may be contributing." },
      { q: "Can numbness be ignored if it does not hurt?", a: "No. Reduced sensation can increase the risk of unnoticed injuries, burns and foot wounds. Arrange medical assessment." },
      { q: "Can nerve damage recover?", a: "Recovery depends on the cause, severity and duration. Some causes can be treated, but improvement is not guaranteed and may take time." },
      { q: "Why is foot care important in neuropathy?", a: "Reduced sensation can make cuts, blisters or burns difficult to notice. Regular inspection and suitable footwear can help reduce injury risk." },
      { q: "Can Ayurveda cure neuropathy?", a: "A cure cannot be promised. Any traditional approach must be reviewed for safety and must not replace diagnosis, treatment of the underlying cause or prescribed medicines." },
    ],
    relatedConditions: [CATEGORY_SLUG, "sciatica", "metabolic-health"],
    emergency: "Seek urgent medical assessment for rapidly progressive weakness, new difficulty walking, one-sided sudden weakness, new bladder or bowel dysfunction, or numbness around the groin. A new foot wound with spreading redness, swelling, pus or fever needs prompt care, especially in a person with diabetes.",
    ctaTitle: "Book a Consultation",
    ctaParagraphs: CTA_PARAGRAPHS,
  },
];

export const getNeurologicalHealthPage = (slug: string) => NEUROLOGICAL_HEALTH_PAGES.find((page) => page.slug === slug);
