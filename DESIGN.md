# Web Profile Color Palettes (Light + Dark)

Eight options. Each one has a light set and a matching dark set, so the site keeps the same character when the mode switches.

## Overview

| #   | Option    | Mode  | Main (60%)              | Secondary (30%)           | Bold (10%)                |
| --- | --------- | ----- | ----------------------- | ------------------------- | ------------------------- |
| 1   | Midnight  | Light | Moonlight `#F4F6FB`     | Periwinkle mist `#C9D6EE` | Burnt amber `#945600`     |
|     |           | Dark  | Midnight blue `#12182B` | Slate blue `#2C3A5E`      | Marigold `#F5A623`        |
| 2   | Pine      | Light | Mint cream `#F3F8F4`    | Sage `#BFD3C4`            | Moss green `#4A6300`      |
|     |           | Dark  | Deep pine `#10241D`     | Eucalyptus `#2F4F43`      | Chartreuse `#D4F04A`      |
| 3   | Coffee    | Light | Cream `#FAF4EC`         | Latte `#E2CDB8`           | Terracotta `#A03F18`      |
|     |           | Dark  | Espresso `#231815`      | Mocha `#4A342B`           | Apricot `#FFB07C`         |
| 4   | Plum      | Light | Lavender mist `#F8F4FA` | Lilac `#D9C6E3`           | Brick coral `#B0322A`     |
|     |           | Dark  | Aubergine `#221427`     | Plum `#472B50`            | Coral `#FF7F6B`           |
| 5   | Matcha    | Light | Rice milk `#F7F5EC`     | Matcha green `#A9BF8A`    | Persimmon `#B93E17`       |
|     |           | Dark  | Dark moss `#1A2015`     | Olive `#3C4A2C`           | Soft persimmon `#FF9466`  |
| 6   | Cobalt    | Light | Porcelain `#F5F7FA`     | Powder blue `#BDD3E8`     | Cobalt `#1F45C4`          |
|     |           | Dark  | Ink navy `#0E1526`      | Steel blue `#263B5E`      | Sky blue `#7FA8FF`        |
| 7   | Rose      | Light | Oat `#F1EAE0`           | Dusty rose `#DDB3AE`      | Burgundy `#7A1F35`        |
|     |           | Dark  | Black cherry `#211316`  | Mulberry `#4D2A33`        | Rose pink `#F29CA8`       |
| 8   | Tangerine | Light | Cloud gray `#F2F2F0`    | Silver `#D3D5D6`          | Burnt tangerine `#B0380A` |
|     |           | Dark  | Charcoal `#17191B`      | Graphite `#2E3135`        | Tangerine `#FF7A45`       |

## Best fit

| Feel                       | Options |
| -------------------------- | ------- |
| Developer or tech          | 1, 2    |
| Designer or creative       | 4, 8    |
| Warm and personal          | 3, 5, 7 |
| Corporate or client-facing | 6       |

## Color usage

| Use                                                | Color                                                                      |
| -------------------------------------------------- | -------------------------------------------------------------------------- |
| Page background                                    | Main                                                                       |
| Cards, sections, dividers                          | Secondary                                                                  |
| Primary button, links, active nav item, focus ring | Bold                                                                       |
| Body text and headings                             | The other mode's main color, or close to it (dark on light, light on dark) |
| Muted text (dates, captions)                       | Text color at 80% opacity                                                  |
| Input borders                                      | Text color at 65% opacity                                                  |
| Error                                              | Light `#87090F`, dark `#FFB4AB`                                            |
| Success                                            | Light `#07482A`, dark `#7FE0A8`                                            |

- On cards, small text and links use the text color (links underlined), because some bold and secondary pairs are hard to read together.
- Error and success messages always include an icon or label, never color alone.

## Units: px, rem and em

| Unit  | Relative to                                                           | Use it for                                                     |
| ----- | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| `px`  | Nothing, it stays fixed                                               | Borders, focus rings, icon strokes, shadows                    |
| `rem` | The root font size (16px by default)                                  | **The default:** font sizes, spacing, widths, heights, radius  |
| `em`  | The element's own font size, or its parent's when setting `font-size` | Letter spacing, and padding or icons that grow with their text |

- `rem = px / 16`
- `em = px / font size in px`
- `em` values below are for 16px text unless the table says otherwise. Some are rounded.
- Tailwind's text, spacing and radius classes already output `rem`.

## Typography

