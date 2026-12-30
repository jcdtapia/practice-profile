import Link from "next/link"

import { MobileNav } from "@/components/mobile-nav"
import { SectionLink } from "@/components/section-link"
import { Container } from "@/components/section"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { profile } from "@/content/profile"
import { navItems } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/75">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-md font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <SectionLink
                  href={item.href}
                  className={buttonVariants({
                    variant: "ghost",
                    className: "text-foreground/75 hover:text-foreground",
                  })}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileNav name={profile.name} role={profile.role} items={navItems} />
        </div>
      </Container>
    </header>
  )
}
