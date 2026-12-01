import type { ReactNode } from "react"

export function ExternalLink({
  href,
  children,
  me = false,
  className,
}: {
  href: string
  children: ReactNode
  me?: boolean
  className?: string
}) {
  return (
    <a
      href={href}
      className={className ?? "text-navy underline underline-offset-4 hover:decoration-2"}
      target="_blank"
      rel={me ? "me noopener noreferrer" : "noopener noreferrer"}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
