import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { SALON_DEMO_PATH } from "@/lib/salon-demo";
import { services } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: `${SITE_URL}${SALON_DEMO_PATH}` },
    ...services.map(({ slug }) => ({
      url: `${SITE_URL}/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  for (const project of projects) {
    entries.push({
      url: `${SITE_URL}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    if (project.hasPrivacyPage) {
      entries.push({
        url: `${SITE_URL}/projects/${project.slug}/privacy`,
        changeFrequency: "yearly",
        priority: 0.3,
      });
    }
  }

  return entries;
}
