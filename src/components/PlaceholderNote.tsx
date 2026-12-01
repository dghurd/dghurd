import type { ReactNode } from "react"

export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="border border-navy bg-white px-4 py-3 text-sm text-ink" role="note">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-navy">Draft placeholder</span>
      <span className="mt-1 block">{children}</span>
    </p>
  )
}
