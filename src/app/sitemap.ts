import type { MetadataRoute } from "next";
import { getLandingSlugs } from "@/data/landings";
import { siteUrl } from "@/lib/seo";

/**
 * HTML pages Google should crawl. /prodej-domu-vodice is a permanent
 * redirect to / (same content) — listing it would waste crawl on a duplicate.
 * JSON and llms.txt stay public, but they are not search landing pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const landings = getLandingSlugs()
    .filter((slug) => slug !== "prodej-domu-vodice")
    .map((slug) => ({
      url: `${siteUrl}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...landings,
  ];
}
