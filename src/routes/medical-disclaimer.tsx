import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/medical-disclaimer")({
  head: () =>
    seo({
      title: "Medical Disclaimer | BBETTER Ayurveda",
      description: "Important information about the educational nature of content on the BBETTER Ayurveda website.",
      path: "/medical-disclaimer",
    }),
  component: () => (
    <LegalPage title="Medical Disclaimer" crumb="Medical Disclaimer">
      <p>
        The information on this website is provided for general educational purposes only. It is not a substitute for
        professional medical advice, diagnosis or treatment.
      </p>
      <h2>Individual assessment is required</h2>
      <ul>
        <li>Treatment suitability varies from patient to patient.</li>
        <li>Every recommendation follows an individual consultation and assessment by a qualified doctor.</li>
        <li>Therapy recommendations depend on your medical history and the doctor's clinical judgement.</li>
        <li>Certain therapies have contraindications and must only be performed under professional supervision.</li>
      </ul>
      <h2>No guarantees</h2>
      <p>
        Responses to Ayurvedic care differ between individuals. We do not promise or guarantee any particular outcome.
        The listing of a health concern on this website means our doctors offer consultation and assessment for it — not
        that it can be cured.
      </p>
      <h2>Your existing treatment</h2>
      <p>
        Do not stop, reduce or change any medicine prescribed to you without advice from the doctor who prescribed it.
        Please tell our doctors about all medicines and supplements you take.
      </p>
      <h2>Emergencies</h2>
      <p>
        Ayurvedic care does not replace emergency or necessary conventional medical care. In a medical emergency, call
        108 or go to the nearest hospital immediately.
      </p>
    </LegalPage>
  ),
});
