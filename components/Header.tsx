"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandMark, Icon } from "./Icon";

const LINKS = [
  ["Industries", "industries"],
  ["Services", "services"],
  ["Process", "process"],
  ["Shipping", "freight"],
  ["Why us", "why"],
] as const;

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Sitarahub Exports — home">
      <BrandMark />
      <span className="brand-name">
        Sitarahub <span>Exports</span>
      </span>
    </Link>
  );
}

export default function Header({ home = false, rfq = true }: { home?: boolean; rfq?: boolean }) {
  const rfqHref = rfq ? "#rfq" : "/#rfq";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefix = home ? "" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onResize = () => window.innerWidth >= 960 && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = LINKS.map(([label, id]) => (
    <li key={id}>
      <a href={`${prefix}#${id}`} onClick={() => setOpen(false)}>
        {label}
      </a>
    </li>
  ));

  const cls = ["site-header", home && "over-hero", scrolled && "is-scrolled", open && "menu-open"].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="container header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-list">{nav}</ul>
        </nav>
        <a className="btn btn-primary btn-sm header-cta" href={rfqHref}>
          Request a quote
          <Icon name="arrow-right" />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
      <div className={`mobile-nav${open ? " is-open" : ""}`} id="mobile-nav">
        <ul>{nav}</ul>
        <a className="btn btn-primary btn-block" href={rfqHref} onClick={() => setOpen(false)}>
          Submit your requirement
        </a>
      </div>
    </header>
  );
}
