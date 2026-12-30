"use client"

import { useActionState } from "react"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
  SendIcon,
} from "lucide-react"

import { sendContactMessage } from "@/app/actions/contact"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { ContactField, ContactState } from "@/lib/contact"

const initialState: ContactState = { status: "idle" }

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  )

  const fieldProps = (field: ContactField) => {
    const error = state.errors?.[field]?.[0]
    return {
      id: field,
      name: field,
      defaultValue: state.values?.[field],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
    }
  }

  const fieldError = (field: ContactField) => {
    const error = state.errors?.[field]?.[0]
    if (!error) return null
    return (
      <p
        id={`${field}-error`}
        className="flex items-center gap-2 text-sm text-destructive"
      >
        <CircleAlertIcon className="size-4 shrink-0" aria-hidden />
        {error}
      </p>
    )
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Name</Label>
        <Input {...fieldProps("name")} autoComplete="name" required />
        {fieldError("name")}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          required
        />
        {fieldError("email")}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea {...fieldProps("message")} rows={6} required />
        {fieldError("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending} className="sm:w-44">
          {pending ? (
            <>
              <LoaderCircleIcon className="animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <SendIcon aria-hidden />
              Send message
            </>
          )}
        </Button>

        <div aria-live="polite" role="status">
          {state.status !== "idle" && state.message && (
            <p
              className={
                state.status === "success"
                  ? "flex items-center gap-2 text-sm font-medium text-success"
                  : "flex items-center gap-2 text-sm font-medium text-destructive"
              }
            >
              {state.status === "success" ? (
                <CircleCheckIcon className="size-4 shrink-0" aria-hidden />
              ) : (
                <CircleAlertIcon className="size-4 shrink-0" aria-hidden />
              )}
              {state.message}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
