"use server"

import { writeFile } from "node:fs/promises"
import path from "node:path"

import { getPalette, isPaletteId } from "@/lib/palettes"

export type SavePaletteResult = { ok: boolean; message: string }

/**
 * Saves the live palette by rewriting src/content/theme.ts.
 * Development only: on the live site this refuses to run
 * (and Vercel's servers can't write project files anyway).
 */
export async function saveActivePalette(
  id: unknown,
): Promise<SavePaletteResult> {
  if (process.env.NODE_ENV !== "development") {
    return { ok: false, message: "Palettes can only be saved in development." }
  }
  if (!isPaletteId(id)) {
    return { ok: false, message: "Unknown palette." }
  }

  const file = path.join(process.cwd(), "src", "content", "theme.ts")
  const source = `import type { PaletteId } from "@/lib/palettes"

// The palette every visitor sees. Change it with the palette panel
// (bottom-right corner while running \`npm run dev\`), or edit it by hand.
// Options: midnight, pine, coffee, plum, matcha, cobalt, rose, tangerine
export const activePalette: PaletteId = "${id}"
`

  try {
    await writeFile(file, source, "utf8")
  } catch (error) {
    console.error("Palette panel: could not write theme.ts", error)
    return { ok: false, message: "Couldn't save. Check the terminal." }
  }

  return {
    ok: true,
    message: `Saved ${getPalette(id).name}. Commit and push to publish it.`,
  }
}
