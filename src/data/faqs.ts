import { SITE } from "@/config/site";

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Ayurveda?",
    a: "Ayurveda is a traditional system of medicine from India that looks at health as a balance of body, mind, diet and lifestyle. At BBETTER Ayurveda, care is provided by MD Ayurveda-qualified doctors after an individual consultation.",
  },
  {
    q: "How can I book an appointment?",
    a: `Use the Book Appointment form on this website, call us on ${SITE.phoneDisplay}, or message us on WhatsApp. Online requests are not instant bookings — our team will contact you to confirm your consultation.`,
  },
  {
    q: "Which doctors are available at BBETTER Ayurveda?",
    a: "Dr. Madhuri (MD Ayurveda, 9+ years) and Dr. Deepa (MD Ayurveda, 9+ years) consult at our Kukatpally branch. Dr. Gayatri (MD Ayurveda, 13+ years) consults at our Nallagandla branch.",
  },
  {
    q: "What are your clinic timings?",
    a: `Both branches are open from ${SITE.timings}.`,
  },
  {
    q: "What Ayurvedic therapies are available?",
    a: "We offer traditional therapies including Panchakarma, Abhyanga, Janu Basti, Kati Basti, Shirodhara, Nasya, Virechana and Basti. Each therapy is recommended only after a doctor's assessment.",
  },
  {
    q: "Do I need an appointment before visiting?",
    a: "We recommend booking in advance so the doctor of your choice is available. Please call us before visiting if you'd like to check same-day availability.",
  },
  {
    q: "How do I know which therapy is suitable for me?",
    a: "Your doctor will decide after understanding your health concern, medical history and current medicines. Some therapies are not suitable for everyone and require professional supervision.",
  },
  {
    q: "Do you provide consultations in Telugu?",
    a: "Yes. Consultations are available in Telugu.",
  },
  {
    q: "Do you provide consultations in English and Hindi?",
    a: "Yes. Consultations are also available in English and Hindi.",
  },
  {
    q: "Are both branches open every day?",
    // TODO(clinic): confirm days of operation (Sundays / public holidays) before publishing.
    a: `Both branches are open ${SITE.timings}. For the days each branch is open, including Sundays and public holidays, please call us on ${SITE.phoneDisplay} before your visit.`,
  },
];
