import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#how-we-work", label: "How we work" },
  { href: "/about", label: "About" },
]

export function Header() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-steel bg-stone">
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link to="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = link.href === "/about" && pathname === "/about"
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium text-navy underline-offset-4 hover:underline",
                  active && "font-semibold",
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <Button asChild>
            <Link to="/book" aria-current={pathname === "/book" ? "page" : undefined}>
              Book a call
            </Link>
          </Button>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm">
            <Link to="/book">Book a call</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-navy text-navy"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="site-menu" hidden={!open} className="border-t border-steel bg-stone md:hidden">
        <nav aria-label="Primary mobile" className="mx-auto flex w-full max-w-page flex-col px-5 py-2 sm:px-8">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="border-b border-steel/50 py-3 text-base font-medium text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
