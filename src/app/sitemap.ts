import type { MetadataRoute } from "next"

import { projects } from "@/content/projects"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = projects
    .map((p) => p.updated)
    .sort()
    .at(-1)
  return [
    { url: siteUrl, lastModified: latest, priority: 1 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: project.updated,
      priority: 0.8,
    })),
  ]
}