- **Headings and body:** Geist Sans, then `system-ui, sans-serif`
- **Code and small tech labels:** Geist Mono, then `ui-monospace, monospace`

| Style                        | Screen  | px   | rem      | em      | Line height | Weight | Tailwind size |
| ---------------------------- | ------- | ---- | -------- | ------- | ----------- | ------ | ------------- |
| Display (hero name)          | Mobile  | 36px | 2.25rem  | 2.25em  | 1.1         | 700    | `text-4xl`    |
|                              | Desktop | 48px | 3rem     | 3em     | 1.1         | 700    | `md:text-5xl` |
| H1 (page title)              | Mobile  | 30px | 1.875rem | 1.875em | 1.2         | 700    | `text-3xl`    |
|                              | Desktop | 36px | 2.25rem  | 2.25em  | 1.2         | 700    | `md:text-4xl` |
| H2 (section title)           | Mobile  | 24px | 1.5rem   | 1.5em   | 1.25        | 600    | `text-2xl`    |
|                              | Desktop | 30px | 1.875rem | 1.875em | 1.25        | 600    | `md:text-3xl` |
| H3 (card title)              | All     | 20px | 1.25rem  | 1.25em  | 1.4         | 600    | `text-xl`     |
| Lead (hero intro)            | Mobile  | 18px | 1.125rem | 1.125em | 1.6         | 400    | `text-lg`     |
|                              | Desktop | 20px | 1.25rem  | 1.25em  | 1.6         | 400    | `md:text-xl`  |
| Body, input text             | All     | 16px | 1rem     | 1em     | 1.6         | 400    | `text-base`   |
| Small (buttons, labels, nav) | All     | 14px | 0.875rem | 0.875em | 1.4         | 500    | `text-sm`     |
| Caption (dates, tags)        | All     | 12px | 0.75rem  | 0.75em  | 1.4         | 500    | `text-xs`     |

- "Desktop" starts at the `md` breakpoint.
- Line height is a plain number, so it scales with the text. Set it at each breakpoint (`leading-[1.1] md:leading-[1.1]`), because Tailwind's text sizes also set one.
- Display and H1 use `-0.025em` letter spacing (`tracking-tight`).
- Limit paragraphs to `65ch`, about 65 characters per line (`max-w-prose`).
- Use one H1 per page and don't skip heading levels.

## Spacing

| px   | rem     | em     | Tailwind | Use                                                             |
| ---- | ------- | ------ | -------- | --------------------------------------------------------------- |
| 4px  | 0.25rem | 0.25em | `1`      | Icon to label in tags                                           |
| 8px  | 0.5rem  | 0.5em  | `2`      | Icon to text, between tags                                      |
| 12px | 0.75rem | 0.75em | `3`      | Heading to its paragraph                                        |
| 16px | 1rem    | 1em    | `4`      | Between form fields and paragraphs, page side padding on mobile |
| 24px | 1.5rem  | 1.5em  | `6`      | Card padding, gap between cards, page side padding on tablet    |
| 32px | 2rem    | 2em    | `8`      | Section title to content, page side padding on desktop          |
| 48px | 3rem    | 3em    | `12`     | Between groups inside a section                                 |
| 64px | 4rem    | 4em    | `16`     | Section top and bottom padding on mobile                        |
| 96px | 6rem    | 6em    | `24`     | Section top and bottom padding on desktop                       |

## Layout

| Item                       | px     | rem   | em   | Tailwind            |
| -------------------------- | ------ | ----- | ---- | ------------------- |
| Page width (max, centered) | 1152px | 72rem | 72em | `max-w-6xl mx-auto` |
| Header height              | 64px   | 4rem  | 4em  | `h-16`              |

Design for mobile first, then add styles upward.

| Breakpoint | px     | rem   | em   | Typical device | Project grid |
| ---------- | ------ | ----- | ---- | -------------- | ------------ |
| Base       | 0      | 0     | 0    | Phone          | 1 column     |
| `sm`       | 640px  | 40rem | 40em | Large phone    | 1 column     |
| `md`       | 768px  | 48rem | 48em | Tablet         | 2 columns    |
| `lg`       | 1024px | 64rem | 64em | Laptop         | 3 columns    |
| `xl`       | 1280px | 80rem | 80em | Desktop        | 3 columns    |

## Shape and depth

Set shadcn/ui's `--radius` to `0.5rem`. Some versions work out the `rounded-*` sizes slightly differently, so treat these values as the target.

