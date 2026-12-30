import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ProjectCard } from "@/components/project-card"
import { projects } from "@/content/projects"

const project = projects[0]

describe("ProjectCard", () => {
  afterEach(cleanup)

  it("makes the title the one link to the project page", () => {
    render(<ProjectCard project={project} />)
    const pageLinks = screen
      .getAllByRole("link")
      .filter(
        (link) => link.getAttribute("href") === `/projects/${project.slug}`,
      )
    expect(pageLinks).toHaveLength(1)
    expect(pageLinks[0].textContent).toBe(project.title)
    expect(pageLinks[0].hasAttribute("data-card-link")).toBe(true)
  })

  it("keeps Live demo and Code as their own links in a new tab", () => {
    render(
      <ProjectCard
        project={{
          ...project,
          liveUrl: "https://demo.test",
          codeUrl: "https://code.test",
        }}
      />,
    )
    for (const name of [/live demo/i, /code/i]) {
      const link = screen.getByRole("link", { name })
      expect(link.getAttribute("target")).toBe("_blank")
      expect(link.getAttribute("rel")).toBe("noopener noreferrer")
    }
  })

  it("hides Live demo and Code when a project has no links", () => {
    render(
      <ProjectCard
        project={{ ...project, liveUrl: undefined, codeUrl: undefined }}
      />,
    )
    expect(screen.queryByRole("link", { name: /live demo/i })).toBeNull()
    expect(screen.queryByRole("link", { name: /code/i })).toBeNull()
  })

  it("shows year and role", () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByText(`${project.year} · ${project.role}`)).toBeTruthy()
  })
})
