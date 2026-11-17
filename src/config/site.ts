/**
 * Single source of truth for clinic details. Edit here to update the whole site.
 */

export const SITE = {
  name: "BBETTER Ayurveda",
  category: "Ayurvedic Healthcare Clinic",
  city: "Hyderabad",
  region: "Telangana",
  country: "IN",
  /**
   * Public website address, e.g. "https://www.bbetterayurveda.com" (no trailing slash).
   * Used for canonical URLs and structured data. Leave empty until the domain is confirmed.
   */
  url: (import.meta.env['VITE_SITE_URL'] as string | undefined)?.replace(/\/$/, "") ?? "",
  phoneDisplay: "+91 92475 34449",
  phoneE164: "+919247534449",
  telHref: "tel:+919247534449",
  whatsappNumber: "919247534449",
  whatsappMessage:
    "Hello BBETTER Ayurveda, I would like to know more about your Ayurvedic consultations and therapies. Please share the appointment details.",
  timings: "9:00 AM – 8:00 PM",
  openTime: "09:00",
  closeTime: "20:00",
  languages: ["Telugu", "English", "Hindi"] as const,
} as const;

export const whatsappHref = (message: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export type BranchId = "kukatpally" | "nallagandla";
export type DoctorId = "dr-madhuri" | "dr-deepa" | "dr-gayatri";

export interface Branch {
  id: BranchId;
  name: string;
  shortName: string;
  addressLines: string[];
  addressFull: string;
  locality: string;
  postalCode?: string;
  mapsUrl: string;
  /** Listing link used only by the Google Reviews section. */
  googleReviewsMapsUrl: string;
  mapsEmbedQuery: string;
  /** Exact Google Maps embed URL for this branch's listing. */
  mapEmbedSrc: string;
  /** Original clinic-supplied exterior photograph served from the public directory. */
  photo: string;
  photoAlt: string;
  doctorIds: DoctorId[];
}

export const BRANCHES: Branch[] = [
  {
    id: "kukatpally",
    name: "Kukatpally Branch",
    shortName: "Kukatpally",
    addressLines: [
      "MIG 531-II, Rd Number 1,",
      "Kukatpally Housing Board Colony,",
      "Kukatpally, Hyderabad, Telangana 500072",
    ],
    addressFull:
      "MIG 531-II, Rd Number 1, Kukatpally Housing Board Colony, Kukatpally, Hyderabad, Telangana 500072",
    locality: "Kukatpally",
    postalCode: "500072",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MIG+531-II+Road+Number+1+Kukatpally+Housing+Board+Colony+Hyderabad+500072",
    googleReviewsMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJdxc2FBeRyjsR-1iPjV6tKBI",
    mapsEmbedQuery: "MIG 531-II Road Number 1 Kukatpally Housing Board Colony Hyderabad 500072",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.445472153766!2d78.39675847660685!3d17.486235799946897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb910017e33677%3A0x125be56d8d8f58fb!2sBBETTER%20Ayurveda%20Clinic!5e0!3m2!1sen!2sin!4v1793770458372!5m2!1sen!2sin",
    photo: "/images/clinic/kukatpally-clinic.png",
    photoAlt: "BBETTER Ayurveda Kukatpally clinic entrance and signboard",
    doctorIds: ["dr-madhuri", "dr-deepa"],
  },
  {
    id: "nallagandla",
    name: "Nallagandla Branch",
    shortName: "Nallagandla",
    addressLines: ["2nd Floor, Plot No. 4C,", "Huda Layout, Nallagandla,", "Hyderabad, Telangana"],
    addressFull: "2nd Floor, Plot No. 4C, Huda Layout, Nallagandla, Hyderabad, Telangana",
    locality: "Nallagandla",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=2nd+Floor+Plot+No+4C+Huda+Layout+Nallagandla+Hyderabad",
    googleReviewsMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJd_YMnjmTyzsRoKJqvKpe5EA",
    mapsEmbedQuery: "2nd Floor Plot No 4C Huda Layout Nallagandla Hyderabad",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.8365179703037!2d78.3044653766069!3d17.467537100488883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb939c108ff637%3A0x409e5bcaf2b6a29a!2sBBETTER%20AYURVEDA%20CLINIC%20%7C%20NALLAGANDLA!5e0!3m2!1sen!2sin!4v1793770492944!5m2!1sen!2sin",
    photo: "/images/clinic/nallagandla-clinic.png",
    photoAlt: "BBETTER Ayurveda Nallagandla clinic signboard on the building",
    doctorIds: ["dr-gayatri"],
  },
];

export interface Doctor {
  id: DoctorId;
  name: string;
  firstName: string;
  qualification: string;
  experienceYears: number;
  experienceLabel: string;
  branchId: BranchId;
  /** Original clinic-supplied photograph served from the public directory. */
  photo?: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: "dr-madhuri",
    name: "Dr. Madhuri",
    firstName: "Madhuri",
    qualification: "MD Ayurveda",
    experienceYears: 9,
    experienceLabel: "9+ Years",
    branchId: "kukatpally",
    photo: "/images/doctors/dr-madhuri.png",
  },
  {
    id: "dr-deepa",
    name: "Dr. Deepa",
    firstName: "Deepa",
    qualification: "MD Ayurveda",
    experienceYears: 9,
    experienceLabel: "9+ Years",
    branchId: "kukatpally",
    photo: "/images/doctors/dr-deepa.png",
  },
  {
    id: "dr-gayatri",
    name: "Dr. Gayatri",
    firstName: "Gayatri",
    qualification: "MD Ayurveda",
    experienceYears: 13,
    experienceLabel: "13+ Years",
    branchId: "nallagandla",
    photo: "/images/doctors/dr-gayatri.png",
  },
];

export const getBranch = (id: string) => BRANCHES.find((b) => b.id === id);
export const getDoctor = (id: string) => DOCTORS.find((d) => d.id === id);
export const doctorsForBranch = (id: string) => DOCTORS.filter((d) => d.branchId === id);

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/our-doctors", label: "Our Doctors" },
  { to: "/treatments", label: "Treatments" },
  { to: "/therapies", label: "Therapies" },
  { to: "/our-clinics", label: "Our Clinics" },
  { to: "/blog", label: "Health Blog" },
  { to: "/contact-us", label: "Contact Us" },
] as const;
