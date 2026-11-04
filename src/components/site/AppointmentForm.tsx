import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { BRANCHES, doctorsForBranch, getDoctor, SITE, type BranchId, type DoctorId } from "@/config/site";
import { availableSlots, buildAppointmentSchema, LANGUAGES, nowInIST, SUCCESS_MESSAGE } from "@/lib/appointment";
import { submitAppointment } from "@/lib/appointment.functions";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CallLink, WhatsAppLink } from "./ContactLinks";

const field =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-[0.95rem] text-foreground shadow-soft outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-destructive";

type Errors = Partial<Record<keyof FormState | "form", string>>;

interface FormState {
  patientName: string;
  mobile: string;
  branch: BranchId | "";
  doctor: DoctorId | "";
  date: string;
  time: string;
  concern: string;
  language: string;
  message: string;
}

function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function AppointmentForm({
  defaultDoctor,
  defaultBranch,
}: {
  defaultDoctor?: DoctorId | undefined;
  defaultBranch?: BranchId | undefined;
}) {
  const initialBranch: BranchId | "" = defaultDoctor ? getDoctor(defaultDoctor)!.branchId : defaultBranch ?? "";
  const initialDoctor: DoctorId | "" = defaultDoctor
    ? defaultDoctor
    : initialBranch && doctorsForBranch(initialBranch).length === 1
      ? doctorsForBranch(initialBranch)[0]!.id
      : "";

  const [form, setForm] = useState<FormState>({
    patientName: "",
    mobile: "",
    branch: initialBranch,
    doctor: initialDoctor,
    date: "",
    time: "",
    concern: "",
    language: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [minDate, setMinDate] = useState("");
  const submissionId = useRef<string>("");
  const inFlight = useRef(false);
  const submit = useServerFn(submitAppointment);

  // Sync when arriving from a doctor/branch link.
  useEffect(() => {
    setForm((f) => ({ ...f, branch: initialBranch, doctor: initialDoctor }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultDoctor, defaultBranch]);

  useEffect(() => {
    submissionId.current = newSubmissionId();
    setMinDate(nowInIST().date);
    trackEvent("appointment_form_view");
  }, []);

  const doctors = form.branch ? doctorsForBranch(form.branch) : [];
  const slots = useMemo(() => (form.date ? availableSlots(form.date) : []), [form.date]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key as keyof Errors]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const onBranch = (value: string) => {
    const b = value as BranchId | "";
    const list = b ? doctorsForBranch(b) : [];
    setForm((f) => ({
      ...f,
      branch: b,
      doctor: list.length === 1 ? list[0]!.id : list.some((d) => d.id === f.doctor) ? f.doctor : "",
    }));
    setErrors((e) => ({ ...e, branch: "", doctor: "" }));
    if (b) trackEvent("branch_selected", { branch: b, location: "appointment_form" });
  };

  const onDoctor = (value: string) => {
    set("doctor", value as DoctorId | "");
    if (value) trackEvent("doctor_selected", { doctor: value, branch: form.branch, location: "appointment_form" });
  };

  const onDate = (value: string) => {
    setForm((f) => ({ ...f, date: value, time: availableSlots(value).some((s) => s.value === f.time) ? f.time : "" }));
    if (errors.date) setErrors((e) => ({ ...e, date: "" }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    setServerError("");

    const payload = { ...form, submissionId: submissionId.current };
    const result = buildAppointmentSchema().safeParse(payload);
    if (!result.success) {
      const fe: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const k = String(issue.path[0]);
        if (!fe[k]) fe[k] = issue.message;
      }
      setErrors(fe as Errors);
      const first = document.querySelector<HTMLElement>(`[name="${Object.keys(fe)[0]}"]`);
      first?.focus();
      return;
    }

    inFlight.current = true;
    setStatus("submitting");
    trackEvent("appointment_form_submit", { branch: form.branch, doctor: form.doctor });
    try {
      const res = await submit({ data: payload });
      if (res.ok) {
        setStatus("success");
        trackEvent("appointment_request_success", { branch: form.branch, doctor: form.doctor });
      } else {
        if (res.fieldErrors) setErrors(res.fieldErrors as Errors);
        setServerError(res.error);
        setStatus("error");
      }
    } catch {
      setServerError("Something went wrong while sending your request. Please try again, or call / WhatsApp us.");
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl bg-card p-8 text-center shadow-card md:p-12">
        <CheckCircle2 className="mx-auto size-14 text-success" aria-hidden />
        <h2 className="mt-5 text-3xl">Request received</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">{SUCCESS_MESSAGE}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CallLink location="form_success" />
          <Button
            variant="ghost"
            onClick={() => {
              submissionId.current = newSubmissionId();
              setForm((f) => ({ ...f, patientName: "", mobile: "", date: "", time: "", concern: "", message: "" }));
              setStatus("idle");
            }}
          >
            Request another appointment
          </Button>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-card p-6 shadow-card md:p-10" aria-busy={submitting}>
      <fieldset disabled={submitting} className="grid gap-5 md:grid-cols-2">
        <legend className="sr-only">Appointment request</legend>

        <Field label="Patient Name" name="patientName" required error={errors.patientName}>
          <input
            id="patientName"
            name="patientName"
            autoComplete="name"
            className={field}
            value={form.patientName}
            onChange={(e) => set("patientName", e.target.value)}
            maxLength={100}
            aria-invalid={!!errors.patientName}
            aria-describedby={errors.patientName ? "patientName-error" : undefined}
            placeholder="Full name"
          />
        </Field>

        <Field label="Mobile Number" name="mobile" required error={errors.mobile}>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">+91</span>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              className={cn(field, "pl-13")}
              value={form.mobile}
              onChange={(e) => set("mobile", e.target.value.replace(/[^\d+\s-]/g, "").slice(0, 16))}
              aria-invalid={!!errors.mobile}
              aria-describedby={errors.mobile ? "mobile-error" : undefined}
              placeholder="98765 43210"
            />
          </div>
        </Field>

        <Field label="Select Branch" name="branch" required error={errors.branch}>
          <select
            id="branch"
            name="branch"
            className={field}
            value={form.branch}
            onChange={(e) => onBranch(e.target.value)}
            aria-invalid={!!errors.branch}
            aria-describedby={errors.branch ? "branch-error" : undefined}
          >
            <option value="">Choose a branch</option>
            {BRANCHES.map((b) => (
              <option key={b.id} value={b.id}>
                {b.shortName}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Select Doctor" name="doctor" required error={errors.doctor}>
          <select
            id="doctor"
            name="doctor"
            className={field}
            value={form.doctor}
            onChange={(e) => onDoctor(e.target.value)}
            disabled={!form.branch}
            aria-invalid={!!errors.doctor}
            aria-describedby={errors.doctor ? "doctor-error" : undefined}
          >
            <option value="">{form.branch ? "Choose a doctor" : "Select a branch first"}</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.qualification}, {d.experienceLabel}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Preferred Appointment Date" name="date" required error={errors.date}>
          <input
            id="date"
            name="date"
            type="date"
            className={field}
            min={minDate || undefined}
            value={form.date}
            onChange={(e) => onDate(e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
        </Field>

        <Field label="Preferred Time" name="time" required error={errors.time}>
          <select
            id="time"
            name="time"
            className={field}
            value={form.time}
            onChange={(e) => set("time", e.target.value)}
            disabled={!form.date}
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "time-error" : undefined}
          >
            <option value="">
              {!form.date ? "Select a date first" : slots.length ? "Choose a time" : "No slots left today — pick another date"}
            </option>
            {slots.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Health Concern" name="concern" optional error={errors.concern}>
          <input
            id="concern"
            name="concern"
            className={field}
            value={form.concern}
            onChange={(e) => set("concern", e.target.value)}
            maxLength={200}
            placeholder="e.g. knee pain, acidity"
          />
        </Field>

        <Field label="Preferred Language" name="language" optional error={errors.language}>
          <select id="language" name="language" className={field} value={form.language} onChange={(e) => set("language", e.target.value)}>
            <option value="">No preference</option>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </Field>

        <div className="md:col-span-2">
          <Field label="Additional Message" name="message" optional error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={4}
              className={cn(field, "resize-y")}
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              maxLength={1000}
              placeholder="Anything you'd like the clinic team to know"
            />
          </Field>
        </div>
      </fieldset>

      {serverError && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
          <div>
            <p>{serverError}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <CallLink location="form_error" size="sm" />
              <WhatsAppLink location="form_error" size="sm" />
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground md:max-w-sm">
          This is an appointment request, not a confirmed booking. Our team will call you on the number provided to
          confirm. Clinic hours: {SITE.timings}.
        </p>
        <Button type="submit" size="lg" disabled={submitting} className="md:min-w-56">
          {submitting ? (
            <>
              <Loader2 className="animate-spin" /> Sending request…
            </>
          ) : (
            "Request Appointment"
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  optional?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="flex items-baseline gap-1.5 text-sm font-semibold text-primary-deep">
        {label}
        {required && (
          <span className="text-destructive" aria-hidden>
            *
          </span>
        )}
        {optional && <span className="text-xs font-normal text-muted-foreground">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
