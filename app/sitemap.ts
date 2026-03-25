import type { MetadataRoute } from "next";
import { REGIONS } from "@/lib/regions-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pompe-a-chaleur-france.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Pages statiques prioritaires ──────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,                                               lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE_URL}/guide-pompe-a-chaleur`,                    lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/comparatif-pac-air-eau-air-air`,           lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Nouvelles pages SEO "pépites"
    { url: `${SITE_URL}/pac-air-eau-vs-chaudiere-granules`,        lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/reste-a-charge-pompe-a-chaleur-1-euro-2026`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`,                                  lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  // ── Pages régions ──────────────────────────────────────────────────────────
  const regionPages: MetadataRoute.Sitemap = Object.values(REGIONS).map((r) => ({
    url: `${SITE_URL}/installateur/${r.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // ── Pages villes (longue traîne locale – priorité SEO maximale) ───────────
  const villePages: MetadataRoute.Sitemap = Object.values(REGIONS).flatMap((r) =>
    r.villes.map((v) => ({
      url: `${SITE_URL}/installateur/${r.slug}/${v.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85, // Plus haute que la région → concurrence plus faible
    }))
  );

  return [...staticPages, ...regionPages, ...villePages];
}
