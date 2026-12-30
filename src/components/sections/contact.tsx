import { ContactForm } from "@/components/contact-form"
import { Section } from "@/components/section"
import { SocialIcon } from "@/components/social-icon"
import { profile } from "@/content/profile"

const linkClass =
  "inline-flex min-h-11 items-center gap-3 rounded-md underline underline-offset-4 hover:decoration-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"

export function Contact() {
  return (
    <Section
      id="contact"
      title="Let's work together"
      band
      className="border-t"
      intro="Have a job opening, a project, or just a question? Send me a message and I'll get back to you soon."
    >
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="max-w-xl">
          <ContactForm />
        </div>

        <div>
          <h3 className="text-xl leading-[1.4] font-semibold">
            Or reach me directly
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={linkClass}
                >
                  <SocialIcon icon={social.icon} className="size-5 shrink-0" />
                  <span className="break-all">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
