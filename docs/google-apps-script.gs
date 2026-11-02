/**
 * BBETTER Ayurveda – Appointment Leads (Google Apps Script web app)
 *
 * SETUP
 * 1. Create a Google Sheet named "BBETTER Ayurveda – Appointment Leads".
 * 2. Extensions → Apps Script. Paste this whole file, replacing any code.
 * 3. Set SHARED_SECRET below to a long random string (same value as the
 *    website's APPS_SCRIPT_SECRET).
 * 4. Deploy → New deployment → type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Copy the Web app URL (ends with /exec) → website's APPS_SCRIPT_URL.
 * 5. After any code change: Deploy → Manage deployments → Edit → New version.
 */

const SHARED_SECRET = "REPLACE_WITH_THE_SAME_SECRET_AS_THE_WEBSITE";
const SHEET_TAB = "Leads";
const HEADERS = [
  "Lead ID",
  "Submission Date & Time",
  "Patient Name",
  "Mobile Number",
  "Branch",
  "Doctor",
  "Preferred Appointment Date",
  "Preferred Appointment Time",
  "Health Concern",
  "Preferred Language",
  "Additional Message",
  "Lead Status",
];
const BRANCH_DOCTORS = {
  Kukatpally: ["Dr. Madhuri", "Dr. Deepa"],
  Nallagandla: ["Dr. Gayatri"],
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (data.secret !== SHARED_SECRET) return json_({ ok: false, error: "unauthorized" });

    const err = validate_(data);
    if (err) return json_({ ok: false, error: err });

    // Duplicate protection: the same form submission is only ever written once.
    const cache = CacheService.getScriptCache();
    const dupKey = "sub_" + data.submissionId;
    const existing = cache.get(dupKey);
    if (existing) return json_({ ok: true, leadId: existing, duplicate: true });

    const sheet = getSheet_();
    sheet.appendRow([
      data.leadId,
      data.submittedAt,
      clean_(data.patientName),
      "'" + data.mobile, // keep the leading + as text
      data.branch,
      data.doctor,
      data.date,
      data.time,
      clean_(data.concern),
      data.language || "",
      clean_(data.message),
      "New",
    ]);
    cache.put(dupKey, data.leadId, 21600); // 6 hours

    return json_({ ok: true, leadId: data.leadId });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, service: "BBETTER Ayurveda appointment leads" });
}

function validate_(d) {
  if (!d.submissionId || !d.leadId || !d.submittedAt) return "missing ids";
  if (!d.patientName || String(d.patientName).length > 100) return "invalid name";
  if (!/^\+91[6-9]\d{9}$/.test(d.mobile || "")) return "invalid mobile";
  if (!BRANCH_DOCTORS[d.branch]) return "invalid branch";
  if (BRANCH_DOCTORS[d.branch].indexOf(d.doctor) === -1) return "doctor not at branch";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date || "")) return "invalid date";
  if (!d.time) return "invalid time";
  return null;
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_TAB);
  if (!sheet) sheet = ss.insertSheet(SHEET_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

// Prevent spreadsheet formula injection from free-text fields.
function clean_(v) {
  const s = String(v || "").slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
