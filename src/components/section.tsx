import { cn } from "cn"

import { Reveal } from "@/components/reveal"

export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8", className)}
      {...props}
    />
  )
}

export function Section({
  id,
  title,
  intro,
  band = false,
  children,
  className,
}: {
  id: string
  title: string
  intro?: string
  band?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-16 md:py-24", band && "band", className)}
    >
      <Container>
        <Reveal>
          <h2
            id={`${id}-title`}
            className="flex items-center gap-3 text-2xl leading-tight font-semibold tracking-tight md:text-3xl md:leading-tight"
          >
            <span
              aria-hidden
              className="h-6 w-1 shrink-0 rounded-full bg-primary"
            />
            {title}
          </h2>
          {intro && (
            <p className="mt-3 max-w-prose text-muted-foreground">{intro}</p>
          )}
          <div className="mt-8">{children}</div>
        </Reveal>
      </Container>
    </section>
  )
}
