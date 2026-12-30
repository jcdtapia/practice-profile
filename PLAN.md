# Portfolio Website Plan

Decisions from the planning interview (2026-12-29). The visual rules (type, spacing, components, motion, accessibility) live in [DESIGN.md](DESIGN.md). This file covers **what** to build and **how**.

---

## 1. Goal and audience

| Item                | Decision                                                                      |
| ------------------- | ----------------------------------------------------------------------------- |
| Who I am            | Web / software developer                                                      |
| Main goals          | Get hired, get freelance clients, build a personal brand, and learn the stack |
| Who visits          | Recruiters, hiring managers, potential clients, other developers              |
| What they should do | Look at my projects and experience, download my resume, contact me            |
| Content status      | Nothing written yet: start with **placeholder content** and replace it later  |

---

## 2. Tech stack

| Part               | Choice                                      | What it does (plain words)                                         |
| ------------------ | ------------------------------------------- | ------------------------------------------------------------------ |
| Framework          | **Next.js** (App Router, latest stable)     | Builds the pages and makes the site fast                           |
| Language           | **TypeScript**                              | JavaScript that catches mistakes before you run the code           |
| Styling            | **Tailwind CSS**                            | Style elements with short class names right in the HTML            |
| UI components      | **shadcn/ui**                               | Ready-made buttons, cards, inputs, menus that you own and can edit |
| Icons              | **Lucide** (`lucide-react`)                 | Icon set that shadcn/ui already uses                               |
| Fonts              | **Geist Sans / Geist Mono** via `next/font` | Loads fonts fast with no layout jump                               |
| Light/dark mode    | **next-themes**                             | Remembers and switches the theme                                   |
| Contact form email | **Nodemailer** + Gmail SMTP                 | Sends form messages to my inbox through my Gmail account           |
| Form checking      | **Zod** + React `useActionState`            | Checks the form (e.g. valid email) and shows errors                |
| Analytics          | **Vercel Analytics**                        | Counts visitors, privacy-friendly                                  |
| Code quality       | **ESLint** + **Prettier**                   | Finds bugs and auto-formats code                                   |
| Package manager    | **npm**                                     | Installs the libraries above                                       |
| Version control    | **Git** + **GitHub**                        | Saves code history and backs it up online                          |
| Hosting            | **Vercel** (free plan)                      | Puts the site online; redeploys on every push                      |
| Domain             | Free `*.vercel.app` address for now         | Can buy a custom domain later                                      |

---

## 3. Site structure

**One long home page** with sections, plus **one detail page per project**.

```
/                      Home (all sections, menu jumps to each)
  #about               About + facts card + Skills
  #projects            Selected work (project cards)
  #experience          Experience timeline
  #contact             Contact form + direct links (GitHub, LinkedIn, email)
/projects/[slug]       Project detail page (one per project)
/not-found             Custom 404 page
```

Not included (for now): Blog.

### Header and footer

- **Header:** sticky; my name/logo, links to each section, light/dark toggle; menu button below `md` size (see DESIGN.md).
- **Footer:** copyright year only (the links live in Contact).

---

## 4. Sections in detail

### Hero (top of home page)

- Name (Display style), role title ("Web Developer"), one-line intro (Lead style)
- Profile photo (round)
- Buttons: **View projects** (primary), **Download resume** (secondary)

### About + Skills

- 2–3 short paragraphs about me
- A small facts card: Experience, Focus
- Skills grouped as tags: _Languages_, _Frameworks_, _Tools_

### Projects

- Grid of project cards (3 per row on wide screens): image (16:9), "year · role", title, 1–2 line description, tech tags, **Live demo** and **Code** links
- The whole card opens `/projects/[slug]` with: problem, what I built, my role, tech used, screenshots, what I learned; "Details →" is a visible hint
- 3 placeholder projects for now

### Experience + Resume

- Timeline of work and education (role, company/school, dates, 2–3 bullet points)
- The resume is downloaded from the hero's **Download resume** button → `public/resume.pdf`

### Contact

- Form fields: Name, Email, Message (labels always visible)
- On submit: a **Server Action** sends the message through **Nodemailer + Gmail SMTP** to my inbox (replaced Resend on 2026-12-30)
- Shows a loading state, then a success or error message (with icon, not color alone)
- Spam protection: hidden "honeypot" field + simple rate limit
- Also show direct links, under "Or reach me directly": GitHub, LinkedIn, email (from `profile.socials`)

#### Contact email: Nodemailer + Gmail SMTP (changed 2026-12-30)

**Why:** free, no new account or domain to set up; uses the Gmail account I already have. Replaces Resend.

**How it works:** the Server Action logs in to Gmail's mail server (SMTP) with an **app password** and sends the message to my inbox. The visitor's address is set as **Reply-To**, so pressing Reply in Gmail answers them directly.

