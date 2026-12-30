"use server"

import { headers } from "next/headers"
import nodemailer from "nodemailer"
import { z } from "zod"

import { contactSchema, type ContactState } from "@/lib/contact"
import { getContactEmail } from "@/lib/contact-email"

// Simple rate limit: at most 3 messages per visitor every 10 minutes.
// It lives in server memory, so it resets on redeploys and isn't shared
// between servers. Good enough to stop casual spam on a portfolio.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 3
const recentByIp = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    recentByIp.set(ip, recent)
    return true
  }
  recentByIp.set(ip, [...recent, now])
  return false
}

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  }

  // Honeypot: people can't see this field, so only bots fill it in.
  // Pretend it worked so the bot doesn't retry.
  if (formData.get("company")) {
    return { status: "success", message: "Thanks! Your message was sent." }
  }

  const parsed = contactSchema.safeParse(values)
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    }
  }

  const requestHeaders = await headers()
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages. Please wait a few minutes and try again.",
      values,
    }
  }

  // Gmail by default; SMTP_HOST / SMTP_PORT allow another provider's SMTP.
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "") // app passwords are often copied with spaces
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com"
  const port = Number(process.env.SMTP_PORT?.trim() || 465)
  if (!user || !pass) {
    console.error(
      "Contact form: SMTP_USER or SMTP_PASS is not set. See .env.example.",
    )
    return {
      status: "error",
      message:
        "Sorry, the contact form isn't set up yet. Please email me directly.",
      values,
    }
  }

  const to = getContactEmail()

  const { email, message } = parsed.data
  // Keep the name to one line, since it goes into the email subject.
  const name = parsed.data.name.replace(/[\r\n]+/g, " ")

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 = encrypted from the start; 587 upgrades with STARTTLS
    auth: { user, pass },
  })

  try {
    await transporter.sendMail({
      // Gmail only sends from the signed-in account, so the visitor goes in Reply-To.
      from: { name: "Portfolio contact form", address: user },
      to,
      replyTo: { name, address: email },
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
  } catch (error) {
    // Logged on the server only; the visitor sees a general message.
    console.error("Contact form: SMTP error", error)
    return {
      status: "error",
      message: "Sorry, something went wrong. Please try again or email me.",
      values,
    }
  }

  return {
    status: "success",
    message: "Thanks! Your message was sent. I'll get back to you soon.",
  }
}
