import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://urbumich.com";
const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/join/", priority: 0.9 },
  { path: "/apply/", priority: 0.9 },
  { path: "/projects/", priority: 0.8 },
  { path: "/about/", priority: 0.7 },
  { path: "/partner/", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: base + p.path, changeFrequency: "monthly", priority: p.priority }));
}
