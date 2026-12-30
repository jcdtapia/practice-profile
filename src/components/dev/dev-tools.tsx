import type { PaletteId } from "@/lib/palettes"

/**
 * Owner-only tools. In a production build `process.env.NODE_ENV` is
 * "production", so the import below is dead code and the panel is
 * never bundled or sent to visitors.
 */
export async function DevTools({ livePalette }: { livePalette: PaletteId }) {
  if (process.env.NODE_ENV !== "development") return null
  const { PalettePanel } = await import("./palette-panel")
  return <PalettePanel live={livePalette} />
}