**Setup (one time):**

1. Turn on **2-Step Verification** on my Google account (required for app passwords).
2. Create an **app password** at Google Account → Security → App passwords. It's a 16-letter password just for this site.
3. Put it in `.env.local` and in Vercel's Environment Variables:

| Variable           | Value                                  | Required                                  |
| ------------------ | -------------------------------------- | ----------------------------------------- |
| `SMTP_USER`        | My Gmail address                       | Yes                                       |
| `SMTP_PASS`        | The 16-letter app password (no spaces) | Yes                                       |
| `CONTACT_TO_EMAIL` | Where messages arrive                  | No (defaults to `SMTP_USER`)              |
| `SMTP_HOST`        | Mail server                            | No (defaults to `smtp.gmail.com`)         |
| `SMTP_PORT`        | Mail server port                       | No (defaults to `465`, secure connection) |

**Things to know:**

- The app password can send mail as me, so it must only live in `.env.local` and Vercel, never in code or Git. If it leaks, delete it in Google Account settings and make a new one.
- Gmail limits how many emails an account can send per day; far more than a portfolio needs.
- Messages arrive **from my own Gmail address** (Gmail requires this); the visitor's name is in the subject and their address in Reply-To.
- `SMTP_HOST` and `SMTP_PORT` let me switch to another provider's SMTP later (e.g. Brevo, Outlook) without code changes.

---

## 5. Content storage

Content lives in **simple TypeScript data files** in the project. To update the site: edit the file, push to GitHub, Vercel redeploys.

```
src/content/
  profile.ts       name, role, bio, photo, social links
  skills.ts        skill groups and tags
  experience.ts    jobs and education
  projects.ts      project list (slug, title, description, tags, links, images, details)
```

Images go in `public/images/`. Resume goes in `public/resume.pdf`.

---

## 6. Design

Follow [DESIGN.md](DESIGN.md) for everything visual. Specific choices:

### Color palette (revised 2026-12-29)

**Palette: Option 6, Cobalt** (replaces Option 1, Midnight).
Chosen for a **professional, trustworthy** feel for recruiters and clients.

| Mode  | Main (60%), page background | Secondary (30%), cards and dividers | Bold (10%), buttons and links | Text                |
| ----- | --------------------------- | ----------------------------------- | ----------------------------- | ------------------- |
| Light | Porcelain `#F5F7FA`         | Powder blue `#BDD3E8`               | Cobalt `#1F45C4`              | Ink navy `#0E1526`  |
| Dark  | Ink navy `#0E1526`          | Steel blue `#263B5E`                | Sky blue `#7FA8FF`            | Porcelain `#F5F7FA` |

- **Modes:** keep both light and dark. Start with the visitor's device setting; the sun/moon button lets them switch; the choice is remembered.
- **Accent amount:** keep the 60/30/10 rule. The bold color is only for primary buttons, links, the active nav item, focus rings, and small highlights (like the role label above the name).
- **Text:** the other mode's main color. Muted text at 80% opacity, input borders at 65% (from DESIGN.md).
- **Error and success:** unchanged from DESIGN.md (light `#87090F` / `#07482A`, dark `#FFB4AB` / `#7FE0A8`).

**Contrast check** (WCAG minimum for normal text is 4.5:1):

| Pair                   | Light   | Dark    |
| ---------------------- | ------- | ------- |
| Text on page           | 16.96:1 | 16.96:1 |
| Text on card           | 11.83:1 | 10.47:1 |
| Accent on page (links) | 7.23:1  | 7.75:1  |
| Button text on accent  | 7.23:1  | 7.75:1  |
| Accent on card         | 5.04:1  | 4.79:1  |

All pass. Accent on cards is closest to the limit, so links on cards keep using the text color with an underline (DESIGN.md rule).

### Where the palette is used (to update when switching)

| File                           | What to change                                        |
| ------------------------------ | ----------------------------------------------------- |
| `src/app/globals.css`          | The `:root` and `.dark` color blocks                  |
| `src/lib/og-image.tsx`         | Share-preview image colors (uses the dark palette)    |
| `src/app/icon.svg`             | Browser tab icon colors                               |
| `public/images/projects/*.svg` | Placeholder screenshots (until replaced by real ones) |

shadcn/ui components read colors from the CSS variables (`--background`, `--card`, `--primary`, etc.), so they need no changes.

Once the palette selector below is built, switching palettes no longer means editing these files by hand: one setting in `src/content/theme.ts` controls the site, the share image, and the tab icon.

### Palette selector (owner only, planned 2026-12-30)

A tool for **me** to choose the site's color palette. **Visitors never see it.**

