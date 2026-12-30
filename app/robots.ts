import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/account", "/api/", "/cart", "/checkout/", "/login", "/login-sign-up"],
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
