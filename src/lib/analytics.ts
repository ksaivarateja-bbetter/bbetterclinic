/**
 * Privacy-safe analytics. Only event names and non-identifying context
 * (branch id, doctor id, page location) are ever sent. Never pass patient
 * names, phone numbers, health concerns or messages here.
 */

export type AnalyticsEvent =
  | "appointment_form_view"
  | "appointment_form_submit"
  | "appointment_request_success"
  | "click_to_call"
  | "click_whatsapp"
  | "branch_selected"
  | "doctor_selected"
  | "get_directions";

type SafeParams = {
  branch?: string;
  doctor?: string;
  location?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: AnalyticsEvent, params: SafeParams = {}) {
  if (typeof window === "undefined") return;
  const clean: SafeParams = {};
  if (params.branch) clean.branch = params.branch;
  if (params.doctor) clean.doctor = params.doctor;
  if (params.location) clean.location = params.location;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...clean });
  if (typeof window.gtag === "function") {
    window.gtag("event", event, clean);
  }
}
