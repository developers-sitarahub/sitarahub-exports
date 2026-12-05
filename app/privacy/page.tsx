import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { OG_BASE } from "@/lib/seo";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "Privacy notice for SitaraHub Exports.",
  alternates: { canonical: "/privacy/" },
  openGraph: { ...OG_BASE, url: "/privacy/" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy notice">
      <p>This notice explains how SitaraHub Exports handles information submitted through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Contact details you provide: name, company, country, business email and optional phone/WhatsApp.</li>
        <li>Your sourcing requirement, specifications and any files you attach.</li>
        <li>Campaign source information (such as UTM parameters, landing page and referrer) to understand how you found us.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To respond to your enquiry, assess feasibility with production partners you agree to, prepare quotations and manage any resulting order. Marketing updates are sent only if you opt in separately.</p>
      <h2>Files and specifications</h2>
      <p>Uploaded files are stored privately, scanned before staff access and never published. They are shared with suppliers only as needed to answer your enquiry.</p>
      <h2>Retention and your rights</h2>
      <p>Retention periods, the data controller&apos;s details and how to exercise your rights will be stated here once confirmed.</p>
      <h2>Contact</h2>
      <p>Questions about this notice: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </LegalPage>
  );
}
