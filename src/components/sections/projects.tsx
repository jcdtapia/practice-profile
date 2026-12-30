import { ProjectCard } from "@/components/project-card"
import { Section } from "@/components/section"
import { projects } from "@/content/projects"

export function Projects() {
  return (
    <Section
      id="projects"
      title="Selected work"
      intro="A few things I've built. Open a project to read how I made it."
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
