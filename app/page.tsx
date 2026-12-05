import type { Metadata } from "next";
import Directory from "@/components/Directory";
import JsonLd from "@/components/JsonLd";
import { INDUSTRIES } from "@/lib/data";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_BASE, faqGraph } from "@/lib/seo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Icon } from "@/components/Icon";
import RfqSection from "@/components/RfqSection";
import { photo, srcset } from "@/lib/media";

const Veil = () => <span className="fill-veil" aria-hidden="true" />;

const SERVICES = [
  ["ship", "Merchant exports", "One commercial point of contact for procurement and export.",
    ["Single contract and invoice", "Consolidated multi-supplier orders", "Export documentation coordinated"]],
  ["factory", "Contract manufacturing", "Specifications matched to vetted production partners through shipment.",
    ["Private label and OEM", "Sampling and approvals", "Production milestone tracking"]],
  ["globe", "Global sourcing", "Supplier shortlisting, samples, comparable quotes and pre-shipment QC.",
    ["Supplier shortlisting", "Comparable quotations", "Pre-shipment inspection"]],
  ["building", "India buying office", "A standing team in India managing your recurring sourcing needs.",
    ["Ongoing supplier management", "Repeat-order coordination", "Regular reporting"]],
] as const;

const STEPS = [
  ["Requirement", "Share product, volume, destination and tech pack"],
  ["Feasibility", "Capability confirmed with vetted partners"],
  ["Quote", "Consolidated price, Incoterm and lead time"],
  ["Production", "Samples approved, bulk tracked to milestone"],
  ["Quality control", "Inspected against your approved sample"],
  ["Delivery", "Export paperwork cleared, shipped by sea or air"],
] as const;

const FREIGHT = [
  ["sea", "A loaded container ship under way, seen from above", "Sea freight",
    "FCL and LCL shipments from Indian ports for production orders.",
    ["Container loading planned and photographed", "Invoice, packing list and certificate of origin", "Handover to your forwarder or ours"]],
  ["air", "An aircraft on approach through haze", "Air freight",
    "For samples, urgent replenishment and high-value goods.",
    ["Pre-production and shipment samples dispatched", "Fast replenishment when sea is too slow", "Airway bill and export paperwork coordinated"]],
] as const;

const WHY = [
  ["user-check", "One accountable owner", "A named owner for every enquiry, from first reply to shipment."],
  ["clipboard", "Quality checked before shipment", "Inspections planned against your approved sample."],
  ["shield", "Honest feasibility", "If a requirement isn't a fit, we say so early."],
  ["lock", "Confidential specifications", "Tech packs and pricing are shared only with approved partners."],
] as const;

// Questions overseas buyers search for. Shown on the page and mirrored as FAQPage structured data.
const FAQS = [
  ["What does SitaraHub Exports do?",
    "SitaraHub Exports is a merchant exporter and sourcing agent based in India. We find vetted manufacturers, coordinate samples and production, inspect goods before shipment and export them to buyers worldwide under one contract and one invoice."],
  ["Which products can you export from India?",
    `We source and export across 16 industries: ${INDUSTRIES.map((i) => i.name.toLowerCase()).join(", ")}. Controlled or restricted goods are not handled.`],
  ["Do you handle private label and OEM manufacturing?",
    "Yes. We match your specifications and tech pack to vetted production partners in India, coordinate sampling and approvals, and track bulk production to milestones through to shipment."],
  ["How is quality checked before shipment?",
    "Every order is inspected against your approved sample before it leaves the factory, and container loading is planned and photographed for sea shipments."],
  ["Which Incoterms and shipping options do you offer?",
    "We quote on the Incoterm you prefer: EXW, FCA, FOB, CFR, CIF, DAP or DDP. Production orders ship as FCL or LCL sea freight from Indian ports; samples and urgent replenishment go by air freight."],
  ["How do I get a quotation for importing from India?",
    "Email or call our sourcing desk with the product, quantity, destination port and any tech pack or photos. We confirm feasibility with our partners and send one consolidated quotation with price, Incoterm and lead time."],
  ["Are my specifications and prices kept confidential?",
    "Yes. Tech packs and pricing are shared only with the production partners you approve."],
] as const;

