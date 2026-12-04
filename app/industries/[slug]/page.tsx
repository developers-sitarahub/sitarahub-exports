import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Icon } from "@/components/Icon";
import RfqSection from "@/components/RfqSection";
import { PANEL_ROUTE } from "@/lib/art";
import { DEFAULT_SERVICES, GROUP_LABELS, INDUSTRIES, getIndustry } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return {
    title: i.title,
    description: i.lede,
    alternates: { canonical: `/industries/${i.slug}/` },
    openGraph: { title: `${i.title} | Sitarahub Exports`, description: i.lede, url: `/industries/${i.slug}/` },
  };
}

const noStop = (s: string) => s.replace(/\.$/, "");

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  if (!i) notFound();

  const services = i.services.length ? i.services : DEFAULT_SERVICES.slice(0, 4);
  const related = INDUSTRIES.filter((x) => x.group === i.group && x.slug !== i.slug).slice(0, 4);
  const lower = i.name.toLowerCase();

  return (
    <>
      <Header />
      <main id="main">
        <section className="ind-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/#industries">Industries</Link></li>
                <li aria-current="page">{i.name}</li>
              </ol>
            </nav>
            <div className="ind-hero-grid">
              <div>
                <p className="kicker"><span className="row-num">{String(i.id).padStart(2, "0")}</span>{GROUP_LABELS[i.group]}</p>
                <h1>{i.title}</h1>
                <p className="hero-lede">{i.lede}</p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#rfq">Request a quote<Icon name="arrow-right" /></a>
                  <a className="btn btn-outline" href="#brief">What to send us</a>
                </div>
              </div>
              <aside className="ind-panel" aria-label="Who we source for">
                <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: PANEL_ROUTE }} />
                <span className="ind-icon" aria-hidden="true"><Icon name={i.icon} /></span>
                <h2>Typical buyers</h2>
                <ul>{i.buyers.map((b) => <li key={b}><Icon name="check" /><span>{b}</span></li>)}</ul>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section--tight" aria-labelledby="fam-title">
          <div className="container">
            <div className="section-head">
              <h2 id="fam-title">What we source in {lower}</h2>
              <p>Don&apos;t see your product? Mention it in your email and we will confirm capability.</p>
            </div>
            <ul className="chip-list">{i.families.map((f) => <li className="chip" key={f}>{f}</li>)}</ul>
            {i.compliance && (
              <div className="compliance" role="note"><Icon name="info" /><p>{i.compliance}</p></div>
            )}
          </div>
        </section>

        <section className="section services" aria-label="Services and buyer brief">
          <div className="container ind-section-grid">
            <div className="panel">
              <h2>How we help</h2>
              <p>Services for {lower} buyers, coordinated by one sourcing owner.</p>
              <ul className="tick-list">
                {services.map(([t, d]) => <li key={t}><Icon name="check" /><div>{t}<span>{noStop(d)}</span></div></li>)}
              </ul>
            </div>
            <div className="panel" id="brief">
              <h2>What to send us</h2>
              <p>The more of this you include, the faster we can confirm feasibility and price.</p>
              <ul className="tick-list">
                {i.brief.map(([t, d]) => <li key={t}><Icon name="check-circle" /><div>{t}<span>{noStop(d)}</span></div></li>)}
              </ul>
            </div>
          </div>
        </section>

        <RfqSection industry={i} />

        <section className="section" aria-labelledby="rel-title">
          <div className="container">
            <div className="section-head"><h2 id="rel-title">Related industries</h2></div>
            <div className="related-grid">
              {related.map((x) => (
                <Link className="related-link" href={`/industries/${x.slug}/`} key={x.slug}>
                  <Icon name={x.icon} />{x.name}
                </Link>
              ))}
            </div>
            <p style={{ marginTop: "2rem" }}>
              <Link className="link-arrow" href="/#industries">View all 16 industries<Icon name="arrow-right" /></Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
