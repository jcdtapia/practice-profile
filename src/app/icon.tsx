import { ImageResponse } from "next/og"

import { activePalette } from "@/content/theme"
import { getPalette } from "@/lib/palettes"

// Browser tab icon, drawn in the live palette's dark colors.
export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default function Icon() {
  const { dark } = getPalette(activePalette)
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
        background: dark.main,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24">
        <path
          d="M5 18V6l7 7 7-7v12"
          fill="none"
          stroke={dark.bold}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    size,
  )
}
