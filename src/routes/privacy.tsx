import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/Legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy — Confidous" }] }),
  component: () => (
    <LegalPage
      title="Privacy policy"
      updated="September 2026"
      sections={[
        [
          "What we collect",
          "When you submit a project brief or email us, we collect the details you provide: name, email, phone, company and the description of your project. We use standard, privacy-respecting analytics to understand how the site is used.",
        ],
        [
          "How we use it",
          "Only to respond to your enquiry, prepare a proposal and, if you opt in, send you our monthly Insights email. We never sell or share your data with third parties for marketing.",
        ],
        [
          "Where it's stored",
          "Briefs are delivered to our email and stored in the tools we use to run the studio. Client data shared during an engagement is covered by the NDA we sign before starting.",
        ],
        [
          "Your rights",
          "Email info@confidous.co.in to ask what we hold about you, correct it, or have it deleted.",
        ],
      ]}
    />
  ),
});
