import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, priority: 1 },
    { url: `${SITE_URL}/working-with-me`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/relocating`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/trust-and-probate`, lastModified, priority: 0.8 },
  ];
}
