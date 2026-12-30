import { BriefcaseIcon, DownloadIcon, GraduationCapIcon } from "lucide-react"

import { Section } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"
import { experience } from "@/content/experience"
import { profile } from "@/content/profile"

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative flex flex-col gap-12 border-l-2 border-secondary pl-8">
        {experience.map((item) => {
          const Icon = item.kind === "work" ? BriefcaseIcon : GraduationCapIcon
          return (
            <li key={`${item.title}-${item.start}`} className="relative">
              <span
                aria-hidden
                className="absolute top-0 -left-[3.0625rem] grid size-8 place-items-center rounded-full bg-secondary text-secondary-foreground"
              >
                <Icon className="size-4" />
              </span>
              <p className="font-mono text-xs font-medium text-muted-foreground">
                {item.start} – {item.end}
                <span className="sr-only">
                  , {item.kind === "work" ? "work" : "education"}
                </span>
              </p>
              <h3 className="mt-1 text-xl leading-[1.4] font-semibold">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.organization}</p>
              <ul className="mt-3 flex max-w-prose list-disc flex-col gap-1 pl-5 leading-[1.6]">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
      <a
        href={profile.resume}
        download
        className={buttonVariants({ className: "mt-12" })}
      >
        <DownloadIcon aria-hidden />
        Download full resume (PDF)
      </a>
    </Section>
  )
}
