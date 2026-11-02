import { z } from "zod";
import { BRANCHES, DOCTORS, SITE, type BranchId, type DoctorId } from "@/config/site";

/** 30-minute slots within clinic hours (last slot starts 30 min before closing). */
export const TIME_SLOTS: { value: string; label: string }[] = (() => {
  const slots: { value: string; label: string }[] = [];
  const [oh] = SITE.openTime.split(":").map(Number);
  const [ch] = SITE.closeTime.split(":").map(Number);
  for (let h = oh; h < ch; h++) {
    for (const m of [0, 30]) {
      const value = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      const h12 = h % 12 === 0 ? 12 : h % 12;
      const label = `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
      slots.push({ value, label });
    }
  }
  return slots;
})();

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Current date (YYYY-MM-DD) and time (HH:MM) in India Standard Time. */
export function nowInIST(now: Date = new Date()) {
  const iso = new Date(now.getTime() + IST_OFFSET_MS).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/** Slots still bookable for a given date (filters out past times for today). */
export function availableSlots(date: string, now: Date = new Date()) {
  const ist = nowInIST(now);
  if (!date || date > ist.date) return TIME_SLOTS;
  if (date < ist.date) return [];
  return TIME_SLOTS.filter((s) => s.value > ist.time);
}

/** Accepts 10-digit Indian mobiles starting 6–9, with optional +91 / 91 / 0 prefix. */
export function normalizeIndianMobile(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

export const LANGUAGES = SITE.languages;

export function doctorBelongsToBranch(doctorId: string, branchId: string) {
  return DOCTORS.some((d) => d.id === doctorId && d.branchId === branchId);
}

const branchIds = BRANCHES.map((b) => b.id) as [BranchId, ...BranchId[]];
const doctorIds = DOCTORS.map((d) => d.id) as [DoctorId, ...DoctorId[]];

export function buildAppointmentSchema(now: () => Date = () => new Date()) {
  return z
    .object({
      submissionId: z.string().trim().min(8).max(64),
      patientName: z
        .string()
        .trim()
        .min(2, "Please enter the patient's name")
        .max(100, "Name must be under 100 characters")
        .regex(/^[\p{L} .'-]+$/u, "Please use letters only"),
      mobile: z
        .string()
        .trim()
        .min(1, "Please enter a mobile number")
        .refine((v) => normalizeIndianMobile(v) !== null, "Enter a valid 10-digit Indian mobile number"),
      branch: z.enum(branchIds, { errorMap: () => ({ message: "Please select a branch" }) }),
      doctor: z.enum(doctorIds, { errorMap: () => ({ message: "Please select a doctor" }) }),
      date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date"),
      time: z
        .string()
        .refine((v) => TIME_SLOTS.some((s) => s.value === v), "Please choose a preferred time"),
      concern: z.string().trim().max(200, "Please keep this under 200 characters").optional().default(""),
      language: z.enum(LANGUAGES as unknown as [string, ...string[]]).optional().or(z.literal("")).default(""),
      message: z.string().trim().max(1000, "Please keep this under 1000 characters").optional().default(""),
    })
    .superRefine((v, ctx) => {
      if (!doctorBelongsToBranch(v.doctor, v.branch)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["doctor"],
          message: "This doctor is not available at the selected branch",
        });
      }
      const ist = nowInIST(now());
      if (v.date < ist.date) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["date"], message: "Please choose today or a future date" });
      } else if (v.date === ist.date && v.time <= ist.time) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["time"], message: "This time has already passed today" });
      }
    });
}

export type AppointmentInput = z.input<ReturnType<typeof buildAppointmentSchema>>;
export type AppointmentData = z.output<ReturnType<typeof buildAppointmentSchema>>;

export const SUCCESS_MESSAGE =
  "Thank you! Your appointment request has been received. Our clinic team will contact you to confirm your consultation.";
