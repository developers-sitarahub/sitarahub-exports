import Directory from "@/components/Directory";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Icon } from "@/components/Icon";
import OrderRecord from "@/components/OrderRecord";
import RfqSection from "@/components/RfqSection";
import { ConsultLink } from "@/components/RfqEvents";
import { BandVideo, VideoButton } from "@/components/Video";
import { photo, srcset } from "@/lib/media";

const Veil = () => <span className="fill-veil" aria-hidden="true" />;

const SERVICES = [
  ["ship", "Merchant exports", "One commercial point of contact for procurement and export. You buy from us, we manage the supply side.",
    ["Single contract and invoice", "Consolidated multi-supplier orders", "Export documentation coordinated"]],
  ["factory", "Contract manufacturing", "We connect your specifications to suitable production partners and follow the order through to shipment.",
    ["Private label and OEM", "Sampling and approvals", "Production milestone tracking"]],
  ["globe", "Global sourcing", "Identifying suppliers, coordinating samples and quotations, and checking quality before you commit.",
    ["Supplier shortlisting", "Comparable quotations", "Pre-shipment inspection"]],
  ["building", "India buying office", "A standing team in India that manages your recurring sourcing requirements on your behalf.",
    ["Ongoing supplier management", "Repeat-order coordination", "Regular reporting"]],
] as const;

const STEPS = [
  ["Requirement", "You share the product, volume, destination and any tech pack or drawings"],
  ["Feasibility", "We check the brief with suitable partners and confirm what's possible"],
  ["Quote", "One quotation with price, Incoterm, lead time and payment terms"],
  ["Production", "Samples approved, then bulk production tracked against milestones"],
  ["Quality control", "Inspection against your approved sample and checklist"],
  ["Delivery", "Export documents prepared, goods leave by sea or air"],
] as const;

const FREIGHT = [
  ["sea", "A loaded container ship under way, seen from above", "Sea freight",
    "Full-container (FCL) and shared-container (LCL) shipments from Indian ports, the usual route for production orders and repeat programmes.",
    ["Container loading planned and photographed", "Invoice, packing list and certificate of origin coordinated", "Handover to your forwarder, or one we arrange"]],
  ["air", "An aircraft on approach through haze", "Air freight",
    "For samples, urgent replenishment and high-value, low-volume goods where speed matters more than freight cost.",
    ["Pre-production and shipment samples dispatched", "Urgent top-ups when sea is too slow", "Airway bill and export paperwork coordinated"]],
] as const;

const WHY = [
  ["user-check", "One accountable point of contact", "A named owner for every RFQ, from first reply through to shipment."],
  ["layers", "Sixteen industries, one relationship", "Consumer and industrial categories under one sourcing partner, so you don't manage a dozen suppliers."],
  ["clipboard", "Quality checked before it ships", "Inspections planned against your approved sample, not a generic checklist."],
  ["shield", "Honest feasibility", "If a requirement isn't a fit, technically, commercially or legally, we say so early."],
  ["lock", "Confidential specifications", "Tech packs, drawings and pricing stay private and are only shared with partners you approve."],
] as const;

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
                <div className="hero-kicker">
                  <VideoButton />
                  <span>Merchant exporter<br />Sourcing and contract manufacturing<br />from India</span>
                </div>
                <h1 className="hero-title" id="hero-title">Source from India, deliver worldwide</h1>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#rfq">Submit your requirement<Icon name="arrow-right" /></a>
                  <ConsultLink className="btn btn-glass">Book a sourcing consultation</ConsultLink>
                </div>
              </div>
              <div className="hero-foot">
                <p className="hero-lede">Manufacture with confidence, with one accountable team from your specification to the port of delivery</p>
                <div className="stat-card">
                  <div><span className="stat-num">16</span><span className="stat-label">Industries sourced from one desk</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section commit" aria-labelledby="commit-title">
          <div className="container commit-grid">
            <figure className="commit-card" data-fill>
              <img src={photo("inlet", 800)} srcSet={srcset("inlet", [480, 800, 1200])} width={1200} height={900}
                sizes="(min-width: 960px) 25vw, 50vw" alt="A cargo ship leaving a misty inlet" loading="lazy" />
              <Veil />
            </figure>
            <div className="commit-copy">
              <span className="pill-label">Our commitment</span>
              <h2 id="commit-title">Backing overseas buyers with one team in India</h2>
              <p>Not a marketplace and not a retail store. A sourcing partner that takes commercial responsibility for your order, from the first sample to the shipping documents.</p>
              <a className="btn btn-outline" href="#industries">Explore industries<Icon name="arrow-right" /></a>
            </div>
            <figure className="commit-card" data-fill>
              <img src={photo("port", 800)} srcSet={srcset("port", [480, 800, 1200])} width={1200} height={900}
                sizes="(min-width: 960px) 25vw, 50vw" alt="A container ship being loaded under gantry cranes" loading="lazy" />
              <Veil />
            </figure>
          </div>
        </section>

        <section className="section directory" id="industries" aria-labelledby="ind-title">
          <div className="container">
            <div className="section-head section-head--split">
              <h2 id="ind-title">Sixteen industries, sourced from one desk</h2>
              <p>Each industry has its own page with product families, what buyers usually send, and a quote form preselected for that category.</p>
            </div>
            <Directory />
            <p className="dir-note">Categories are enquiry-led: we confirm supplier capability and compliance for each requirement before quoting. Controlled or restricted goods are not handled through this website.</p>
          </div>
        </section>

        <section className="section services" id="services" aria-labelledby="svc-title">
          <div className="container">
            <div className="section-head">
              <h2 id="svc-title">Four ways to work with us</h2>
              <p>Not a marketplace and not a retail store. A sourcing partner that takes commercial responsibility for your order.</p>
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
              <p>You always know which stage your order is in, who owns it and what happens next.</p>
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
            <figure className="process-record">
              <OrderRecord />
              <figcaption>Illustrative order record: how an order looks while it moves</figcaption>
            </figure>
          </div>
        </section>

        <section className="section freight" id="freight" aria-labelledby="freight-title">
          <div className="container">
            <div className="section-head section-head--split">
              <h2 id="freight-title">Shipped by sea, flown by air, coordinated from India</h2>
              <p>Whether it&apos;s a full container of furniture or a courier box of approved samples, the shipment is planned with the order, not after it.</p>
            </div>
            <figure className="video-band" data-fill>
              <BandVideo />
              <Veil />
              <figcaption><span className="band-line">Full containers by sea, samples by air, one plan for both</span></figcaption>
            </figure>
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
              <p>We&apos;d rather earn trust with clear process than with claims. Ask us for references relevant to your category.</p>
              <a className="link-arrow" href="#rfq">Start with your requirement<Icon name="arrow-right" /></a>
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

        <RfqSection />
      </main>
      <Footer />
    </>
  );
}
