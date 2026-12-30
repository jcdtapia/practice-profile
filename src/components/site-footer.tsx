import { Container } from "@/components/section"
import { SocialIcon } from "@/components/social-icon"
import { buttonVariants } from "@/components/ui/button"
import { profile } from "@/content/profile"

// Cached, so the year is worked out when the page is built instead of on every visit.
async function CurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © <CurrentYear /> {profile.name}
        </p>
        <ul className="flex items-center gap-1">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                className={buttonVariants({ variant: "ghost", size: "icon" })}
                {...(social.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <SocialIcon icon={social.icon} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