| Item                    | px   | rem       | em       | Tailwind     |
| ----------------------- | ---- | --------- | -------- | ------------ |
| Button and input radius | 6px  | 0.375rem  | 0.375em  | `rounded-md` |
| Image radius            | 8px  | 0.5rem    | 0.5em    | `rounded-lg` |
| Card and dialog radius  | 12px | 0.75rem   | 0.75em   | `rounded-xl` |
| Border width            | 1px  | 0.0625rem | 0.0625em | `border`     |

- **Tags and avatar:** fully round (`rounded-full`).
- **Shadows:** none on cards at rest, `shadow-md` on card hover, `shadow-lg` on menus and dialogs. They barely show in dark mode, so cards there rely on the secondary color.

## Components

| Button type | Look                 | Use                          |
| ----------- | -------------------- | ---------------------------- |
| Primary     | Bold background      | Main action, one per section |
| Secondary   | Secondary background | Supporting action            |
| Ghost       | No background        | Nav items, icon buttons      |

| Item                | Property               | px   | rem      | em      | Em base | Tailwind  |
| ------------------- | ---------------------- | ---- | -------- | ------- | ------- | --------- |
| Default button      | Height                 | 44px | 2.75rem  | 3.143em | 14px    | `h-11`    |
|                     | Side padding           | 20px | 1.25rem  | 1.429em | 14px    | `px-5`    |
| Large button (hero) | Height                 | 48px | 3rem     | 3.429em | 14px    | `h-12`    |
|                     | Side padding           | 24px | 1.5rem   | 1.714em | 14px    | `px-6`    |
| Icon button         | Width and height       | 44px | 2.75rem  | 3.143em | 14px    | `size-11` |
| Input               | Height                 | 44px | 2.75rem  | 2.75em  | 16px    | `h-11`    |
|                     | Side padding           | 12px | 0.75rem  | 0.75em  | 16px    | `px-3`    |
| Tag                 | Top and bottom padding | 4px  | 0.25rem  | 0.333em | 12px    | `py-1`    |
|                     | Side padding           | 10px | 0.625rem | 0.833em | 12px    | `px-2.5`  |

shadcn/ui buttons are shorter by default, so set these sizes in `components/ui/button.tsx`.

| State    | Style                                                               |
| -------- | ------------------------------------------------------------------- |
| Hover    | Background at 90% opacity, or an underline for links                |
| Focus    | 2px ring with a 2px gap in the main color (0.125rem / 0.125em each) |
| Disabled | 50% opacity, no pointer events                                      |
| Loading  | Spinner plus label, button keeps its width                          |

- **Inputs:** the label is always visible above the field.
- **Project card:** image, title, one or two lines of description, tags, then links.
- **Header:** sticky, with a menu button below the `md` breakpoint.

## Icons and images

| Item                   | px    | rem      | em      | Em base | Tailwind     |
| ---------------------- | ----- | -------- | ------- | ------- | ------------ |
| Icon in buttons        | 16px  | 1rem     | 1.143em | 14px    | `size-4`     |
| Icon in nav            | 20px  | 1.25rem  | 1.429em | 14px    | `size-5`     |
| Icon on its own        | 24px  | 1.5rem   | 1.5em   | 16px    | `size-6`     |
| Icon stroke            | 2px   | 0.125rem | 0.125em | 16px    | `stroke-2`   |
| Profile photo, mobile  | 160px | 10rem    | 10em    | 16px    | `size-40`    |
| Profile photo, desktop | 240px | 15rem    | 15em    | 16px    | `md:size-60` |

- **Icon set:** Lucide
- **Project images:** 16:9 ratio (`aspect-video`)
- **Format:** WebP or AVIF through `next/image`

## Motion

All motion uses `ease-out`.

| Use                 | Duration |
| ------------------- | -------- |
| Hover, color change | 150ms    |
| Menus, dialogs      | 200ms    |
| Section reveal      | 300ms    |

- Animate only opacity and transform, except for color changes.
- Turn off non-essential motion when the visitor prefers reduced motion (`motion-reduce:`).

## Accessibility

- Text contrast is at least 4.5:1. Input borders, icons and focus rings are at least 3:1.
- Everything clickable works by keyboard and is at least 44 x 44px (2.75 x 2.75rem) to tap.
- Informative images have alt text. Decorative images use `alt=""`.
- Icon-only buttons have an `aria-label`.
- Check every page in both light and dark mode, and with the browser font size set to 200%.
