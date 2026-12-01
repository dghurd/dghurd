import { contactEmail } from "@/content/site"
import { cn } from "@/lib/utils"

export function ContactEmail({ tone = "light" }: { tone?: "light" | "dark" }) {
  const address = contactEmail.live ? (
    <a
      className={cn(
        "underline underline-offset-4",
        tone === "dark" ? "text-white" : "text-navy",
      )}
      href={`mailto:${contactEmail.address}`}
    >
      {contactEmail.address}
    </a>
  ) : (
    <span className={tone === "dark" ? "text-white" : "text-navy"}>{contactEmail.address}</span>
  )

  return (
    <p data-placeholder="contact-email">
      {address}
      {contactEmail.live ? null : (
        <span className={cn("mt-1 block text-sm", tone === "dark" ? "text-steel" : "text-ink")}>
          {contactEmail.label}
        </span>
      )}
    </p>
  )
}
