import story01 from "@/assets/patient-story-f0z3tu4XgZ4.jpg.asset.json";
import story02 from "@/assets/patient-story-LGNqmBk5tkY.jpg.asset.json";
import story03 from "@/assets/patient-story-WzWEmIfNtdU.jpg.asset.json";
import story04 from "@/assets/patient-story-NRRS3crnAUM.jpg.asset.json";

export const PATIENT_STORIES = [
  { id: "f0z3tu4XgZ4", thumbnail: story01.url },
  { id: "LGNqmBk5tkY", thumbnail: story02.url },
  { id: "WzWEmIfNtdU", thumbnail: story03.url },
  { id: "NRRS3crnAUM", thumbnail: story04.url },
] as const;

export const MORE_PATIENT_STORIES_URL = "https://www.youtube.com/@BBETTERAYURVEDACLINICS/shorts";
export const patientStoryEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;