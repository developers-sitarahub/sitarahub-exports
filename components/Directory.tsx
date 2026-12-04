"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { INDUSTRIES, type Group, type Industry } from "@/lib/data";
import { Icon } from "./Icon";
import { PreselectLink } from "./RfqEvents";

type Filter = "all" | Group;

const SHOWN_FAMILIES = 3;

function Card({ i }: { i: Industry }) {
  const more = i.families.length - SHOWN_FAMILIES;
  return (
    <li className="ind-card">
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
  const [group, setGroup] = useState<Filter>("all");

  const group_ = (g: Group, title: string) => {
    const items = INDUSTRIES.filter((i) => i.group === g);
    return (
      <div className="ind-group" hidden={group !== "all" && group !== g}>
        <h3 className="ind-group-head">{title}</h3>
        <ul className="ind-grid">{items.map((i) => <Card key={i.slug} i={i} />)}</ul>
      </div>
    );
  };

  const filters: [Filter, string][] = [["all", "All"], ["consumer", "Consumer"], ["industrial", "Industrial"]];
  const active = filters.findIndex(([v]) => v === group);

  return (
    <>
      <div className="directory-top">
        {title}
        <div className="seg" role="group" aria-label="Filter industries" style={{ "--i": active } as CSSProperties}>
          <span className="seg-thumb" aria-hidden="true" />
          {filters.map(([v, t]) => (
            <button key={v} type="button" aria-pressed={group === v} onClick={() => setGroup(v)}>{t}</button>
          ))}
        </div>
      </div>
      <div className="index">
        {group_("consumer", "Consumer goods")}
        {group_("industrial", "Industrial goods")}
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
