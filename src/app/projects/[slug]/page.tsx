import { Suspense } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react"

import { Container } from "@/components/section"
import { SocialIcon } from "@/components/social-icon"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { getProject, projects } from "@/content/projects"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  }
}

// The page frame doesn't depend on which project is open, so it can be
// prefetched once and reused for every project link. The project itself
// loads inside <Suspense> (every project is pre-built, so this is near instant).
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <article className="py-16 md:py-24">
      <Container>
        <Link
          href="/#projects"
          className={buttonVariants({ variant: "ghost", className: "-ml-5" })}
        >
          <ArrowLeftIcon aria-hidden />
          All projects
        </Link>
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectDetails params={params} />
        </Suspense>
      </Container>
    </article>
  )
}

function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="mt-8">
      <div className="h-10 w-2/3 max-w-md animate-pulse rounded-md bg-secondary motion-reduce:animate-none" />
      <div className="mt-4 h-6 w-full max-w-2xl animate-pulse rounded-md bg-secondary motion-reduce:animate-none" />
      <div className="mt-12 aspect-video w-full animate-pulse rounded-lg bg-secondary motion-reduce:animate-none" />
    </div>
  )
}

async function ProjectDetails({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"]
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const sections = [
    { title: "My role", body: project.details.role },
    { title: "The problem", body: project.details.problem },
    { title: "What I built", body: project.details.solution },
    { title: "What I learned", body: project.details.learned },
  ]

  return (
    <>
      <header className="mt-8 max-w-3xl">
        <h1 className="text-3xl leading-[1.2] font-bold tracking-tight md:text-4xl md:leading-[1.2]">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-[1.6] text-muted-foreground md:text-xl md:leading-[1.6]">
          {project.summary}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary">{tag}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants()}
            >
              Live demo
              <ArrowUpRightIcon aria-hidden />
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary" })}
            >
              <SocialIcon icon="github" className="size-4" />
              View code
            </a>
          )}
        </div>
      </header>

      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={900}
        priority
        unoptimized={project.image.endsWith(".svg")}
        sizes="(min-width: 1152px) 1088px, 100vw"
        className="mt-12 aspect-video w-full rounded-lg bg-media object-cover"
      />

      <div className="mt-12 flex max-w-prose flex-col gap-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl leading-[1.25] font-semibold md:text-3xl md:leading-[1.25]">
              {section.title}
            </h2>
            <p className="mt-3 leading-[1.6]">{section.body}</p>
          </section>
        ))}
      </div>

      {project.details.gallery.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl leading-[1.25] font-semibold md:text-3xl md:leading-[1.25]">
            Screenshots
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {project.details.gallery.map((src, index) => (
              <li key={src}>
                <Image
                  src={src}
                  alt={`${project.title} screenshot ${index + 1}`}
                  width={1600}
                  height={900}
                  unoptimized={src.endsWith(".svg")}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-video w-full rounded-lg bg-media object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
