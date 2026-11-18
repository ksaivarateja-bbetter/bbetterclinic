import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

const script = readFileSync(resolve(process.cwd(), "docs/google-apps-script.gs"), "utf8");

function submit(branch: string, doctor?: string) {
  const rows: unknown[][] = [];
  const sheet = { appendRow: (row: unknown[]) => rows.push(row), getLastRow: () => 1 };
  const context = {
    LockService: { getScriptLock: () => ({ waitLock: vi.fn(), releaseLock: vi.fn() }) },
    CacheService: { getScriptCache: () => ({ get: () => null, put: vi.fn() }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet }) },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput: (text: string) => ({ setMimeType: () => JSON.parse(text) }),
    },
    input: {
      secret: "REPLACE_WITH_THE_SAME_SECRET_AS_THE_WEBSITE",
      submissionId: "script-test-123",
      leadId: "BBA-TEST",
      submittedAt: "2026-11-18 12:00:00 IST",
      patientName: "Integration Test",
      mobile: "+919876543210",
      branch,
      doctor,
      date: "2026-11-19",
      time: "10:00 AM",
      concern: "Test only",
      language: "English",
      message: "Test appointment",
    },
  };
  const response = runInNewContext(
    `${script}\ndoPost({ postData: { contents: JSON.stringify(input) } });`,
    context,
  );
  const headers = runInNewContext(`${script}\nHEADERS;`, {});
  return { response, rows, headers };
}

describe("Apps Script appointments without doctors", () => {
  it.each(["Kukatpally", "Nallagandla"])("writes %s lead with a blank sixth column", (branch) => {
    const { response, rows, headers } = submit(branch);
    expect(response).toEqual({ ok: true, leadId: "BBA-TEST" });
    expect(headers).toEqual([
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
    ]);
    expect(rows).toEqual([
      [
        "BBA-TEST",
        "2026-11-18 12:00:00 IST",
        "Integration Test",
        "'+919876543210",
        branch,
        "",
        "2026-11-19",
        "10:00 AM",
        "Test only",
        "English",
        "Test appointment",
        "New",
      ],
    ]);
  });
  it("keeps Doctor blank even if an older client sends a selection", () => {
    expect(submit("Kukatpally", "Dr. Madhuri").rows[0]?.[5]).toBe("");
  });
  it("still rejects invalid branches", () => {
    const { response, rows } = submit("Unknown");
    expect(response).toEqual({ ok: false, error: "invalid branch" });
    expect(rows).toHaveLength(0);
  });
});
