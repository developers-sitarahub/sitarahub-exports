import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Attribution from "@/components/Attribution";
import ScrollFill from "@/components/ScrollFill";
import { SITE } from "@/lib/data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Sitarahub Exports — Source from India, manufacture with confidence",
    template: "%s | Sitarahub Exports",
  },
  description:
    "Merchant exporter, sourcing partner and contract manufacturing facilitator for overseas businesses. Explore 16 industries and submit your requirement.",
  openGraph: { type: "website", siteName: SITE.name },
};

export const viewport: Viewport = { themeColor: "#E4E5EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`no-js ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Media starts greyscale only when JS can colour it back in */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <ScrollFill />
        <Attribution />
      </body>
    </html>
  );
}
