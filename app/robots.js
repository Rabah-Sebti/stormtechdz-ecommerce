import { locales } from "@/config";

export default function robots() {
  const sitemapUrls = locales.map(
    (locale) => `https://stormtechdz.com/${locale}/products/sitemap.xml`
  );
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    // sitemap: "https://stormtechdz.com/sitemap.xml",
    sitemap: [
      "https://stormtechdz.com/sitemap.xml", // Main sitemap
      ...sitemapUrls, // Locale-specific sitemaps
    ],
  };
}
