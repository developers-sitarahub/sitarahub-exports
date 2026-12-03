import { SITE, type Industry } from "@/lib/data";
import { Icon } from "./Icon";
import RfqForm from "./RfqForm";

const POINTS = [
  ["clock", "Short first step", "Category, description, quantity and destination is enough to begin"],
  ["lock", "Private by default", "Specifications and files are never published or shared without your agreement"],
  ["user-check", "One accountable contact", "Your enquiry is assigned to a named owner, not a shared inbox"],
] as const;

export default function RfqSection({ industry }: { industry?: Industry }) {
  const name = industry?.name.toLowerCase();
  const title = industry ? `Request a quote for ${name}` : "Tell us what you need";
  const lede = industry
    ? `The form is preselected for ${name}. Change the category if your requirement is different.`
    : "Three short steps. You get an RFQ reference straight away and a reply from a named sourcing contact.";

  return (
    <section className="section rfq-section" id="rfq" aria-labelledby="rfq-title">
      <div className="container rfq-wrap">
        <div className="rfq-aside">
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
          <p className="rfq-contact">
            Prefer email? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <div>
          <RfqForm industry={industry} />
        </div>
      </div>
    </section>
  );
}
