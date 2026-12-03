import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header rfq={false} />
      <main id="main" className="section">
        <div className="container prose">
          <div className="draft-banner" role="note">
            <strong>Draft for legal review.</strong> This page outlines intended practice and must be replaced with text approved by counsel before launch.
          </div>
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <Footer rfq={false} />
    </>
  );
}
