import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const sitemap = configuredUrl
    ? `${configuredUrl.replace(/\/$/, "")}/sitemap.xml`
    : undefined;

  return {
    rules: { userAgent: "*", allow: "/" },
    ...(sitemap ? { sitemap } : {}),
  };
}
