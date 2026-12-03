"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll colour fill. Every [data-fill] element has a greyscale veil whose top edge
 * follows the scroll line, so colour floods in exactly as far as the visitor has scrolled.
 */
export default function ScrollFill() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fills = Array.from(document.querySelectorAll<HTMLElement>("[data-fill]"));
    if (!fills.length) return;
    let ticking = false;
    const paint = () => {
      ticking = false;
      const vh = window.innerHeight;
      const line = vh * 0.82;
      for (const el of fills) {
        const r = el.getBoundingClientRect();
        const h = r.height;
        let cut: number;
        if (el.dataset.fill === "hero") {
          // Hero lands in greyscale; colour pours down as the first ~45% of it scrolls away
          cut = Math.min(1, window.scrollY / (h * 0.45)) * (h + 96);
        } else {
          if (r.bottom < -vh || r.top > vh * 2) continue;
          cut = line - r.top;
        }
        cut = Math.max(0, Math.min(h + 96, cut));
        el.style.setProperty("--cut", cut.toFixed(1) + "px");
        el.classList.toggle("is-filled", cut >= h + 96);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    paint();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
