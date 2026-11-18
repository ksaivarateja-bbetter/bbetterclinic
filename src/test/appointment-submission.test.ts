import { afterEach, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));

import { submitAppointment } from "@/lib/appointment.functions";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("forwards a doctor-free request with an empty Doctor value and returns the sheet acknowledgement", async () => {
  vi.stubEnv("APPS_SCRIPT_URL", "https://script.google.com/macros/s/test/exec");
  vi.stubEnv("APPS_SCRIPT_SECRET", "unit-test-only");
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify({ ok: true, leadId: "BBA-TEST-ACK" })));
  vi.stubGlobal("fetch", fetchMock);
  const response = await submitAppointment({
    data: {
      submissionId: "doctorless-test-123",
      patientName: "Integration Test",
      mobile: "9999999999",
      branch: "kukatpally",
      date: "2099-01-01",
      time: "10:00",
    },
  });
  expect(response).toEqual({ ok: true, leadId: "BBA-TEST-ACK" });
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const options = fetchMock.mock.calls[0]?.[1];
  expect(JSON.parse(options.body)).toMatchObject({
    doctor: "",
    branch: "Kukatpally",
    mobile: "+919999999999",
    date: "2099-01-01",
    time: "10:00 AM",
  });
});
