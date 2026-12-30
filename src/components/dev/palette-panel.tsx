"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
  PaletteIcon,
  RotateCcwIcon,
  SaveIcon,
  XIcon,
} from "lucide-react"

import {
  saveActivePalette,
  type SavePaletteResult,
} from "@/app/actions/palette"
import { Button } from "@/components/ui/button"
import { palettes, type Palette, type PaletteId } from "@/lib/palettes"

/**
 * Owner-only palette picker. The root layout renders it only in development
 * (`npm run dev`), so it never ships to the live site.
 */
export function PalettePanel({ live }: { live: PaletteId }) {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<PaletteId>(live)
  const [status, setStatus] = useState<SavePaletteResult | null>(null)
  const [saving, startSaving] = useTransition()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  // What was just saved, until the page reloads theme.ts and `live` catches up.
  const [saved, setSaved] = useState<{
    forLive: PaletteId
    id: PaletteId
  } | null>(null)
  const current = saved?.forLive === live ? saved.id : live

  // The palette on screen: the preview while the panel is open, otherwise
  // the live one. So closing without saving always goes back to live.
  const shown = open ? preview : current
  useEffect(() => {
    document.documentElement.dataset.palette = shown
  }, [shown, live])

  // When opening, move focus to the selected palette.
  useEffect(() => {
    if (!open) return
    panelRef.current
      ?.querySelector<HTMLInputElement>("input[name=palette]:checked")
      ?.focus()
  }, [open])

  // Esc closes the panel wherever focus is (Save disables itself after
  // saving, which can move focus out of the panel).
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  // A click or tap outside the panel (and outside its button) closes it.
  // Focus is left where the visitor clicked, so it isn't pulled back here.
  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current?.contains(event.target as Node)) return
      setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  function openPanel() {
    setPreview(current)
    setStatus(null)
    setOpen(true)
  }

  function close() {
    setOpen(false)
    toggleRef.current?.focus()
  }

  function save() {
    const id = preview
    startSaving(async () => {
      const result = await saveActivePalette(id)
      if (result.ok) setSaved({ forLive: live, id })
      setStatus(result)
    })
  }

  const changed = preview !== current

  return (
    <div
      ref={rootRef}
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3"
    >
      {open && (
        <div
          ref={panelRef}
          id="palette-panel"
          role="dialog"
          aria-labelledby="palette-panel-title"
          className="flex max-h-[min(36rem,calc(100dvh-6rem))] w-80 flex-col gap-4 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2
                id="palette-panel-title"
                className="text-base leading-[1.4] font-semibold"
              >
                Site palette
              </h2>
              <p className="text-xs text-muted-foreground">
                Only visible in development. Visitors never see this.
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close palette panel"
              onClick={close}
              className="-mt-2 -mr-2"
            >
              <XIcon aria-hidden />
            </Button>
          </div>

          {/* Only the list scrolls, so the buttons and message stay visible. */}
          <div className="-m-1 min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--foreground)_35%,transparent)_transparent] [scrollbar-gutter:stable] overflow-y-auto overscroll-contain p-1 pr-2">
            <fieldset>
              <legend className="sr-only">Choose a palette to preview</legend>
              <div className="flex flex-col gap-2">
                {palettes.map((palette) => (
                  <PaletteOption
                    key={palette.id}
                    palette={palette}
                    checked={preview === palette.id}
                    isLive={current === palette.id}
                    onSelect={() => {
                      setPreview(palette.id)
                      setStatus(null)
                    }}
                  />
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="flex-1 px-3"
              disabled={!changed || saving}
              onClick={() => {
                setPreview(current)
                setStatus(null)
              }}
            >
              <RotateCcwIcon aria-hidden />
              Reset
            </Button>
            <Button
              className="flex-1 px-3"
              disabled={!changed || saving}
              onClick={save}
            >
              {saving ? (
                <LoaderCircleIcon className="animate-spin" aria-hidden />
              ) : (
                <SaveIcon aria-hidden />
              )}
              {saving ? "Saving…" : "Save"}
            </Button>
          </div>

          <div role="status" aria-live="polite">
            {status && (
              <p
                className={
                  status.ok
                    ? "flex items-start gap-2 text-sm font-medium text-success"
                    : "flex items-start gap-2 text-sm font-medium text-destructive"
                }
              >
                {status.ok ? (
                  <CircleCheckIcon
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden
                  />
                ) : (
                  <CircleAlertIcon
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden
                  />
                )}
                {status.message}
              </p>
            )}
          </div>
        </div>
      )}

      <Button
        ref={toggleRef}
        size="icon"
        aria-label={open ? "Close palette panel" : "Open palette panel"}
        aria-expanded={open}
        aria-controls={open ? "palette-panel" : undefined}
        onClick={() => (open ? close() : openPanel())}
        className="rounded-full shadow-lg"
      >
        <PaletteIcon className="size-5" aria-hidden />
      </Button>
    </div>
  )
}

function PaletteOption({
  palette,
  checked,
  isLive,
  onSelect,
}: {
  palette: Palette
  checked: boolean
  isLive: boolean
  onSelect: () => void
}) {
  return (
    <label
      className={
        "flex cursor-pointer items-center gap-3 rounded-md border-2 p-2 transition-colors duration-150 ease-out has-focus-visible:ring-2 has-focus-visible:ring-foreground has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-popover " +
        (checked
          ? "border-foreground"
          : "border-transparent hover:bg-secondary")
      }
    >
      <input
        type="radio"
        name="palette"
        value={palette.id}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="flex flex-col gap-1" aria-hidden>
        <Strip colors={palette.light} />
        <Strip colors={palette.dark} />
      </span>
      <span className="flex-1 text-sm font-medium">{palette.name}</span>
      {isLive && (
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs leading-none font-medium text-secondary-foreground">
          Live
        </span>
      )}
    </label>
  )
}

function Strip({
  colors,
}: {
  colors: { main: string; second: string; bold: string }
}) {
  return (
    <span className="flex overflow-hidden rounded-sm ring-1 ring-foreground/20">
      {[colors.main, colors.second, colors.bold].map((color, index) => (
        <span
          key={index}
          className="block h-3 w-5"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  )
}
