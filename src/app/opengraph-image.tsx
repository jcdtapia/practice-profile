import { profile } from "@/content/profile"
import { defaultOg, ogSize, renderOgImage } from "@/lib/og-image"

export const alt = `${profile.name}, ${profile.role}`
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage(defaultOg)
}
