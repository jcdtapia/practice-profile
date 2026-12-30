import "server-only"

/** CONTACT_TO_EMAIL, or SMTP_USER. Throws if neither is set. */
export function getContactEmail(): string {
  const email =
    process.env.CONTACT_TO_EMAIL?.trim() || process.env.SMTP_USER?.trim()
  if (!email) {
    throw new Error(
      "No email address set. Add CONTACT_TO_EMAIL (or SMTP_USER) to .env.local, and to Vercel's Environment Variables. See .env.example.",
    )
  }
  return email
}
