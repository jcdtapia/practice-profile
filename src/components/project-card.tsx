import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { SocialIcon } from "@/components/social-icon"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/content/types"

const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium underline underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-card text-card-foreground transition-shadow duration-150 ease-out hover:shadow-md">
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={900}
        unoptimized={project.image.endsWith(".svg")}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="aspect-video w-full bg-media object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl leading-[1.4] font-semibold">
          <Link
            href={`/projects/${project.slug}`}
            className="rounded-md hover:underline focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="line-clamp-2 leading-[1.6]">{project.summary}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline" className="border-foreground/30">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-6 pt-2">
          <Link href={`/projects/${project.slug}`} className={linkClass}>
            Details
            <span className="sr-only"> about {project.title}</span>
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Live demo
              <span className="sr-only"> of {project.title}</span>
              <ArrowUpRightIcon className="size-4" aria-hidden />
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <SocialIcon icon="github" className="size-4" />
              Code
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
