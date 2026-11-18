import { createServerFn } from "@tanstack/react-start";
import { buildAppointmentSchema, normalizeIndianMobile, TIME_SLOTS } from "@/lib/appointment";
import { getBranch } from "@/config/site";

export type SubmitAppointmentResult =
  | { ok: true; leadId: string }
  | { ok: false; code: "validation" | "not_configured" | "upstream"; error: string; fieldErrors?: Record<string, string> };

function makeLeadId(now: Date) {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000).toISOString();
  const stamp = ist.slice(0, 10).replace(/-/g, "");
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const rand = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `BBA-${stamp}-${rand}`;
}

function formatIST(now: Date) {
  // "2026-11-02 16:12:05 IST" — consistent, sortable format for the sheet
  const iso = new Date(now.getTime() + 5.5 * 3600 * 1000).toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 19)} IST`;
}

export const submitAppointment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input as Record<string, unknown>)
  .handler(async ({ data }): Promise<SubmitAppointmentResult> => {
    const parsed = buildAppointmentSchema().safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return { ok: false, code: "validation", error: "Please check the highlighted fields.", fieldErrors };
    }

    const endpoint = process.env["APPS_SCRIPT_URL"];
    const secret = process.env["APPS_SCRIPT_SECRET"];
    if (!endpoint || !secret) {
      console.error("[appointment] APPS_SCRIPT_URL / APPS_SCRIPT_SECRET not configured");
      return {
        ok: false,
        code: "not_configured",
        error:
          "Online booking is temporarily unavailable. Please call or WhatsApp us and our team will book your consultation.",
      };
    }

    const v = parsed.data;
    const now = new Date();
    const leadId = makeLeadId(now);
    const payload = {
      secret,
      submissionId: v.submissionId,
      leadId,
      submittedAt: formatIST(now),
      patientName: v.patientName,
      mobile: normalizeIndianMobile(v.mobile),
      branch: getBranch(v.branch)?.shortName ?? v.branch,
      doctor: "", // Preserve the existing Sheet column without selecting a doctor.
      date: v.date,
      time: TIME_SLOTS.find((s) => s.value === v.time)?.label ?? v.time,
      concern: v.concern ?? "",
      language: v.language ?? "",
      message: v.message ?? "",
      status: "New",
    };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow",
      });
      const text = await res.text();
      let body: { ok?: boolean; leadId?: string; duplicate?: boolean; error?: string } = {};
      try {
        body = JSON.parse(text);
      } catch {
        console.error("[appointment] Non-JSON response from Apps Script", res.status, text.slice(0, 300));
      }
      if (res.ok && body.ok) {
        return { ok: true, leadId: body.leadId ?? leadId };
      }
      console.error("[appointment] Apps Script rejected lead", res.status, body.error);
    } catch (err) {
      console.error("[appointment] Failed to reach Apps Script", err);
    }
    return {
      ok: false,
      code: "upstream",
      error:
        "We couldn't save your request just now. Please try again in a moment, or call / WhatsApp us directly.",
    };
  });
