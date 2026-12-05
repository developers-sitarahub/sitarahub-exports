import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/data";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "weekly", priority: 1, images: [abs("/assets/media/hero-ship-1200.jpg")] },
    ...INDUSTRIES.map((i) => ({
      url: abs(`/industries/${i.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: abs("/privacy/"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: abs("/terms/"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
