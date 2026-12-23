import type { MetadataRoute } from "next";
import { SITE_URL } from "~/app/_constants/site-url";

// Add every public, indexable route here (see SEO.md). Private routes stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
