import { describe, expect, it } from "vitest"

import { getPalette, isPaletteId, paletteCss, palettes } from "@/lib/palettes"

describe("palettes", () => {
  it("has unique ids", () => {
    const ids = palettes.map((palette) => palette.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("knows Zinc", () => {
    expect(isPaletteId("zinc")).toBe(true)
    expect(getPalette("zinc").name).toBe("Zinc")
  })

  it("falls back to the first palette for an unknown id", () => {
    // @ts-expect-error testing a value outside PaletteId
    expect(getPalette("nope")).toBe(palettes[0])
  })
})

describe("paletteCss", () => {
  const css = paletteCss()

  it("uses Zinc's onBold and ink in light mode", () => {
    expect(css).toContain(
      'html[data-palette="zinc"]{--main:#fafafa;--second:#e4e4e7;--bold:#a3e635;--on-bold:#18181b;--ink:#4d7c0f;',
    )
  })

  it("defaults onBold to main and ink to bold", () => {
    expect(css).toContain(
      'html[data-palette="pine"].dark{--main:#10241d;--second:#2f4f43;--bold:#d4f04a;--on-bold:#10241d;--ink:#d4f04a;',
    )
  })

  it("gives every palette band rules for both modes", () => {
    for (const { id } of palettes) {
      expect(css).toContain(`html[data-palette="${id}"] .band{`)
      expect(css).toContain(`html[data-palette="${id}"].dark .band{`)
    }
  })
})
