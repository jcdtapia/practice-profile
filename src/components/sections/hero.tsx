import Image from "next/image"
import { ArrowDownIcon, DownloadIcon, MapPinIcon } from "lucide-react"

import { Container } from "@/components/section"
import { SectionLink } from "@/components/section-link"
import { buttonVariants } from "@/components/ui/button"
import { profile } from "@/content/profile"
import { initials } from "@/lib/site"

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-16 md:py-24">
      <Container className="flex flex-col-reverse items-center gap-12 md:flex-row md:justify-between">
        <div className="max-w-2xl text-center md:text-left">
          <p className="font-mono text-sm font-medium text-primary">
            {profile.role}
          </p>
          <h1
            id="hero-title"
            className="mt-3 text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl md:leading-[1.1]"
          >
            Hi, I&apos;m {profile.nickname ?? profile.name}.
          </h1>
          <p className="mt-4 max-w-prose text-lg leading-[1.6] text-muted-foreground md:text-xl md:leading-[1.6]">
            {profile.intro}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPinIcon className="size-4" aria-hidden />
            {profile.location}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <SectionLink
              href="/#projects"
              className={buttonVariants({ size: "lg" })}
            >
              View projects
              <ArrowDownIcon aria-hidden />
            </SectionLink>
            <a
              href={profile.resume}
              download
              className={buttonVariants({ size: "lg", variant: "secondary" })}
            >
              <DownloadIcon aria-hidden />
              Download resume
            </a>
          </div>
        </div>

        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            width={240}
            height={240}
            priority
            className="size-40 shrink-0 rounded-full object-cover md:size-60"
          />
        ) : (
          <div
            aria-hidden
            className="grid size-40 shrink-0 place-items-center rounded-full bg-secondary font-mono text-5xl font-bold text-secondary-foreground md:size-60 md:text-7xl"
          >
            {initials(profile.name)}
          </div>
        )}
      </Container>
    </section>
  )
}
