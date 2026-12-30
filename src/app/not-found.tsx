import Link from "next/link"
import { HomeIcon } from "lucide-react"

import { Container } from "@/components/section"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-24">
      <p className="font-mono text-sm font-medium text-primary">404</p>
      <h1 className="mt-3 text-3xl leading-[1.2] font-bold tracking-tight md:text-4xl md:leading-[1.2]">
        Page not found
      </h1>
      <p className="mt-4 max-w-prose text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className={buttonVariants({ className: "mt-8" })}>
        <HomeIcon aria-hidden />
        Back to home
      </Link>
    </Container>
  )
}
