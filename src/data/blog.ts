import hero from "@/assets/hero-ayurveda.jpg";
import desk from "@/assets/consultation-desk.jpg";
import panchakarma from "@/assets/therapy-panchakarma.jpg";
import januBasti from "@/assets/therapy-janu-basti.jpg";
import katiBasti from "@/assets/therapy-kati-basti.jpg";
import abhyanga from "@/assets/therapy-abhyanga.jpg";
import shirodhara from "@/assets/therapy-shirodhara.jpg";
import virechana from "@/assets/therapy-virechana.jpg";
import nasya from "@/assets/therapy-nasya.jpg";

export interface BlogBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  publishedAt: string; // ISO date
  readMinutes: number;
  author: string;
  /** Name of the reviewing doctor once the article has been medically reviewed. */
  medicalReviewer?: string;
  blocks: BlogBlock[];
  relatedTherapy?: string;
}

const AUTHOR = "BBETTER Ayurveda Editorial Team";
const DATE = "2026-11-02";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "understanding-ayurveda-and-traditional-healthcare",
    title: "Understanding Ayurveda and Traditional Healthcare",
    excerpt: "An introduction to the core ideas of Ayurveda — doshas, digestion and daily routine — and how it is practised today.",
    image: hero,
    imageAlt: "Brass bowl of herbal oil with neem, tulsi and turmeric on a stone surface",
    category: "Ayurveda Basics",
    publishedAt: DATE,
    readMinutes: 5,
    author: AUTHOR,
    blocks: [
      {
        paragraphs: [
          "Ayurveda is a traditional system of medicine that originated in India. Its name combines two Sanskrit words — ayus (life) and veda (knowledge) — and it focuses on the individual as a whole: body, mind, habits and environment.",
        ],
      },
      {
        heading: "The three doshas",
        paragraphs: [
          "Ayurveda describes three functional principles — Vata, Pitta and Kapha — that are present in everyone in different proportions. Your natural balance is called Prakriti. An Ayurvedic doctor considers this balance, along with your current state, when making recommendations.",
        ],
      },
      {
        heading: "Digestion and daily routine",
        paragraphs: [
          "Digestive strength (Agni), regular routines, sleep and seasonal habits are central themes in Ayurveda. Much Ayurvedic advice concerns what, when and how to eat, and how to structure the day.",
        ],
      },
      {
        heading: "Ayurveda today",
        paragraphs: [
          "In India, Ayurveda is a recognised system of medicine, and doctors complete formal training such as BAMS and MD (Ayurveda). Ayurvedic care can be used alongside conventional medicine — but it is not a substitute for emergency or necessary medical treatment.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-during-an-ayurvedic-consultation",
    title: "What Happens During an Ayurvedic Consultation?",
    excerpt: "From history-taking to pulse assessment, here's what to expect when you meet an Ayurvedic doctor.",
    image: desk,
    imageAlt: "Ayurvedic consultation desk with a pulse cushion, notebook and herbs",
    category: "Your Visit",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    blocks: [
      {
        paragraphs: [
          "An Ayurvedic consultation is a conversation as much as an examination. The doctor aims to understand you, not only your symptoms.",
        ],
      },
      {
        heading: "What the doctor may ask",
        list: [
          "Your main concern, how long you've had it and what makes it better or worse",
          "Your diet, appetite, digestion, sleep and energy levels",
          "Your medical history, current medicines and any reports",
          "Your work, routine and stress levels",
        ],
      },
      {
        heading: "Examination",
        paragraphs: [
          "Traditional methods such as pulse assessment (Nadi Pariksha) and observation of the tongue, skin and eyes may be used, along with a general physical examination where relevant.",
        ],
      },
      {
        heading: "Recommendations",
        paragraphs: [
          "Recommendations are individual. They may include diet and routine guidance, medicines, and — only if suitable — therapies. Your doctor will explain the plan and when to follow up.",
        ],
      },
    ],
  },
  {
    slug: "understanding-panchakarma",
    title: "Understanding Panchakarma",
    excerpt: "What Panchakarma is, how a programme is structured, and why it always begins with an individual assessment.",
    image: panchakarma,
    imageAlt: "Traditional Panchakarma treatment room with a wooden therapy table",
    category: "Therapies",
    publishedAt: DATE,
    readMinutes: 5,
    author: AUTHOR,
    relatedTherapy: "panchakarma",
    blocks: [
      {
        paragraphs: [
          "Panchakarma — 'five actions' — refers to a group of classical Ayurvedic procedures. It is often misunderstood as a spa package; in clinical Ayurveda it is a structured, doctor-led programme.",
        ],
      },
      {
        heading: "Three phases",
        list: [
          "Purvakarma — preparation, such as oleation and fomentation",
          "Pradhanakarma — the main procedure(s) chosen by the doctor",
          "Paschatkarma — gradual return to normal diet and routine",
        ],
      },
      {
        heading: "Is it right for me?",
        paragraphs: [
          "Not everyone needs Panchakarma, and some people should not undergo certain procedures. Age, strength, season, medical history and current medicines all matter. Only your doctor can advise after an assessment.",
        ],
      },
    ],
  },
  {
    slug: "janu-basti-traditional-ayurvedic-knee-therapy",
    title: "Janu Basti: Traditional Ayurvedic Knee Therapy",
    excerpt: "How Janu Basti is performed, who it may be considered for, and important precautions.",
    image: januBasti,
    imageAlt: "Janu Basti with a dough ring holding warm oil around the knee",
    category: "Therapies",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    relatedTherapy: "janu-basti",
    blocks: [
      {
        paragraphs: [
          "Janu Basti is a localised therapy in which warm medicated oil is held over the knee inside a ring of black gram dough.",
        ],
      },
      {
        heading: "How it is done",
        paragraphs: [
          "After consultation, a dough ring is sealed around the knee and warm oil is poured in. The oil is kept warm for a set time, then removed, often followed by gentle massage.",
        ],
      },
      {
        heading: "Precautions",
        list: [
          "Not advised over wounds, infection or acute swelling without assessment",
          "Recent injury or surgery should be discussed with your doctor",
          "Responses vary between individuals",
        ],
      },
    ],
  },
  {
    slug: "understanding-kati-basti",
    title: "Understanding Kati Basti",
    excerpt: "A look at Kati Basti for the lower back — the procedure, background and when to seek urgent care instead.",
    image: katiBasti,
    imageAlt: "Dough ring and warm oil prepared for Kati Basti",
    category: "Therapies",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    relatedTherapy: "kati-basti",
    blocks: [
      {
        paragraphs: [
          "Kati Basti applies warm medicated oil to the lower back using a ring of herbal dough. It is one of several external Basti therapies in Ayurveda.",
        ],
      },
      {
        heading: "When to see a doctor urgently",
        paragraphs: [
          "Back pain with loss of bladder or bowel control, numbness in the groin area, or sudden leg weakness needs urgent conventional medical attention — not a therapy appointment.",
        ],
      },
      {
        heading: "Suitability",
        paragraphs: [
          "Your doctor will consider the cause and duration of your back concern, any scans, and your general health before recommending Kati Basti.",
        ],
      },
    ],
  },
  {
    slug: "traditional-abhyanga-therapy",
    title: "Traditional Abhyanga Therapy",
    excerpt: "Abhyanga is more than a massage. Learn about its place in Ayurvedic routine and clinical practice.",
    image: abhyanga,
    imageAlt: "Warm herbal oils being heated for Abhyanga",
    category: "Therapies",
    publishedAt: DATE,
    readMinutes: 3,
    author: AUTHOR,
    relatedTherapy: "abhyanga",
    blocks: [
      {
        paragraphs: [
          "Abhyanga is the application of warm oil to the body with specific strokes. Ayurvedic texts recommend it as part of daily routine and use it clinically as a preparatory therapy.",
        ],
      },
      {
        heading: "Choosing the oil",
        paragraphs: [
          "Different medicated oils are used depending on the individual and season. At the clinic, the doctor chooses the oil after consultation.",
        ],
      },
      {
        heading: "When to avoid",
        list: ["During fever or acute illness", "Immediately after a heavy meal", "With certain skin conditions, unless advised"],
      },
    ],
  },
  {
    slug: "understanding-shirodhara",
    title: "Understanding Shirodhara",
    excerpt: "The traditional practice of pouring warm oil over the forehead — what happens, and what it is and isn't.",
    image: shirodhara,
    imageAlt: "Shirodhara: warm oil streaming from a brass vessel onto the forehead",
    category: "Therapies",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    relatedTherapy: "shirodhara",
    blocks: [
      {
        paragraphs: [
          "Shirodhara involves a slow, steady stream of warm liquid — usually medicated oil — poured over the forehead. It is widely associated with relaxation.",
        ],
      },
      {
        heading: "What it isn't",
        paragraphs: [
          "Shirodhara is not a replacement for professional care for anxiety, depression or sleep disorders. If you are receiving treatment, please continue it and tell your Ayurvedic doctor.",
        ],
      },
    ],
  },
  {
    slug: "ayurveda-and-daily-lifestyle-practices",
    title: "Ayurveda and Daily Lifestyle Practices",
    excerpt: "Simple Dinacharya ideas — waking, eating and sleeping in rhythm — drawn from traditional Ayurveda.",
    image: nasya,
    imageAlt: "Herbal oils and tulsi leaves on a stone surface",
    category: "Lifestyle",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    blocks: [
      {
        paragraphs: [
          "Dinacharya — daily routine — is one of Ayurveda's most practical ideas. Consistency in waking, eating and sleeping is emphasised throughout the texts.",
        ],
      },
      {
        heading: "Ideas commonly discussed",
        list: [
          "Waking at a regular time and starting the day calmly",
          "Eating the main meal around midday when digestion is considered strongest",
          "Light, early dinners",
          "Regular physical activity suited to your strength",
          "A consistent, screen-free wind-down before sleep",
        ],
      },
      {
        paragraphs: ["Routines should suit your health, work and age. Your doctor can personalise these suggestions."],
      },
    ],
  },
  {
    slug: "understanding-digestive-health",
    title: "Understanding Digestive Health",
    excerpt: "Why Ayurveda places digestion (Agni) at the centre of health, and everyday habits worth discussing with your doctor.",
    image: virechana,
    imageAlt: "Ayurvedic herbs, triphala and a copper cup of herbal decoction",
    category: "Digestive Health",
    publishedAt: DATE,
    readMinutes: 4,
    author: AUTHOR,
    blocks: [
      {
        paragraphs: [
          "Ayurveda describes Agni, the digestive fire, as fundamental to health. Irregular meals, overeating, stress and poor sleep are traditionally seen as factors that disturb it.",
        ],
      },
      {
        heading: "Habits often discussed",
        list: ["Eating at regular times", "Eating freshly cooked, warm food", "Avoiding very late, heavy meals", "Eating mindfully and not in a hurry"],
      },
      {
        heading: "When to see a doctor urgently",
        paragraphs: [
          "Blood in stools or vomit, severe abdominal pain, difficulty swallowing or unexplained weight loss need prompt medical evaluation.",
        ],
      },
    ],
  },
  {
    slug: "preparing-for-your-first-ayurvedic-consultation",
    title: "Preparing for Your First Ayurvedic Consultation",
    excerpt: "A short checklist to help you get the most out of your first visit to BBETTER Ayurveda.",
    image: desk,
    imageAlt: "Consultation desk with notebook and herbs",
    category: "Your Visit",
    publishedAt: DATE,
    readMinutes: 3,
    author: AUTHOR,
    blocks: [
      {
        heading: "Bring with you",
        list: [
          "Recent reports, scans and prescriptions",
          "A list of all current medicines and supplements",
          "Notes on your symptoms — when they started and what affects them",
        ],
      },
      {
        heading: "On the day",
        list: [
          "Arrive a few minutes early",
          "Wear comfortable clothing",
          "Choose Telugu, English or Hindi — whichever you are most comfortable in",
        ],
      },
      {
        paragraphs: ["Please continue any prescribed medicines unless your treating doctor advises otherwise."],
      },
    ],
  },
];

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
