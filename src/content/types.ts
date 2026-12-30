export type SocialLink = {
  label: string
  href: string
  icon: "github" | "linkedin" | "mail"
}

export type Profile = {
  name: string
  nickname?: string
  role: string
  intro: string
  /** Paragraphs for the About section. */
  about: string[]
  facts: { label: string; value: string }[]
  location: string
  /** Path inside /public, e.g. "/images/profile.webp". Leave empty to show initials. */
  photo?: string
  resume: string
  socials: SocialLink[]
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export type ExperienceItem = {
  kind: "work" | "education"
  title: string
  organization: string
  start: string
  end: string
  points: string[]
}

export type Project = {
  slug: string
  title: string
  year: string
  role: string
  summary: string
  /** Path inside /public, 16:9. */
  image: string
  tags: string[]
  liveUrl?: string
  codeUrl?: string
  /** Used for the sitemap, format YYYY-MM-DD. */
  updated: string
  details: {
    role: string
    problem: string
    solution: string
    learned: string
    /** Extra screenshots, paths inside /public, 16:9. */
    gallery: string[]
  }
}
