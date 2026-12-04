import type { Industry } from "@/lib/data";
import DirectContactCard from "./DirectContactCard";
import { Icon } from "./Icon";

const POINTS = [
  ["user-check", "Direct to a named owner", "Handled by the category desk, not an automated queue"],
  ["lock", "Private by default", "Specifications and pricing stay confidential"],
  ["clock", "Fast feasibility check", "Include product, quantity and destination port"],
] as const;

export default function RfqSection({ industry }: { industry?: Industry }) {
  const name = industry?.name.toLowerCase();
  const title = industry ? `Source ${name} directly with us` : "Write directly to our sourcing desk";
  const lede = industry
    ? `Send your ${name} brief by email. A named sourcing owner replies.`
    : "Email your requirement directly. A named sourcing owner replies.";

  return (
    <section className="section rfq-section" id="rfq" aria-labelledby="rfq-title">
      <div className="container rfq-wrap">
        <div className="rfq-aside">
          <span className="pill-label">Direct contact</span>
          <h2 id="rfq-title">{title}</h2>
          <p>{lede}</p>
          <ul className="rfq-points">
            {POINTS.map(([icon, t, d]) => (
              <li key={t}>
                <Icon name={icon} />
                <div><strong>{t}</strong><span>{d}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <DirectContactCard industry={industry} />
        </div>
      </div>
    </section>
  );
}
