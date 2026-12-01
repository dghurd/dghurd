import { Link } from "react-router-dom"
import { ContactEmail } from "@/components/ContactEmail"
import { ExternalLink } from "@/components/ExternalLink"
import { Logo } from "@/components/Logo"
import { profiles } from "@/content/site"

const linkedin = profiles[0]

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/15 bg-navy text-white">
      <div className="mx-auto grid w-full max-w-page gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <Logo variant="onNavy" />
          <p className="mt-4 max-w-sm font-mono text-xs uppercase tracking-[0.16em] text-steel">
            Engineering · Product · Strategy
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="underline underline-offset-4" to="/about">
              About
            </Link>
            <Link className="underline underline-offset-4" to="/book">
              Book a call
            </Link>
            <ExternalLink href={linkedin.href} me className="text-white underline underline-offset-4">
              LinkedIn
            </ExternalLink>
            <Link className="underline underline-offset-4" to="/privacy">
              Privacy
            </Link>
            <Link className="underline underline-offset-4" to="/terms">
              Terms
            </Link>
          </nav>
          <ContactEmail tone="dark" />
          <p className="max-w-md text-sm leading-relaxed text-steel" role="note">
            Placeholder — confirm before launch: Hurd &amp; Co. is Dillon Hurd&apos;s consulting
            practice and is independent of his employer.
          </p>
        </div>
      </div>
    </footer>
  )
}
