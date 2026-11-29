import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/portofolio`, lastModified: now, priority: 0.8 },
    ...services.map((s) => ({
      url: `${site.url}/layanan/${s.slug}`,
      lastModified: now,
      priority: 0.7,
    })),
  ];
}
