@AGENTS.md

# Project rules

## Tests (required)

- **Every new file needs a test file.** When you add a `.ts` or `.tsx` file under `src/`, add its test in the same change.
- Tests live in `__tests__/`, mirroring `src/`, named `<file>.test.ts` or `<file>.test.tsx`:
  - `src/lib/palettes.ts` → `__tests__/lib/palettes.test.ts`
  - `src/components/project-card.tsx` → `__tests__/components/project-card.test.tsx`
- When you change a file that already has a test, update the test to match.
- When you change a file that has no test yet, add one in the same change, covering at least what you changed.
- Use Vitest and React Testing Library. Import code with `@/…`, as in `src/`.
- Run `npm test` before finishing. All tests must pass.
- `npm test` first runs `scripts/check-tests.mjs`, which fails when a file in `src/` or `scripts/` has no matching test (shadcn/ui files in `src/components/ui/` are skipped). Files that had no test before this rule are listed in `__tests__/untested.json`. When you add a test for one, remove it from that list. Never add new files to the list.
- Vitest can't render `async` Server Components. Test the logic they use instead, and say so in the test file.
- `server-only` is stubbed in `vitest.config.mts`, so server modules can be imported in tests.

## Before you finish

Run these, and fix what they report:

```
npm test
npx tsc --noEmit
npx eslint src __tests__
npx prettier --check src __tests__
npm run build
```

## Code style

- Keep comments few and short. Only explain why something non-obvious is done, not what the code does.
- Change only what the task needs. No unrelated refactors, renames or reformatting.
- Format with Prettier (no semicolons, double quotes). Format only the files you changed, not the whole project.

## Project conventions

- Site text lives in `src/content/`. Components read from it; don't hard-code text in components.
- Colors come from `src/lib/palettes.ts` (the single source). Don't hard-code palette colors in components or CSS.
- Links to page sections (`/#about`, `/#contact`) use `SectionLink`, not `Link`.
- `src/content/profile.ts` may use server-only code (`getContactEmail`). Don't import it from `"use client"` files; pass the values as props from a server component.
- Secrets live only in `.env.local` and Vercel. Never commit `.env.local`, and never put addresses, passwords or keys in code.
- Commit or push only when asked.
