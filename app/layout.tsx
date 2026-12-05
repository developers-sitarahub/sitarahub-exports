import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Attribution from "@/components/Attribution";
import JsonLd from "@/components/JsonLd";
import ScrollFill from "@/components/ScrollFill";
import { SITE } from "@/lib/data";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_BASE, OG_IMAGE, SITE_KEYWORDS, siteGraph } from "@/lib/seo";
import "./globals.css";

// Search Console / Bing Webmaster ownership codes: set these in .env.local before building
const googleVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerify = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | SitaraHub Exports",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.domain }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "business",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { ...OG_BASE, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  verification: {
    ...(googleVerify && { google: googleVerify }),
    ...(bingVerify && { other: { "msvalidate.01": bingVerify } }),
  },
};

export const viewport: Viewport = { themeColor: "#E4E5EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`no-js ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Media starts greyscale only when JS can colour it back in */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
        <JsonLd data={siteGraph()} />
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
