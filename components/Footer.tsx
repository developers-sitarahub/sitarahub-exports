import Link from "next/link";
import { FOOTER_HORIZON } from "@/lib/art";
import { INDUSTRIES, SITE } from "@/lib/data";
import { Brand } from "./Header";
import MobileCta from "./MobileCta";

export default function Footer({ rfq = true }: { rfq?: boolean }) {
  const rfqHref = rfq ? "#rfq" : "/#rfq";
  const col = (group: "consumer" | "industrial") =>
    INDUSTRIES.filter((i) => i.group === group).map((i) => (
      <li key={i.slug}>
        <Link href={`/industries/${i.slug}/`}>{i.name}</Link>
      </li>
    ));

  return (
    <>
      <footer className="site-footer">
        {/* Dusk horizon: water shimmer and ships sailing, pure CSS animation */}
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: FOOTER_HORIZON }} />
        <div className="container footer-grid">
          <div>
            <Brand />
            <p className="footer-tag">Source from India, manufacture with confidence, deliver worldwide</p>
            <p className="footer-meta">Merchant exporter, sourcing partner and contract manufacturing facilitator</p>
            <p className="footer-meta">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <div className="footer-col">
            <h2>Consumer goods</h2>
            <ul>{col("consumer")}</ul>
          </div>
          <div className="footer-col">
            <h2>Industrial goods</h2>
            <ul>{col("industrial")}</ul>
          </div>
          <div className="footer-col">
            <h2>Company</h2>
            <ul>
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/#process">How we work</Link></li>
              <li><Link href="/#why">Why work with us</Link></li>
              <li><a href={rfqHref}>Submit a requirement</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-legal">
          <p>
            &copy; {new Date().getFullYear()} {SITE.legal_entity} · Entity details and export registrations listed here once verified
          </p>
          <ul>
            <li><Link href="/privacy/">Privacy notice</Link></li>
            <li><Link href="/terms/">Terms of use</Link></li>
          </ul>
        </div>
      </footer>
      <MobileCta href={rfqHref} />
    </>
  );
}
