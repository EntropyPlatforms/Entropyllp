import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/Legal";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms — Confidous" }] }),
  component: () => (
    <LegalPage
      title="Terms of use"
      updated="September 2026"
      sections={[
        [
          "This website",
          "Content on this site is provided for general information about Confidous and its services. Case studies describe past engagements; results depend on each client's circumstances.",
        ],
        [
          "Engagements",
          "Work is governed by the proposal and agreement signed for each engagement, including scope, fees, timelines and intellectual property. Unless agreed otherwise, clients own the deliverables we build for them.",
        ],
        [
          "Confidentiality",
          "We sign an NDA before every engagement and never work with a client's direct competitor during that engagement.",
        ],
        ["Contact", "Questions about these terms: info@confidous.co.in."],
      ]}
    />
  ),
});
