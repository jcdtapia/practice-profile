import type { Project } from "./types"

// PLACEHOLDER: replace with your real projects. Images live in /public/images/projects.
export const projects: Project[] = [
  {
    slug: "task-tracker",
    title: "Task Tracker",
    summary:
      "A to-do app with drag-and-drop boards, due dates, and offline support.",
    image: "/images/projects/task-tracker.svg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/task-tracker",
    updated: "2026-11-01",
    details: {
      role: "Solo project: design, front end, and deployment.",
      problem:
        "Describe the problem. Who had it, and why did existing tools fall short?",
      solution:
        "Describe what you built and the key decisions you made. Mention one or two technical challenges and how you solved them.",
      learned:
        "Describe what you learned, or what you would do differently next time.",
      gallery: [],
    },
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    summary:
      "Shows the 7-day forecast for any city, with charts and saved locations.",
    image: "/images/projects/weather-dashboard.svg",
    tags: ["React", "REST API", "Charts"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/weather-dashboard",
    updated: "2026-09-15",
    details: {
      role: "Solo project.",
      problem: "Describe the problem this project solves.",
      solution: "Describe how you built it.",
      learned: "Describe what you learned.",
      gallery: [],
    },
  },
  {
    slug: "store-landing-page",
    title: "Store Landing Page",
    summary:
      "A responsive landing page for a local business, built from a Figma design.",
    image: "/images/projects/store-landing-page.svg",
    tags: ["HTML", "CSS", "Figma"],
    liveUrl: "https://example.com",
    updated: "2026-06-20",
    details: {
      role: "Freelance project for a client.",
      problem: "Describe what the client needed.",
      solution: "Describe what you delivered.",
      learned: "Describe what you learned.",
      gallery: [],
    },
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
