/**
 * The 8 palettes from DESIGN.md. This file is the single source of truth:
 * the site's CSS, the share image, the tab icon, and the palette panel all read from it.
 *
 * Each mode has three colors (60/30/10 rule):
 *   main   -> page background
 *   second -> cards, sections, dividers
 *   bold   -> primary buttons, links, focus rings
 * Text uses the other mode's main color.
 */
export const palettes = [
  {
    id: "midnight",
    name: "Midnight",
    light: { main: "#f4f6fb", second: "#c9d6ee", bold: "#945600" },
    dark: { main: "#12182b", second: "#2c3a5e", bold: "#f5a623" },
  },
  {
    id: "pine",
    name: "Pine",
    light: { main: "#f3f8f4", second: "#bfd3c4", bold: "#4a6300" },
    dark: { main: "#10241d", second: "#2f4f43", bold: "#d4f04a" },
  },
  {
    id: "coffee",
    name: "Coffee",
    light: { main: "#faf4ec", second: "#e2cdb8", bold: "#a03f18" },
    dark: { main: "#231815", second: "#4a342b", bold: "#ffb07c" },
  },
  {
    id: "plum",
    name: "Plum",
    light: { main: "#f8f4fa", second: "#d9c6e3", bold: "#b0322a" },
    dark: { main: "#221427", second: "#472b50", bold: "#ff7f6b" },
  },
  {
    id: "matcha",
    name: "Matcha",
    light: { main: "#f7f5ec", second: "#a9bf8a", bold: "#b93e17" },
    dark: { main: "#1a2015", second: "#3c4a2c", bold: "#ff9466" },
  },
  {
    id: "cobalt",
    name: "Cobalt",
    light: { main: "#f5f7fa", second: "#bdd3e8", bold: "#1f45c4" },
    dark: { main: "#0e1526", second: "#263b5e", bold: "#7fa8ff" },
  },
  {
    id: "rose",
    name: "Rose",
    light: { main: "#f1eae0", second: "#ddb3ae", bold: "#7a1f35" },
    dark: { main: "#211316", second: "#4d2a33", bold: "#f29ca8" },
  },
  {
    id: "tangerine",
    name: "Tangerine",
    light: { main: "#f2f2f0", second: "#d3d5d6", bold: "#b0380a" },
    dark: { main: "#17191b", second: "#2e3135", bold: "#ff7a45" },
  },
] as const

export type Palette = (typeof palettes)[number]
export type PaletteId = Palette["id"]

export function isPaletteId(value: unknown): value is PaletteId {
  return palettes.some((palette) => palette.id === value)
}

export function getPalette(id: PaletteId): Palette {
  return palettes.find((palette) => palette.id === id) ?? palettes[0]
}

/**
 * CSS custom properties for every palette, keyed by the data-palette
 * attribute on <html>. globals.css maps these to shadcn/ui's variables.
 */
export function paletteCss() {
  return palettes
    .map(
      ({ id, light, dark }) =>
        `html[data-palette="${id}"]{--main:${light.main};--second:${light.second};--bold:${light.bold};--text:${dark.main}}` +
        `html[data-palette="${id}"].dark{--main:${dark.main};--second:${dark.second};--bold:${dark.bold};--text:${light.main}}`,
    )
    .join("\n")
}
