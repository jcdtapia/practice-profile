"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "cn"

/**
 * Fades content in when it scrolls into view.
 * Content is visible by default (no JavaScript, or already on screen),
 * and only hides when it starts below the fold.
 */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle")

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((current) => (current === "hidden" ? "shown" : current))
          observer.disconnect()
        } else {
          setState("hidden")
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
        state === "hidden" &&
          "translate-y-4 opacity-0 motion-reduce:translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  )
}
