import Link from "next/link";
import { FOOTER_HORIZON, FOOTER_STARS } from "@/lib/art";
import { SITE } from "@/lib/data";
import { Brand } from "./Header";
import MobileCta from "./MobileCta";

export default function Footer({ rfq = true }: { rfq?: boolean }) {
  const rfqHref = rfq ? "#rfq" : "/#rfq";

  return (
    <>
      <footer className="site-footer">
        {/* Dusk horizon: a ship crossing slowly at sunset, pure CSS */}
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: FOOTER_HORIZON }} />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: FOOTER_STARS }} />
        <div className="container footer-main">
          <div className="footer-contact">
            <Brand light />
            <p>
              <span>{SITE.contact_name}</span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={`tel:${SITE.phone}`}>{SITE.phone_display}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer-links">
              <li><Link href="/#industries">Industries</Link></li>
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/#process">Process</Link></li>
              <li><a href={rfqHref}>Contact us</a></li>
            </ul>
          </nav>
        </div>
        <div className="container footer-legal">
          <p>&copy; {new Date().getFullYear()} {SITE.legal_entity}</p>
          <ul>
            <li><Link href="/privacy/">Privacy</Link></li>
            <li><Link href="/terms/">Terms</Link></li>
          </ul>
        </div>
      </footer>
      <MobileCta href={rfqHref} />
    </>
  );
}
