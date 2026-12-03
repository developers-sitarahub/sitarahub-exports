import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header rfq={false} />
      <main id="main" className="section">
        <div className="container prose">
          <h1>Page not found</h1>
          <p>The page you asked for isn&apos;t here. Try the <Link href="/#industries">industry directory</Link> or <Link href="/#rfq">send us your requirement</Link>.</p>
        </div>
      </main>
      <Footer rfq={false} />
    </>
  );
}
