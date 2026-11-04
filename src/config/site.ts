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
  mapsEmbedQuery: string;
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
    mapsEmbedQuery: "MIG 531-II Road Number 1 Kukatpally Housing Board Colony Hyderabad 500072",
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
    mapsEmbedQuery: "2nd Floor Plot No 4C Huda Layout Nallagandla Hyderabad",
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
  /** Real clinic-supplied photo URL. Leave undefined until the clinic provides it. */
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
  },
  {
    id: "dr-deepa",
    name: "Dr. Deepa",
    firstName: "Deepa",
    qualification: "MD Ayurveda",
    experienceYears: 9,
    experienceLabel: "9+ Years",
    branchId: "kukatpally",
  },
  {
    id: "dr-gayatri",
    name: "Dr. Gayatri",
    firstName: "Gayatri",
    qualification: "MD Ayurveda",
    experienceYears: 13,
    experienceLabel: "13+ Years",
    branchId: "nallagandla",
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
