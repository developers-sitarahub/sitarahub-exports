"use client";

import { useEffect } from "react";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "campaign_id"];

function sset(kind: "localStorage" | "sessionStorage", k: string, v: string) {
  try { window[kind].setItem(k, v); } catch { /* storage unavailable */ }
}
function sget(kind: "localStorage" | "sessionStorage", k: string) {
  try { return window[kind].getItem(k); } catch { return null; }
}

/** Records first and latest campaign touch, landing route and referrer for the RFQ form. */
export default function Attribution() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const touch: Record<string, string> = {};
    UTM_KEYS.forEach((k) => { const v = params.get(k); if (v) touch[k] = v; });
    if (Object.keys(touch).length) {
      touch.landing = window.location.pathname;
      touch.at = new Date().toISOString();
      if (!sget("localStorage", "sh_first_touch")) sset("localStorage", "sh_first_touch", JSON.stringify(touch));
      sset("sessionStorage", "sh_latest_touch", JSON.stringify(touch));
    }
    if (!sget("sessionStorage", "sh_landing")) {
      sset("sessionStorage", "sh_landing", window.location.pathname);
      sset("sessionStorage", "sh_referrer", document.referrer || "");
    }
  }, []);
  return null;
}
