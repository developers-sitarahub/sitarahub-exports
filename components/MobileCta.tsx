"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Sticky "Submit your requirement" bar on phones: shows once the hero has gone, hides over the form. */
export default function MobileCta({ href = "#rfq" }: { href?: string }) {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    let heroGone = !document.querySelector(".hero");
    let rfqVisible = false;
    const upd = () => setVisible(heroGone && !rfqVisible);
    const obs: IntersectionObserver[] = [];
    const hero = document.querySelector(".hero");
    const rfq = document.getElementById("rfq");
    if (hero) {
      const o = new IntersectionObserver((en) => { heroGone = !en[0].isIntersecting; upd(); });
      o.observe(hero);
      obs.push(o);
    }
    if (rfq) {
      const o = new IntersectionObserver((en) => { rfqVisible = en[0].isIntersecting; upd(); }, { threshold: 0.05 });
      o.observe(rfq);
      obs.push(o);
    }
    upd();
    return () => obs.forEach((o) => o.disconnect());
  }, [pathname]);

  return (
    <div className={`mobile-cta${visible ? " is-visible" : ""}`}>
      <a className="btn btn-primary btn-block" href={href}>
        Submit your requirement
      </a>
    </div>
  );
}
