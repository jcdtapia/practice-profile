import { getContactEmail } from "@/lib/contact-email"

import type { Profile } from "./types"

const to: string = getContactEmail()

// PLACEHOLDER: replace everything here with your own details.
export const profile: Profile = {
  name: "John Christian Tapia",
  nickname: "Taps",
  role: "Web Developer",
  intro:
    "I build fast, accessible websites and web apps with React, Next.js, and TypeScript.",
  about: [
    "I'm a web developer who enjoys turning ideas into clean, useful products. I care about good design, readable code, and websites that work for everyone.",
    "Right now I'm focused on the React and Next.js ecosystem, and I'm open to full-time roles and freelance projects.",
    "Outside of code, write one sentence about a hobby or something that makes you you.",
  ],
  facts: [
    { label: "Experience", value: "2+ years" },
    { label: "Focus", value: "React, design systems, accessibility" },
  ],
  location: "Cavite, Philippines",
  photo: "/images/profile-pic.webp",
  resume: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/jcdtapia",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/johnchristiantapia",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: `mailto:${to}`,
      icon: "mail",
    },
  ],
}
