"use client";

import type { ReactNode } from "react";

/** Links elsewhere on the page talk to the RFQ form through one window event. */
export type RfqPreselect = { category?: string; consult?: boolean };
export const RFQ_EVENT = "sitarahub:rfq";

export function sendToRfq(detail: RfqPreselect) {
  window.dispatchEvent(new CustomEvent<RfqPreselect>(RFQ_EVENT, { detail }));
}

export function PreselectLink({ category, className, children }: { category: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href="#rfq" onClick={() => sendToRfq({ category })}>
      {children}
    </a>
  );
}

export function ConsultLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a className={className} href="#rfq" onClick={() => sendToRfq({ consult: true })}>
      {children}
    </a>
  );
}
