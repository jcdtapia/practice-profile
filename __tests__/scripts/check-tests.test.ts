import { describe, expect, it } from "vitest"

import { findProblems, testBaseFor } from "../../scripts/check-tests.mjs"

const run = (input: {
  sources: string[]
  tests?: string[]
  baseline?: string[]
  files?: string[]
}) =>
  findProblems({
    sources: input.sources,
    tests: input.tests ?? [],
    baseline: input.baseline ?? [],
    exists: (file: string) =>
      [...input.sources, ...(input.files ?? [])].includes(file),
  })

describe("testBaseFor", () => {
  it("mirrors src/ into __tests__/", () => {
    expect(testBaseFor("src/lib/palettes.ts")).toBe("__tests__/lib/palettes")
  })

  it("keeps other folders' names", () => {
    expect(testBaseFor("scripts/check-tests.mjs")).toBe(
      "__tests__/scripts/check-tests",
    )
  })
})

describe("findProblems", () => {
  it("passes when every file has a test", () => {
    expect(
      run({
        sources: ["src/lib/a.ts", "src/components/b.tsx"],
        tests: ["__tests__/lib/a.test.ts", "__tests__/components/b.test.tsx"],
      }),
    ).toEqual([])
  })

  it("fails for a new file without a test", () => {
    expect(run({ sources: ["src/lib/a.ts"] })).toEqual([
      "src/lib/a.ts has no test. Add __tests__/lib/a.test.ts(x).",
    ])
  })

  it("allows files listed in the baseline", () => {
    expect(
      run({ sources: ["src/lib/a.ts"], baseline: ["src/lib/a.ts"] }),
    ).toEqual([])
  })

  it("asks to remove a baseline entry once the file has a test", () => {
    expect(
      run({
        sources: ["src/lib/a.ts"],
        tests: ["__tests__/lib/a.test.ts"],
        baseline: ["src/lib/a.ts"],
      }),
    ).toEqual([
      "src/lib/a.ts has a test now. Remove it from __tests__/untested.json.",
    ])
  })

  it("asks to remove a baseline entry for a deleted file", () => {
    expect(run({ sources: [], baseline: ["src/lib/gone.ts"] })).toEqual([
      "src/lib/gone.ts is listed in __tests__/untested.json but no longer exists. Remove it.",
    ])
  })

  it("fails for a test whose file is gone", () => {
    expect(run({ sources: [], tests: ["__tests__/lib/gone.test.ts"] })).toEqual(
      [
        "__tests__/lib/gone.test.ts tests a file that doesn't exist. Delete or move it.",
      ],
    )
  })

  it("skips shadcn/ui components and type files", () => {
    expect(
      run({ sources: ["src/components/ui/button.tsx", "src/types.d.ts"] }),
    ).toEqual([])
  })
})
