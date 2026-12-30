import { profile } from "@/content/profile"

/**
 * The public address of the site. Set NEXT_PUBLIC_SITE_URL once you have a domain.
 * On Vercel it falls back to the production URL Vercel provides.
 * `||` (not `??`) so an empty value, like `NEXT_PUBLIC_SITE_URL=`, also falls back.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const siteTitle = `${profile.name} | ${profile.role}`
export const siteDescription = profile.intro

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
]

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("")
}
