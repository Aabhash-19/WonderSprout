import type { MetadataRoute } from "next";
import { getProgrammes, getUpdates } from "@/lib/content/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const [programmes, updates] = await Promise.all([
    getProgrammes(),
    getUpdates(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/learning-approach",
    "/programmes",
    "/spaces",
    "/for-parents",
    "/updates",
    "/privacy",
    "/terms",
    "/accessibility",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/updates" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/programmes" ? 0.9 : 0.75,
  }));

  const programmeEntries: MetadataRoute.Sitemap = programmes.map((p) => ({
    url: `${baseUrl}/programmes/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const updateEntries: MetadataRoute.Sitemap = updates.map((u) => ({
    url: `${baseUrl}/updates/${u.slug}`,
    lastModified: new Date(u.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...programmeEntries, ...updateEntries];
}
