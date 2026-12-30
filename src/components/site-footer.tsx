import { Container } from "@/components/section"
import { profile } from "@/content/profile"

// Cached, so the year is worked out when the page is built instead of on every visit.
async function CurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export function SiteFooter() {
  return (
    <footer className="band border-t">
      <Container className="py-8 text-center text-sm text-muted-foreground sm:text-left">
        © <CurrentYear /> {profile.name}
      </Container>
    </footer>
  )
}