export const metadata: Metadata = {
  title: { absolute: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { ...OG_BASE, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, url: "/" },
};

export default function Home() {
  return (
    <>
      <Header home />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-frame">
            <div className="hero-art" data-fill="hero">
              <img className="hero-photo" src={photo("hero-ship", 1600)} srcSet={srcset("hero-ship", [800, 1200, 1600, 2400])}
                width={2400} height={1600} sizes="100vw" alt="A loaded container ship on calm, bright water" fetchPriority="high" />
              <Veil />
            </div>
            <div className="container hero-inner">
              <div className="hero-copy">
                <h1 className="hero-title" id="hero-title">Source from India, deliver worldwide</h1>
                <p className="hero-lede">Merchant exporter and sourcing agent in India. One contract across 16 industries, from specification to port</p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#rfq">Contact us<Icon name="arrow-right" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="commit" aria-labelledby="commit-title">
          <div className="commit-media" data-fill>
            <img src={photo("port", 1200)} srcSet={srcset("port", [800, 1200])} width={1200} height={900}
              sizes="100vw" alt="A container ship being loaded under gantry cranes" loading="lazy" />
            <Veil />
          </div>
          <div className="container commit-inner">
            <div className="commit-corner">
              <h2 id="commit-title">One accountable team in India</h2>
              <p>Sample to shipment, under one roof</p>
            </div>
          </div>
        </section>

        <section className="section directory" id="industries" aria-labelledby="ind-title">
          <div className="container">
            <Directory title={<h2 id="ind-title">Sixteen industries, one desk</h2>} />
            <p className="dir-note">Controlled or restricted goods are not handled</p>
          </div>
        </section>

        <section className="section services" id="services" aria-labelledby="svc-title">
          <div className="container">
            <div className="section-head">
              <h2 id="svc-title">Four ways to work with us</h2>
            </div>
            <div className="service-grid">
              {SERVICES.map(([ic, t, d, bl]) => (
                <article className="service" key={t}>
                  <Icon name={ic} className="service-icon" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <ul>{bl.map((b) => <li key={b}>{b}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process" id="process" aria-labelledby="proc-title">
          <div className="container">
            <div className="section-head">
              <h2 id="proc-title">From requirement to delivery in six stages</h2>
            </div>
            <ol className="steps">
              {STEPS.map(([t, d], n) => (
                <li className="step" key={t}>
                  <span className="step-dot" aria-hidden="true" />
                  <span className="step-num">{String(n + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section freight" id="freight" aria-labelledby="freight-title">
          <div className="container">
            <div className="section-head">
              <h2 id="freight-title">Shipped by sea, flown by air</h2>
            </div>
            <div className="freight-grid">
              {FREIGHT.map(([img, alt, t, d, bl]) => (
                <article className="freight-card" key={t}>
                  <div className="freight-media" data-fill>
                    <img className="freight-art" src={photo(img, 800)} srcSet={srcset(img, [480, 800, 1200])} width={1200} height={570}
                      sizes="(min-width: 820px) 50vw, 100vw" alt={alt} loading="lazy" />
                    <Veil />
                  </div>
                  <div className="freight-body">
                    <h3>{t}</h3>
                    <p>{d}</p>
                    <ul className="tick-list">
                      {bl.map((b) => <li key={b}><Icon name="check" /><div>{b}</div></li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="inco">
              <span>Quoted on the Incoterm you prefer</span>
              <ul>{["EXW", "FCA", "FOB", "CFR", "CIF", "DAP", "DDP"].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section why" id="why" aria-labelledby="why-title">
          <div className="container why-grid">
            <div className="section-head">
              <h2 id="why-title">A sourcing partner accountable for the outcome</h2>
            </div>
            <ul className="why-list">
              {WHY.map(([i, t, d]) => (
                <li className="why-item" key={t}>
                  <Icon name={i} />
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="section-head">
              <h2 id="faq-title">Exporting from India: buyer questions</h2>
            </div>
            <div className="faq-list">
              {FAQS.map(([q, a]) => (
                <details className="faq-item" key={q}>
                  <summary><h3>{q}</h3><Icon name="plus" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
          <JsonLd data={faqGraph(FAQS)} />
        </section>

        <RfqSection />
      </main>
      <Footer />
    </>
  );
}
