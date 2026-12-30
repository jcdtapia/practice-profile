import type { Project } from "./types"

// PLACEHOLDER: replace with your real projects. Images live in /public/images/projects.
export const projects: Project[] = [
  {
    slug: "ledgerly",
    title: "Ledgerly",
    year: "2026",
    role: "Lead Frontend",
    summary:
      "A finance dashboard for small teams. Rebuilt the charting layer with virtualised tables, cutting interaction latency by 62%.",
    image: "/images/projects/ledgerly.svg",
    tags: ["Next.js", "TypeScript", "D3", "TanStack Table"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/ledgerly",
    updated: "2026-11-01",
    details: {
      role: "Describe what you did on this project as lead frontend.",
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
    slug: "orbit-ui",
    title: "Orbit UI",
    year: "2025",
    role: "Creator",
    summary:
      "An open-source, headless component library with 40+ accessible primitives and a token-driven theming engine.",
    image: "/images/projects/orbit-ui.svg",
    tags: ["React", "Radix", "Storybook", "Vitest"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/your-username/orbit-ui",
    updated: "2025-10-01",
    details: {
      role: "Describe what you did on this project as creator.",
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
    slug: "wayfare",
    title: "Wayfare",
    year: "2024",
    role: "Frontend Engineer",
    summary:
      "A travel booking flow redesigned for mobile-first users. Conversion up 18% after the new step-by-step checkout.",
    image: "/images/projects/wayfare.svg",
    tags: ["React Native Web", "Zustand", "Framer Motion"],
    liveUrl: "https://example.com",
    updated: "2024-09-01",
    details: {
      role: "Describe what you did on this project as frontend engineer.",
      problem:
        "Describe the problem. Who had it, and why did existing tools fall short?",
      solution:
        "Describe what you built and the key decisions you made. Mention one or two technical challenges and how you solved them.",
      learned:
        "Describe what you learned, or what you would do differently next time.",
      gallery: [],
    },
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
