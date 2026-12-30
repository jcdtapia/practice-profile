import { ImageResponse } from "next/og"

import { profile } from "@/content/profile"
import { activePalette } from "@/content/theme"
import { getPalette } from "@/lib/palettes"

export const ogSize = { width: 1200, height: 630 }

/** Share-preview picture (LinkedIn, Facebook, X) in the live palette's dark colors. */
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle: string
}) {
  const { light, dark } = getPalette(activePalette)
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: dark.main,
        color: light.main,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, color: dark.bold }}>
        {eyebrow}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 80, fontWeight: 700 }}>
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: light.second,
            maxWidth: 960,
          }}
        >
          {subtitle}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          height: 12,
          width: 160,
          borderRadius: 6,
          background: dark.bold,
        }}
      />
    </div>,
    ogSize,
  )
}

export const defaultOg = {
  eyebrow: profile.role,
  title: profile.name,
  subtitle: profile.intro,
}
