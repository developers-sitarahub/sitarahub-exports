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

  const [user, domain] = SITE.email.split("@");

  return (
    <div className="contact-card">
      <div className="contact-person">
        <span className="contact-avatar" aria-hidden="true">VK</span>
        <div>
          <p className="contact-name">{SITE.contact_name}</p>
          <p className="contact-role">Sourcing desk · Mon–Sat, India</p>
        </div>
      </div>

      <dl className="contact-rows">
        <div className="contact-row">
          <dt><Icon name="mail" /><span className="visually-hidden">Email</span></dt>
          <dd>
            <a href={mailtoHref}>{user}@<wbr />{domain}</a>
            <button type="button" className="contact-copy" onClick={handleCopy} aria-label={copied ? "Email address copied" : "Copy email address"} title={copied ? "Copied" : "Copy"}>
              <Icon name={copied ? "check" : "clipboard"} />
            </button>
          </dd>
        </div>
        <div className="contact-row">
          <dt><Icon name="phone" /><span className="visually-hidden">Phone</span></dt>
          <dd><a href={`tel:${SITE.phone}`}>{SITE.phone_display}</a></dd>
        </div>
      </dl>

      <p className="contact-note">
        {industry
          ? `Include the ${industry.name.toLowerCase()} product, quantity and destination port. Tech packs and photos help.`
          : "Include the product, quantity and destination port. Tech packs and photos help."}
      </p>

      <a className="btn btn-primary contact-send" href={mailtoHref}>
        Send an email
        <Icon name="arrow-right" />
      </a>
      <span className="visually-hidden" aria-live="polite">{copied ? "Email address copied" : ""}</span>
    </div>
  );
}
