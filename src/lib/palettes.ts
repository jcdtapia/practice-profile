/**
 * The 8 palettes from DESIGN.md, plus Zinc. This file is the single source of truth:
 * the site's CSS, the share image, the tab icon, and the palette panel all read from it.
 *
 * Each mode has three colors (60/30/10 rule):
 *   main   -> page background
 *   second -> cards, sections, dividers
 *   bold   -> primary buttons, links, focus rings
 * Text uses the other mode's main color.
 *
 * Optional, for a bold color too light to hold white text or to be read on
 * the background (like Zinc's lime):
 *   onBold -> text on primary buttons (default: main)
 *   ink    -> the accent as text, links and focus outlines (default: bold)
 */
type Mode = {
  main: string
  second: string
  bold: string
  onBold?: string
  ink?: string
}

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
  {
    id: "zinc",
    name: "Zinc",
    light: {
      main: "#fafafa",
      second: "#e4e4e7",
      bold: "#a3e635",
      onBold: "#18181b",
      ink: "#4d7c0f",
    },
    dark: { main: "#09090b", second: "#27272a", bold: "#bef264" },
  },
] as const satisfies readonly {
  id: string
  name: string
  light: Mode
  dark: Mode
}[]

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
  const vars = (mode: Mode, text: string, main = mode.main) =>
    `--main:${main};--second:${mode.second};--bold:${mode.bold};` +
    `--on-bold:${mode.onBold ?? mode.main};--ink:${mode.ink ?? mode.bold};--text:${text}`

  return palettes
    .map(({ id, light, dark }) => {
      const page = `html[data-palette="${id}"]`
      return [
        `${page}{${vars(light, dark.main)}}`,
        `${page}.dark{${vars(dark, light.main)}}`,
        `${page} .band{${vars(dark, light.main)}}`,
        `${page}.dark .band{${vars(dark, light.main, `color-mix(in oklab,${dark.main},${dark.second} 45%)`)}}`,
      ].join("")
    })
    .join("\n")
}
