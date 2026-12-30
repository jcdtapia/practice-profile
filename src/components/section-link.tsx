"use client"

import Link from "next/link"

type SectionLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  /** A link to a section of a page, e.g. "/#contact". */
  href: string
}

/**
 * Link to a section such as "/#contact" that scrolls there on every click.
 *
 * Next.js skips scrolling when the URL already ends in the same #hash
 * (e.g. you clicked Contact, scrolled back up, and clicked Contact again).
 * When the section is on the current page, this scrolls to it itself.
 * From another page it behaves like a normal link.
 */
export function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        // Let Ctrl/Cmd/Shift-click and middle-click open new tabs as usual.
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return

        const [path, id] = href.split("#")
        if (!id || (path || "/") !== window.location.pathname) return
        const section = document.getElementById(id)
        if (!section) return

        event.preventDefault()
        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, "", `#${id}`)
        }
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
        section.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        })
      }}
    />
  )
}
