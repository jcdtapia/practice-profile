import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { SocialIcon } from "@/components/social-icon"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/content/types"

const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium underline underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"

// The title link's ::after covers the card, so the whole card opens the project.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card text-card-foreground transition-shadow duration-150 ease-out hover:shadow-md hover:ring-2 hover:ring-primary has-[a[data-card-link]:focus-visible]:ring-2 has-[a[data-card-link]:focus-visible]:ring-ring">
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={900}
        unoptimized={project.image.endsWith(".svg")}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-video w-full bg-media object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="-mb-2 text-sm text-muted-foreground">
          {project.year} · {project.role}
        </p>
        <h3 className="text-xl leading-[1.4] font-semibold">
          <Link
            href={`/projects/${project.slug}`}
            data-card-link
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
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
          <span
            aria-hidden
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4 group-hover:decoration-2"
          >
            Details
            <ArrowRightIcon className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} relative z-10`}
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
              className={`${linkClass} relative z-10`}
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
