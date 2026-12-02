import type { MetadataRoute } from "next";

import { CASE_ORDER } from "@/components/case/cases";
import { LANDING } from "@/components/landing/content";

// The landing page, About, the case studies and the side quests. /contact, /writing and the
// /work index are retired and deliberately left out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: LANDING.url, changeFrequency: "monthly", priority: 1 },
    { url: `${LANDING.url}/about`, changeFrequency: "yearly", priority: 0.7 },
    ...CASE_ORDER.map((slug) => ({
      url: `${LANDING.url}/work/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: `${LANDING.url}/side-quests`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${LANDING.url}/side-quests/scents-by-biba`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
