import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/api/", "/owner", "/portal/"];
  return {
    rules: [
      { userAgent: "Googlebot", allow: "/", disallow: disallowed },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: disallowed },
      { userAgent: "ChatGPT-User", allow: "/", disallow: disallowed },
      { userAgent: "PerplexityBot", allow: "/", disallow: disallowed },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: disallowed },
      { userAgent: "*", allow: "/", disallow: disallowed },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
