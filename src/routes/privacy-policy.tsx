import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    seo({
      title: "Privacy Policy | BBETTER Ayurveda",
      description: "How BBETTER Ayurveda collects, uses and protects information submitted through this website.",
      path: "/privacy-policy",
    }),
  component: () => (
    <LegalPage title="Privacy Policy" crumb="Privacy Policy">
      <p>
        This policy explains how {SITE.name} ("we", "us") handles information you share through this website. Please
        have this policy reviewed by your legal adviser before publication.
      </p>
      <h2>Information we collect</h2>
      <p>When you submit an appointment request, we collect the details you provide:</p>
      <ul>
        <li>Patient name and mobile number</li>
        <li>Preferred branch, doctor, date, time and language</li>
        <li>Any health concern or message you choose to share</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use this information only to contact you about your appointment request and to provide care. We do not sell
        your information.
      </p>
      <h2>Storage</h2>
      <p>
        Appointment requests are stored in a secure, access-restricted spreadsheet used by our clinic team. Access is
        limited to staff who need it to manage appointments.
      </p>
      <h2>Analytics</h2>
      <p>
        We may use website analytics (such as Google Analytics) to understand how the site is used. We never send your
        name, phone number, health concerns or messages to analytics services.
      </p>
      <h2>Your choices</h2>
      <p>
        To access, correct or delete the information you have submitted, call us on {SITE.phoneDisplay}.
      </p>
    </LegalPage>
  ),
});
