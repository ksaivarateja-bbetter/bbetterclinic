import type { TreatmentCategory } from "./treatments";

export interface SkinHealthContent extends TreatmentCategory {
  sections: { heading: string; blocks: { kind: "paragraph" | "bullet"; text: string }[] }[];
  faqs: { q: string; a: string }[];
  relatedConditions: string[];
  conditionCards?: { slug: string; name: string; description: string; linkText: string }[];
  ctaTitle: string;
  ctaParagraphs: string[];
}

// Complete clinic-supplied Batch 5 copy. Category SEO and navigation labels are editorial.
// Preview only: BBETTER doctor review and explicit publication approval are required.
export const SKIN_HEALTH_DISCLAIMER = "This page is for general information and does not provide a diagnosis or replace advice from a qualified healthcare professional. Skin and hair conditions can have different causes and may require examination, tests or specialist care. Do not stop, reduce, delay or replace prescribed medicines or dermatology treatment based on this page or a consultation about traditional care. Seek urgent medical help for severe or rapidly worsening symptoms.";

export const SKIN_HEALTH_PAGES: SkinHealthContent[] = [
  {
    slug: "skin-health",
    name: "Skin Health",
    icon: "sparkles",
    h1: "Skin Health",
    seoTitle: "Skin, Hair & Scalp Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Explore psoriasis, eczema, acne and hair or scalp concerns. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    intro: "Skin conditions can affect comfort, confidence and day-to-day routines. Psoriasis, eczema, acne and hair or scalp concerns can have different causes and patterns, so an accurate assessment is an important first step. At BBETTER Ayurveda, consultations focus on understanding your concerns, health history and individual needs before discussing whether an Ayurvedic approach may be suitable. Care is personalised, and medical assessment or prescribed treatment should continue whenever needed.",
    body: [
      "Skin conditions can affect comfort, confidence and day-to-day routines. Psoriasis, eczema, acne and hair or scalp concerns can have different causes and patterns, so an accurate assessment is an important first step. At BBETTER Ayurveda, consultations focus on understanding your concerns, health history and individual needs before discussing whether an Ayurvedic approach may be suitable. Care is personalised, and medical assessment or prescribed treatment should continue whenever needed.",
    ],
    conditions: ["Psoriasis", "Eczema", "Acne", "Hair & Scalp Conditions"],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "A careful, individual approach",
        blocks: [
          {
            kind: "paragraph",
            text: "Skin and scalp concerns can overlap with allergies, infections, hormonal changes, medication effects and other health conditions. A consultation should not replace examination by a dermatologist or other medical professional when indicated. The clinician will discuss the history, current treatments and whether referral or further evaluation is appropriate.",
          },
        ],
      },
      {
        heading: "Important",
        blocks: [
          {
            kind: "paragraph",
            text: "Seek prompt medical advice for a rapidly spreading rash, severe pain, fever, pus or signs of skin infection, swelling around the eyes, or a widespread blistering or peeling rash. Sudden patchy hair loss, scalp scarring, or hair loss accompanied by pain or inflammation should also be assessed promptly.",
          },
        ],
      },
    ],
    faqs: [],
    relatedConditions: ["hair-womens-health", "joint-musculoskeletal-health", "lifestyle-wellness"],
    conditionCards: [
      {
        slug: "psoriasis",
        name: "Psoriasis",
        description: "A long-term inflammatory skin condition that can cause well-defined, scaly patches and periods of flare-up and improvement.",
        linkText: "Learn More",
      },
      {
        slug: "eczema",
        name: "Eczema",
        description: "A group of conditions that commonly cause dry, itchy and inflamed skin. Symptoms and triggers vary between individuals.",
        linkText: "Learn More",
      },
      {
        slug: "acne",
        name: "Acne",
        description: "A common skin condition involving blocked hair follicles and inflammation, which may cause blackheads, whiteheads, pimples or deeper lesions.",
        linkText: "Learn More",
      },
      {
        slug: "hair-scalp-conditions",
        name: "Hair & Scalp Conditions",
        description: "A broad group of concerns such as dandruff, scalp irritation, hair shedding and hair thinning. Different patterns require different assessments.",
        linkText: "Learn More",
      },
    ],
    ctaTitle: "Book a Consultation",
    ctaParagraphs: ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."],
  },
  {
    slug: "psoriasis",
    name: "Psoriasis",
    icon: "sparkles",
    h1: "Psoriasis",
    seoTitle: "Psoriasis Care & Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Learn about psoriasis symptoms, common triggers and assessment options. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    intro: "Psoriasis is a chronic inflammatory skin condition. It commonly appears as raised, well-defined patches with scaling, and it may affect the scalp, elbows, knees, trunk or other areas. The appearance and severity vary, and symptoms may flare and settle over time. Psoriasis is not contagious.",
    body: [
      "Psoriasis is a chronic inflammatory skin condition. It commonly appears as raised, well-defined patches with scaling, and it may affect the scalp, elbows, knees, trunk or other areas. The appearance and severity vary, and symptoms may flare and settle over time. Psoriasis is not contagious.",
    ],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common signs and symptoms",
        blocks: [
          { kind: "bullet", text: "Raised, clearly outlined patches that may look red, darker or different from surrounding skin depending on skin tone." },
          { kind: "bullet", text: "Dry scale or flaking, sometimes with itching, soreness or cracking." },
          { kind: "bullet", text: "Scalp involvement or changes to fingernails and toenails in some people." },
          { kind: "bullet", text: "Symptoms that may improve and flare again." },
        ],
      },
      {
        heading: "Factors that may influence flare-ups",
        blocks: [
          { kind: "bullet", text: "Skin injury, friction or scratching can trigger lesions in some people." },
          { kind: "bullet", text: "Some infections, stress, smoking and alcohol may be associated with flares." },
          { kind: "bullet", text: "Certain medicines can worsen psoriasis in some individuals; do not stop a medicine without speaking to the prescriber." },
          { kind: "bullet", text: "Triggers differ, and a flare does not mean a person has done something wrong." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A healthcare professional usually assesses psoriasis by examining the skin and asking about symptoms and medical history; tests are sometimes needed to clarify the diagnosis." },
          { kind: "bullet", text: "Treatment depends on the type, location and extent of psoriasis and may include prescribed topical medicines, light therapy or systemic medicines." },
          { kind: "bullet", text: "People with psoriasis may also need assessment for joint pain, swelling or prolonged morning stiffness, which can indicate psoriatic arthritis." },
          { kind: "bullet", text: "Keep skin moisturised with a suitable fragrance-free emollient if tolerated, and avoid picking or aggressively scrubbing plaques." },
        ],
      },
      {
        heading: "When to seek medical attention",
        blocks: [
          { kind: "paragraph", text: "Seek prompt medical advice for a widespread or rapidly worsening rash, severe pain, fever, signs of infection, or a hot swollen joint. A painful swollen joint or prolonged morning stiffness should be assessed for possible psoriatic arthritis." },
        ],
      },
    ],
    faqs: [
      { q: "Is psoriasis contagious?", a: "No. Psoriasis does not spread from person to person through touch, sharing objects or being near someone." },
      { q: "Can psoriasis come and go?", a: "Yes. It often follows a pattern of flares and quieter periods, although the pattern differs from person to person." },
      { q: "Does psoriasis only affect the skin?", a: "It mainly affects the skin, but some people develop nail changes or psoriatic arthritis. Report joint pain, swelling or stiffness to a healthcare professional." },
      { q: "Should I stop my current psoriasis medicine if I start Ayurveda?", a: "No. Do not stop, reduce or replace prescribed treatment without discussing it with the clinician who prescribed it." },
      { q: "Can Ayurveda cure psoriasis?", a: "A cure cannot be promised. Any traditional Ayurvedic approach should be discussed individually and must not replace evidence-based dermatology care." },
    ],
    relatedConditions: ["skin-health", "joint-musculoskeletal-health", "hair-scalp-conditions"],
    ctaTitle: "Book a Consultation",
    ctaParagraphs: ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."],
  },
  {
    slug: "eczema",
    name: "Eczema",
    icon: "sparkles",
    h1: "Eczema",
    seoTitle: "Eczema Care & Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Understand eczema symptoms, skin-care basics and when to seek medical advice. Book an individual consultation at BBETTER Ayurveda.",
    intro: "Eczema refers to a group of conditions that commonly cause dry, itchy and inflamed skin. Atopic eczema is a common type. It can affect people of different ages, may run in families and often follows a pattern of flare-ups and calmer periods. Eczema is not contagious.",
    body: [
      "Eczema refers to a group of conditions that commonly cause dry, itchy and inflamed skin. Atopic eczema is a common type. It can affect people of different ages, may run in families and often follows a pattern of flare-ups and calmer periods. Eczema is not contagious.",
    ],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common signs and symptoms",
        blocks: [
          { kind: "bullet", text: "Dry, sensitive or itchy skin." },
          { kind: "bullet", text: "Inflamed areas that may look red, darker, purple or grey depending on skin tone." },
          { kind: "bullet", text: "Scratching can cause broken skin, thickening, crusting or bleeding." },
          { kind: "bullet", text: "The affected areas and appearance can vary with age and eczema type." },
        ],
      },
      {
        heading: "Possible triggers and aggravating factors",
        blocks: [
          { kind: "bullet", text: "Soaps, detergents, fragrances, frequent washing and some fabrics may irritate sensitive skin." },
          { kind: "bullet", text: "Heat, sweating, dry weather and stress may aggravate symptoms in some people." },
          { kind: "bullet", text: "Scratching can damage the skin barrier and worsen the itch-scratch cycle." },
          { kind: "bullet", text: "Food allergy is not the cause of most eczema; avoid restrictive diets unless a qualified clinician has identified a reason." },
        ],
      },
      {
        heading: "Assessment and everyday skin care",
        blocks: [
          { kind: "bullet", text: "A clinician assesses the pattern, symptoms and history; additional tests may be considered when another condition or allergy is suspected." },
          { kind: "bullet", text: "Use a suitable fragrance-free moisturiser regularly, especially after bathing, if tolerated." },
          { kind: "bullet", text: "Choose gentle, fragrance-free cleansers and avoid very hot water and harsh scrubbing." },
          { kind: "bullet", text: "Prescribed topical treatments may be needed during flares. Follow the prescriber's directions and do not substitute unverified remedies." },
        ],
      },
      {
        heading: "When to seek medical attention",
        blocks: [
          { kind: "paragraph", text: "Seek prompt care for rapidly worsening redness, warmth, pain, pus, yellow crusting, fever, or clusters of painful blisters. Widespread blistering, skin peeling or involvement near the eyes requires urgent medical assessment." },
        ],
      },
    ],
    faqs: [
      { q: "Is eczema contagious?", a: "No. Eczema does not spread through contact with another person." },
      { q: "Can eczema be cured permanently?", a: "There is no guaranteed permanent cure. Many people manage symptoms with an individual skin-care plan and appropriate medical treatment." },
      { q: "Should I avoid all foods that may cause allergies?", a: "No. Broad food restrictions are not recommended without a clear clinical reason. Discuss suspected food reactions with a qualified healthcare professional." },
      { q: "What should I do if eczema becomes painful or oozes?", a: "Seek medical advice promptly, particularly if there is increasing pain, warmth, pus, crusting, rapid worsening or fever, as infection may be present." },
      { q: "Can I use Ayurvedic products on eczema?", a: "Discuss any product with your clinician first. Some ingredients can irritate skin or cause allergic reactions, and products should not replace prescribed treatment." },
    ],
    relatedConditions: ["skin-health", "psoriasis", "acne"],
    ctaTitle: "Book a Consultation",
    ctaParagraphs: ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."],
  },
  {
    slug: "acne",
    name: "Acne",
    icon: "sparkles",
    h1: "Acne",
    seoTitle: "Acne Care & Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Learn about acne types, contributing factors and safe skin-care practices. Book an individual consultation at BBETTER Ayurveda, Hyderabad.",
    intro: "Acne is a common skin condition that develops when hair follicles become blocked with oil and dead skin cells, sometimes with inflammation. It can cause blackheads, whiteheads, pimples, deeper painful spots and, in some cases, scarring. Acne is not caused by poor hygiene.",
    body: [
      "Acne is a common skin condition that develops when hair follicles become blocked with oil and dead skin cells, sometimes with inflammation. It can cause blackheads, whiteheads, pimples, deeper painful spots and, in some cases, scarring. Acne is not caused by poor hygiene.",
    ],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common signs and symptoms",
        blocks: [
          { kind: "bullet", text: "Blackheads and whiteheads." },
          { kind: "bullet", text: "Inflamed papules or pustules." },
          { kind: "bullet", text: "Deeper, painful nodules or cyst-like lesions in more severe acne." },
          { kind: "bullet", text: "Dark marks or scars may remain after spots settle." },
        ],
      },
      {
        heading: "Factors that may contribute",
        blocks: [
          { kind: "bullet", text: "Hormonal changes can increase oil production and contribute to acne." },
          { kind: "bullet", text: "Family history and individual skin biology can play a role." },
          { kind: "bullet", text: "Some medicines and certain skin or hair products may aggravate acne." },
          { kind: "bullet", text: "Picking, squeezing or harsh scrubbing can increase inflammation and the risk of scarring." },
        ],
      },
      {
        heading: "Skin-care and medical assessment",
        blocks: [
          { kind: "bullet", text: "A clinician assesses the type, severity, duration and impact of acne and asks about medicines and skin-care products." },
          { kind: "bullet", text: "Use a gentle cleanser and non-comedogenic moisturiser or sunscreen where suitable." },
          { kind: "bullet", text: "Avoid squeezing spots and avoid abrasive scrubs or frequent harsh cleansing." },
          { kind: "bullet", text: "Moderate or severe acne, painful nodules, scarring or significant emotional distress warrant medical assessment; prescription treatments may be needed." },
        ],
      },
      {
        heading: "When to seek medical attention",
        blocks: [
          { kind: "paragraph", text: "Seek medical assessment for deep painful lesions, scarring, sudden severe onset, or substantial emotional distress. Do not delay care for a rapidly spreading skin infection or fever." },
        ],
      },
    ],
    faqs: [
      { q: "Is acne caused by not washing the face?", a: "No. Acne is not simply a hygiene problem. Excessive washing and scrubbing can irritate the skin and make symptoms worse." },
      { q: "Does eating oily food always cause acne?", a: "There is no single food that causes acne in everyone. Dietary patterns may affect some people, but avoid extreme restrictions and seek individual advice." },
      { q: "Can I squeeze pimples to make them go away faster?", a: "It is best not to squeeze or pick spots because this can worsen inflammation and increase the risk of infection, dark marks and scars." },
      { q: "When should I see a dermatologist for acne?", a: "Seek assessment for deep or painful acne, scarring, persistent acne, sudden severe changes or acne affecting your emotional wellbeing." },
      { q: "Can Ayurveda guarantee acne clearance?", a: "No treatment outcome can be guaranteed. Any Ayurvedic approach should be individually assessed and must not delay appropriate medical treatment." },
    ],
    relatedConditions: ["skin-health", "eczema", "hair-womens-health"],
    ctaTitle: "Book a Consultation",
    ctaParagraphs: ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."],
  },
  {
    slug: "hair-scalp-conditions",
    name: "Hair & Scalp Conditions",
    icon: "sparkles",
    h1: "Hair & Scalp Conditions",
    seoTitle: "Hair Fall & Scalp Care Consultation in Hyderabad | BBETTER Ayurveda",
    seoDescription: "Explore common causes of hair shedding, thinning and scalp concerns. Book an individual hair and scalp consultation at BBETTER Ayurveda.",
    intro: "Hair shedding, thinning and scalp symptoms can have many causes. Common concerns include dandruff, scalp irritation, temporary increased shedding and gradual pattern hair loss. The right approach depends on the pattern, duration, scalp examination, health history and possible contributing factors. A single remedy is not suitable for every type of hair concern.",
    body: [
      "Hair shedding, thinning and scalp symptoms can have many causes. Common concerns include dandruff, scalp irritation, temporary increased shedding and gradual pattern hair loss. The right approach depends on the pattern, duration, scalp examination, health history and possible contributing factors. A single remedy is not suitable for every type of hair concern.",
    ],
    conditions: [],
    approach: [],
    relatedTherapies: [],
    sections: [
      {
        heading: "Common hair and scalp concerns",
        blocks: [
          { kind: "bullet", text: "Dandruff or flaking, sometimes with itching." },
          { kind: "bullet", text: "Scalp dryness, irritation or redness." },
          { kind: "bullet", text: "Increased hair shedding or gradual hair thinning." },
          { kind: "bullet", text: "Patchy hair loss or changes in hair density." },
          { kind: "bullet", text: "Hair breakage, which is different from hair shedding from the root." },
        ],
      },
      {
        heading: "Possible contributing factors",
        blocks: [
          { kind: "bullet", text: "Recent illness, major stress, childbirth, surgery or rapid weight change may be followed by temporary increased shedding." },
          { kind: "bullet", text: "Iron deficiency, thyroid conditions, hormonal changes, nutritional issues and some medicines may contribute to hair loss." },
          { kind: "bullet", text: "Genetic pattern hair loss is common and tends to develop gradually." },
          { kind: "bullet", text: "Scalp conditions such as dermatitis, psoriasis or fungal infection may affect the scalp and hair." },
        ],
      },
      {
        heading: "Assessment and care",
        blocks: [
          { kind: "bullet", text: "A clinician reviews the pattern and timeline, family history, diet, medicines and scalp symptoms; examination and selected blood tests may be appropriate." },
          { kind: "bullet", text: "Avoid tight hairstyles, harsh chemical treatments and excessive heat if they contribute to breakage or traction." },
          { kind: "bullet", text: "Use a gentle shampoo suited to your scalp; dandruff may need a specific medicated shampoo recommended by a clinician or pharmacist." },
          { kind: "bullet", text: "Do not start high-dose supplements or restrictive diets without identifying a need. Sudden, patchy, scarring or inflamed hair loss needs medical assessment." },
        ],
      },
      {
        heading: "When to seek medical attention",
        blocks: [
          { kind: "paragraph", text: "Arrange prompt medical assessment for sudden patchy hair loss, scalp scarring, severe pain, pus, marked redness or swelling, or hair loss accompanied by other new symptoms." },
        ],
      },
    ],
    faqs: [
      { q: "Is daily hair shedding always a sign of disease?", a: "Not necessarily. Some daily shedding is normal, but a clear increase, persistent thinning or patchy loss should be assessed." },
      { q: "Can one oil or shampoo stop every type of hair fall?", a: "No. Hair loss has different causes, and a product that helps one scalp concern may not address another cause." },
      { q: "Can stress cause hair shedding?", a: "Significant physical or emotional stress can be followed by temporary increased shedding in some people. A clinician can assess other possible causes too." },
      { q: "When should I seek medical advice for hair loss?", a: "Seek assessment for sudden or patchy loss, scalp pain or inflammation, scarring, rapid progression, or hair loss with other symptoms." },
      { q: "Should I take supplements for hair growth?", a: "Only when appropriate. Excess amounts of some vitamins or minerals can be harmful, and supplements do not help every cause of hair loss." },
    ],
    relatedConditions: ["skin-health", "psoriasis", "hair-womens-health"],
    ctaTitle: "Book a Consultation",
    ctaParagraphs: ["Consultations are available at our Kukatpally and Nallagandla clinics in Hyderabad."],
  },
];

export const getSkinHealthPage = (slug: string) => SKIN_HEALTH_PAGES.find((page) => page.slug === slug);
