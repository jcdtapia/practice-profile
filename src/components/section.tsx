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
  children,
  className,
}: {
  id: string
  title: string
  intro?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-16 md:py-24", className)}
    >
      <Container>
        <Reveal>
          <h2
            id={`${id}-title`}
            className="text-2xl leading-[1.25] font-semibold md:text-3xl md:leading-[1.25]"
          >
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
