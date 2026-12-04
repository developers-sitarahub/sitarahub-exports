"use client";

import { useState } from "react";
import { SITE, type Industry } from "@/lib/data";
import { Icon } from "./Icon";

export default function DirectContactCard({ industry }: { industry?: Industry }) {
  const [copied, setCopied] = useState(false);

  const subject = industry
    ? `Sourcing enquiry — ${industry.name}`
    : "Sourcing enquiry — Sitarahub Exports";

  const body = [
    industry ? `Category: ${industry.name}` : "Category / Product:",
    "Specification / tech pack:",
    "Estimated quantity:",
    "Destination port & Incoterm:",
  ].join("\n");

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoHref;
    }
  }

  return (
    <div className="contact-card">
      <div className="contact-card-head">
        <span className="contact-eyebrow">Direct sourcing desk</span>
        <span className="contact-status">
          <span className="dot" aria-hidden="true" />
          Mon–Sat · India
        </span>
      </div>

      <div className="contact-card-body">
        <p className="contact-label">Write directly to our team</p>
        <a className="contact-email" href={mailtoHref}>
          {SITE.email}
        </a>
        <p className="contact-note">
          {industry
            ? `Pre-addressed for ${industry.name.toLowerCase()}. Attach tech packs or reference photos directly.`
            : "Attach tech packs, drawings, or reference photos directly."}
        </p>

        <div className="contact-actions">
          <a className="btn btn-primary" href={mailtoHref}>
            <Icon name="mail" />
            Send an email
            <Icon name="arrow-right" />
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleCopy}
            aria-live="polite"
          >
            <Icon name={copied ? "check" : "clipboard"} />
            {copied ? "Copied email" : "Copy address"}
          </button>
        </div>
      </div>

      <div className="contact-card-foot">
        <span className="contact-foot-label">Helpful to include</span>
        <ul className="contact-checklist">
          <li><Icon name="check" />Product &amp; spec</li>
          <li><Icon name="check" />Quantity</li>
          <li><Icon name="check" />Destination port</li>
        </ul>
      </div>
    </div>
  );
}
