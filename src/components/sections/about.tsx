import { Section } from "@/components/section"
import { Badge } from "@/components/ui/badge"
import { profile } from "@/content/profile"
import { skillGroups } from "@/content/skills"

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="flex max-w-prose flex-col gap-4 leading-[1.6]">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div>
          <h3 className="text-xl leading-[1.4] font-semibold">Skills</h3>
          <dl className="mt-3 flex flex-col gap-6">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <dt className="text-sm font-medium text-muted-foreground">
                  {group.title}
                </dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <Badge variant="secondary">{skill}</Badge>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
