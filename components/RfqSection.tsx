import type { Industry } from "@/lib/data";
import DirectContactCard from "./DirectContactCard";

export default function RfqSection({ industry }: { industry?: Industry }) {
  const name = industry?.name.toLowerCase();
  const title = industry ? `Source ${name} directly with us` : "Contact our sourcing desk";
  const lede = industry
    ? `Email or call us with your ${name} brief`
    : "Email or call us with your requirement";

  return (
    <section className="section rfq-section" id="rfq" aria-labelledby="rfq-title">
      <div className="container rfq-wrap">
        <div className="rfq-aside">
          <h2 id="rfq-title">{title}</h2>
          <p>{lede}</p>
        </div>
        <div>
          <DirectContactCard industry={industry} />
        </div>
      </div>
    </section>
  );
}
