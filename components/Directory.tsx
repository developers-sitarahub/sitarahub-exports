"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { INDUSTRIES, type Group, type Industry } from "@/lib/data";
import { Icon } from "./Icon";
import { PreselectLink } from "./RfqEvents";

type Filter = "all" | Group;

const haystack = (i: Industry) => [i.name, i.card, i.families.join(" "), i.buyers.join(" ")].join(" ").toLowerCase();

const SHOWN_FAMILIES = 3;

function Card({ i, hidden }: { i: Industry; hidden: boolean }) {
  const more = i.families.length - SHOWN_FAMILIES;
  return (
    <li className="ind-card" hidden={hidden}>
      <Link href={`/industries/${i.slug}/`}>
        <span className="ind-card-icon"><Icon name={i.icon} /></span>
        <span className="ind-card-name">{i.name}</span>
        <span className="ind-card-products">{i.card}</span>
        <span className="ind-card-tags" aria-label={`Product families: ${i.families.join(", ")}`}>
          {i.families.slice(0, SHOWN_FAMILIES).map((f) => <span key={f}>{f}</span>)}
          {more > 0 && <span className="is-more">+{more}</span>}
        </span>
      </Link>
    </li>
  );
}

export default function Directory({ title }: { title: ReactNode }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<Filter>("all");

  const shown = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(
      INDUSTRIES.filter((i) => {
        if (group !== "all" && i.group !== group) return false;
        const hay = haystack(i);
        return terms.every((t) => hay.includes(t) || hay.includes(t.replace(/s$/, "")));
      }).map((i) => i.slug),
    );
  }, [q, group]);

  const query = q.trim().toLowerCase();
  const label = group === "all" ? "" : group === "consumer" ? " in consumer goods" : " in industrial goods";
  const filtering = Boolean(query) || group !== "all";
  const count = filtering
    ? `${shown.size} ${shown.size === 1 ? "industry" : "industries"}${label}${query ? ` matching “${query}”` : ""}`
    : "";

  const group_ = (g: Group, title: string) => {
    const items = INDUSTRIES.filter((i) => i.group === g);
    const visible = items.filter((i) => shown.has(i.slug)).length;
    return (
      <div className="ind-group" hidden={visible === 0}>
        <h3 className="ind-group-head">{title}</h3>
        <ul className="ind-grid">{items.map((i) => <Card key={i.slug} i={i} hidden={!shown.has(i.slug)} />)}</ul>
      </div>
    );
  };

  const filters: [Filter, string][] = [["all", "All"], ["consumer", "Consumer"], ["industrial", "Industrial"]];

  return (
    <>
      <div className="directory-top">
        {title}
        <div className="directory-tools">
          <div className="dir-search">
            <label className="visually-hidden" htmlFor="dir-q">Search industries and products</label>
            <div className="search-field">
              <Icon name="search" />
              <input id="dir-q" type="search" placeholder="Search products" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>
          <div className="seg" role="group" aria-label="Filter industries">
            {filters.map(([v, t]) => (
              <button key={v} type="button" aria-pressed={group === v} onClick={() => setGroup(v)}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="dir-count" aria-live="polite">{count}</p>
      <div className="index">
        {group_("consumer", "Consumer goods")}
        {group_("industrial", "Industrial goods")}
      </div>
      <div className="dir-empty" hidden={shown.size !== 0}>
        <p><strong>No industry matches “{query}”</strong></p>
        <p>We may still be able to help. <PreselectLink category="other">Submit it as a custom sourcing requirement</PreselectLink></p>
      </div>
      <PreselectLink className="other-row" category="other">
        <Icon name="plus" />
        <span>
          <strong>Not listed?</strong>
          <span>Send your requirement and we will check feasibility</span>
        </span>
        <Icon name="arrow-right" />
      </PreselectLink>
    </>
  );
}
