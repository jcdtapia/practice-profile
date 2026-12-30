import { afterEach, describe, expect, it, vi } from "vitest"

import { getContactEmail } from "@/lib/contact-email"

describe("getContactEmail", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("uses CONTACT_TO_EMAIL when it is set", () => {
    vi.stubEnv("CONTACT_TO_EMAIL", "  inbox@example.com  ")
    vi.stubEnv("SMTP_USER", "sender@example.com")
    expect(getContactEmail()).toBe("inbox@example.com")
  })

  it("falls back to SMTP_USER when CONTACT_TO_EMAIL is empty", () => {
    vi.stubEnv("CONTACT_TO_EMAIL", "")
    vi.stubEnv("SMTP_USER", "sender@example.com")
    expect(getContactEmail()).toBe("sender@example.com")
  })

  it("throws when neither is set", () => {
    vi.stubEnv("CONTACT_TO_EMAIL", "")
    vi.stubEnv("SMTP_USER", " ")
    expect(() => getContactEmail()).toThrow(/CONTACT_TO_EMAIL/)
  })
})
