import type { MetadataRoute } from "next";
import { SITE_URL } from "~/app/_constants/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/analytics-test", "/telemetry-test"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
