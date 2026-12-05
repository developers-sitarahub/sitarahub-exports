import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { OG_BASE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms of use for SitaraHub Exports.",
  alternates: { canonical: "/terms/" },
  openGraph: { ...OG_BASE, url: "/terms/" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of use">
      <p>These terms govern use of the SitaraHub Exports website.</p>
      <h2>Information on this site</h2>
      <p>Industry pages describe categories we can enquire about on your behalf. They are not offers to sell and do not represent existing manufacturing capacity. Availability, pricing and lead times are confirmed only in a written quotation.</p>
      <h2>Enquiries</h2>
      <p>Submitting a requirement does not create a contract. Quotations, contracts and payment terms are approved by authorised staff only.</p>
      <h2>Restricted goods</h2>
      <p>Controlled, restricted or regulated goods are subject to separate eligibility and legal review and may be declined.</p>
    </LegalPage>
  );
}
