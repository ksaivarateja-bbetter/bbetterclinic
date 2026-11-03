import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    seo({
      title: "Terms & Conditions | BBETTER Ayurveda",
      description: "Terms for using the BBETTER Ayurveda website and submitting appointment requests.",
      path: "/terms-and-conditions",
    }),
  component: () => (
    <LegalPage title="Terms & Conditions" crumb="Terms & Conditions">
      <p>
        By using this website you agree to these terms. Please have them reviewed by your legal adviser before
        publication.
      </p>
      <h2>Appointment requests</h2>
      <p>
        Submitting the online form is a request, not a confirmed booking. An appointment is confirmed only when our
        clinic team contacts you. Availability of a specific doctor, date or time is not guaranteed.
      </p>
      <h2>Website content</h2>
      <p>
        Content on this website is for general information and education. It is not medical advice and should not be
        used for self-diagnosis or self-treatment. See our Medical Disclaimer.
      </p>
      <h2>Accuracy</h2>
      <p>
        We try to keep information — including doctors, timings and therapies — up to date. Please call{" "}
        {SITE.phoneDisplay} to confirm details before visiting.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms from time to time. The current version will always be on this page.</p>
    </LegalPage>
  ),
});
