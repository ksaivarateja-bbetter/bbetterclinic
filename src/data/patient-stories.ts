export const PATIENT_STORIES = [
  { id: "f0z3tu4XgZ4", thumbnail: "/images/patient-stories/patient-story-f0z3tu4XgZ4.jpg" },
  { id: "LGNqmBk5tkY", thumbnail: "/images/patient-stories/patient-story-LGNqmBk5tkY.jpg" },
  { id: "WzWEmIfNtdU", thumbnail: "/images/patient-stories/patient-story-WzWEmIfNtdU.jpg" },
  { id: "NRRS3crnAUM", thumbnail: "/images/patient-stories/patient-story-NRRS3crnAUM.jpg" },
] as const;

export const MORE_PATIENT_STORIES_URL = "https://www.youtube.com/@BBETTERAYURVEDACLINICS/shorts";
export const patientStoryEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;