**Decisions from the interview:**

| Question              | Decision                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| Who uses it           | Only me (the owner)                                                                            |
| What picking one does | Changes the **live site** for every visitor                                                    |
| How it's hidden       | Exists **only while running `npm run dev`** on my computer. No login, no database              |
| Palettes offered      | All 8 from DESIGN.md: Midnight, Pine, Coffee, Plum, Matcha, Cobalt, Rose, Tangerine            |
| Where it appears      | A **floating palette button** in a bottom corner of every page, opening a panel of swatches    |
| How picking works     | Click a swatch to **preview** instantly; click **Save** to keep it. Nothing changes until Save |
| Modes in the swatches | Each swatch shows both its light and dark colors; the page preview follows the sun/moon toggle |

**How it reaches the live site (no database needed):**

1. Run `npm run dev` and open the site. The palette button shows in the corner.
2. Click swatches to preview; switch light/dark to check both modes.
3. Click **Save**. This writes the choice into `src/content/theme.ts` (e.g. `export const activePalette = "pine"`).
4. Commit and push to GitHub. Vercel redeploys, and every visitor sees the new palette.

**How it stays hidden from visitors:**

- The panel is only added to the page when the site runs in development mode. Production builds (Vercel) don't include it at all.
- The Save action refuses to run outside development mode. (Vercel's servers also can't write files, so it couldn't change anything there anyway.)

**How it will be built:**

| Piece                                      | What it does                                                                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `src/lib/palettes.ts`                      | All 8 palettes as data: id, name, and light/dark main, secondary, bold, text colors                |
| `src/content/theme.ts`                     | The one setting: which palette is live (starts as `"cobalt"`)                                      |
| `src/app/globals.css`                      | Each palette's colors under `[data-palette="…"]` (light) and `[data-palette="…"].dark` (dark)      |
| `src/app/layout.tsx`                       | Puts `data-palette="<active palette>"` on `<html>`; adds the panel only in development             |
| `src/components/dev/palette-panel.tsx`     | The floating button + panel. Preview = swap the `data-palette` attribute; Save = call the action   |
| `src/app/actions/palette.ts`               | Dev-only Server Action that checks the id is one of the 8, then rewrites `src/content/theme.ts`    |
| `src/lib/og-image.tsx`, `src/app/icon.tsx` | Share image and tab icon read their colors from the active palette (`icon.svg` becomes `icon.tsx`) |

Placeholder project screenshots keep their current colors; they'll be replaced by real screenshots.

**Panel details:**

- Opens and closes with the button or `Esc`; works by keyboard; button has an `aria-label`.
- Each swatch: palette name plus small light and dark color strips. The live (saved) palette is marked "Live"; the one being previewed is highlighted.
- **Save** is disabled until the preview differs from the live palette. **Reset** returns to the live palette. A success or error message (with icon) shows after saving.

**Contrast check of all 8 palettes** (needed because any of them can go live):

- All pass 4.5:1 for text on the page, text on cards, accent on the page (links), and button text on the accent.
- **Accent on cards fails in 6 of 8**. The lowest is Matcha light at 2.79:1; also Midnight, Pine, Coffee, Plum, Tangerine light, and Matcha dark. Only Cobalt and Rose pass.
- **Rule:** never use the accent color for text or focus rings on cards. On cards, links and focus rings use the text color, which passes everywhere.

---

### Design updates (2026-12-30)

practice-profile and [taps-profile](https://github.com/jcdtapia/taps-profile) are **separate projects; nothing is merged**. taps-profile was only used as a reference: a few of its visual ideas were rebuilt here in this project's own code. This site keeps its own content, sections and features (palette system and panel, contact form, project pages, section links).

What changed on this site:

- **Zinc palette:** a 9th palette (zinc + lime), inspired by taps-profile's colors. Lime is too light for white text or for text on white, so palettes can set two optional colors: `onBold` (text on lime buttons) and `ink` (the accent used for links and focus outlines). The live palette is chosen in the palette panel as before (currently Pine).
- **Dark strips (`.band`):** Contact and the footer use the live palette's dark colors, so they work with all 9 palettes.
- **Section titles** have a short accent bar before them.
- **About:** a facts card (Experience "2+ years", Focus) above the Skills list. "Based in" is left out because the hero shows the location.
- **Projects ("Selected work"):** cards show "year · role" and a lime outline on hover. The whole card opens the project page (the title link is stretched over the card, so it is still one link for keyboards and screen readers); Live demo and Code open their own links. The 3 projects and their images are placeholders.
- **Contact ("Let's work together"):** the form, plus GitHub, LinkedIn and email under "Or reach me directly".
- **Header, mobile menu, footer:** quieter nav text; the mobile menu shows name and role; the footer shows only the copyright.
- **Unchanged from this site:** Hero, Experience timeline, Skills groups, Geist font (DESIGN.md), and the section-link scrolling fix.
- **Removed as duplicates or unused:** the Experience "Download full resume" button (the hero has Download resume), footer social links, the mobile menu's extra "Contact me" button, the email stored twice in `profile.ts`, and the unused `card` and `separator` components.

### Email address (2026-12-30)

The Email link in Contact comes from the "Email" entry in `profile.socials` (`src/content/profile.ts`), like GitHub and LinkedIn, with the mail icon. It opens in the same tab. There is no separate `email` field anymore. The contact form's inbox is set separately in `.env.local` (`CONTACT_TO_EMAIL`, or `SMTP_USER`), read by `src/lib/contact-email.ts`. A setting that made the env value drive the Email link too was tried and reverted the same day.

## 7. Extras

### SEO and share previews

- Page title and description for every page (Next.js `metadata`)
- Open Graph image (preview card for LinkedIn, Facebook, X), one for the site and one per project
- `sitemap.xml` and `robots.txt`
- Favicon / app icon

### Analytics

- Vercel Analytics added in the root layout

### Accessibility

- Follow the checklist in DESIGN.md (contrast, keyboard use, alt text, reduced motion)
- "Skip to content" link at the top

---

## 8. Things I need to prepare (outside the code)

| Item                                       | Why                         | When                              |
| ------------------------------------------ | --------------------------- | --------------------------------- |
| Node.js (LTS version) installed            | Runs Next.js on my computer | Before starting                   |
| Git installed + GitHub account             | Save and back up code       | Before starting                   |
| Vercel account (sign in with GitHub)       | Hosting                     | Before first deploy               |
| Gmail 2-Step Verification + app password   | Contact form email          | Before testing the contact form   |
| Bio text, profile photo                    | About + Hero                | Anytime (placeholders until then) |
| 3+ projects: screenshots, links, write-ups | Projects section            | Anytime                           |
| Work/education history                     | Experience section          | Anytime                           |
| Resume as PDF                              | Download button             | Anytime                           |

**Secrets:** the Gmail app password goes in `.env.local` (never committed to Git) and in Vercel's Environment Variables settings. Keep a `.env.example` file with the variable names only.

```
SMTP_USER=
SMTP_PASS=
CONTACT_TO_EMAIL=
```

---

## 9. Build steps (in order)

1. **Set up the project**: create the Next.js app with TypeScript, Tailwind, ESLint, `src/` folder; add Prettier; `git init`; push to GitHub.
2. **Add shadcn/ui**: initialize it; add components (button, card, input, textarea, label, badge, separator, sheet for the mobile menu).
3. **Theme**: Cobalt colors in `globals.css`, Geist fonts, `next-themes` provider, theme toggle; set button/input sizes from DESIGN.md.
4. **Layout**: header (with mobile menu), footer, skip link, max-width container.
5. **Content files**: create `src/content/*.ts` with placeholder data and TypeScript types.
6. **Sections**: Hero → About + Skills → Projects → Experience → Contact (UI only).
7. **Project detail pages**: `/projects/[slug]`, generated from `projects.ts`; custom 404.
8. **Contact form logic**: Zod validation, Server Action, Nodemailer + Gmail SMTP, honeypot, rate limit, success/error states.
9. **SEO**: metadata, Open Graph images, sitemap, robots, favicon.
10. **Analytics**: add Vercel Analytics.
11. **Polish**: section reveal animation, reduced motion, check light/dark, mobile/tablet/desktop, 200% font size, keyboard-only use.
12. **Deploy**: connect the GitHub repo to Vercel, add environment variables, test the live contact form.
13. **Replace placeholders** with real content as it becomes ready.
14. **Palette selector** (see section 6): palette data, `theme.ts`, palette CSS, dev-only panel and Save action, palette-aware share image and icon; switch focus rings on cards to the text color; test all 8 palettes in light and dark, and confirm the panel is absent from `npm run build`.

---

## 10. Done when

- [ ] Site is live on `*.vercel.app`
- [ ] All sections show real (not placeholder) content
- [ ] Contact form delivers a message to my inbox
- [ ] Resume downloads
- [ ] Works on phone, tablet, desktop, in light and dark mode
- [ ] Lighthouse scores of 90+ for Performance, Accessibility, Best Practices, SEO
- [ ] Sharing the link on LinkedIn shows a preview card
- [ ] I can preview and save a palette locally, and after pushing, the live site uses it
- [ ] Visitors on the live site can't see or use the palette selector

## Later (optional)

- Buy a custom domain (e.g. `yourname.dev`)
- Add a blog (MDX)
- Move content to a headless CMS if editing files gets tedious
