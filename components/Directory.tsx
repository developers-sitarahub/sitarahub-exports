"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { INDUSTRIES, type Group, type Industry } from "@/lib/data";
import { Icon } from "./Icon";
import { PreselectLink } from "./RfqEvents";

type Filter = "all" | Group;

const haystack = (i: Industry) => [i.name, i.card, i.families.join(" "), i.buyers.join(" ")].join(" ").toLowerCase();

function Row({ i, hidden }: { i: Industry; hidden: boolean }) {
  return (
    <li className="industry-row" hidden={hidden}>
      <Link href={`/industries/${i.slug}/`}>
        <span className="row-num">{String(i.id).padStart(2, "0")}</span>
        <span className="row-icon"><Icon name={i.icon} /></span>
        <span className="row-main">
          <span className="row-name">
            {i.name}
            {i.lead && <span className="row-tag">Launch category</span>}
          </span>
          <span className="row-products">{i.card}</span>
        </span>
        <span className="row-arrow"><Icon name="arrow-right" /></span>
      </Link>
    </li>
  );
}

export default function Directory() {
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
  const count =
    !query && group === "all"
      ? `Showing all ${INDUSTRIES.length} industries`
      : `${shown.size} ${shown.size === 1 ? "industry" : "industries"} found${label}${query ? ` for “${query}”` : ""}`;

  const column = (g: Group, title: string) => {
    const items = INDUSTRIES.filter((i) => i.group === g);
    return (
      <div className="index-col" hidden={!items.some((i) => shown.has(i.slug))}>
        <h3 className="index-head">{title}</h3>
        <ul>{items.map((i) => <Row key={i.slug} i={i} hidden={!shown.has(i.slug)} />)}</ul>
      </div>
    );
  };

  const filters: [Filter, string][] = [["all", "All"], ["consumer", "Consumer goods"], ["industrial", "Industrial goods"]];

  return (
    <>
      <div className="directory-tools">
        <div className="dir-search">
          <label className="visually-hidden" htmlFor="dir-q">Search industries and products</label>
          <div className="search-field">
            <Icon name="search" />
            <input id="dir-q" type="search" placeholder="Search industry or product" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="seg" role="group" aria-label="Filter industries">
          {filters.map(([v, t]) => (
            <button key={v} type="button" aria-pressed={group === v} onClick={() => setGroup(v)}>{t}</button>
          ))}
        </div>
      </div>
      <p className="dir-count" aria-live="polite">{count}</p>
      <div className="index">
        {column("consumer", "Consumer goods")}
        {column("industrial", "Industrial goods")}
      </div>
      <div className="dir-empty" hidden={shown.size !== 0}>
        <p><strong>No industry matches “{query}”</strong></p>
        <p>We may still be able to help. <PreselectLink category="other">Submit it as a custom sourcing requirement</PreselectLink></p>
      </div>
      <PreselectLink className="other-row" category="other">
        <Icon name="plus" />
        <span>
          <strong>Other sourcing requirement</strong>
          <span>Not listed? Send any eligible requirement for a feasibility check</span>
        </span>
        <Icon name="arrow-right" />
      </PreselectLink>
    </>
  );
}
