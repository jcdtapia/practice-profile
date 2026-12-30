import { profile } from "@/content/profile"
import { getProject, projects } from "@/content/projects"
import { defaultOg, ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Project preview"
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return renderOgImage(defaultOg)
  return renderOgImage({
    eyebrow: `Project by ${profile.name}`,
    title: project.title,
    subtitle: project.summary,
  })
}
