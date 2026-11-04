/**
 * Integration configuration.
 *
 * Google Sheets (appointment leads)
 * ---------------------------------
 * The appointment form posts to a server function, which forwards the lead to a
 * Google Apps Script web app. The endpoint and shared secret are SERVER-SIDE
 * secrets and are never shipped to the browser:
 *   - APPS_SCRIPT_URL     → the Apps Script "Web app" deployment URL (ends in /exec)
 *   - APPS_SCRIPT_SECRET  → any long random string; must match SHARED_SECRET in the script
 * The Apps Script source lives in docs/google-apps-script.gs.
 *
 * Analytics (public IDs, safe in the browser)
 * -------------------------------------------
 *   - VITE_GTM_ID                 e.g. "GTM-XXXXXXX"  (leave empty to disable)
 *   - VITE_GA4_ID                 e.g. "G-XXXXXXXXXX" (used only when GTM is not set)
 *   - VITE_GSC_VERIFICATION       Google Search Console HTML-tag verification token
 */

export const ANALYTICS = {
  gtmId: (import.meta.env['VITE_GTM_ID'] as string | undefined) ?? "",
  ga4Id: (import.meta.env['VITE_GA4_ID'] as string | undefined) ?? "",
  searchConsoleVerification: (import.meta.env['VITE_GSC_VERIFICATION'] as string | undefined) ?? "",
};

export const LEADS_SHEET_NAME = "BBETTER Ayurveda – Appointment Leads";
