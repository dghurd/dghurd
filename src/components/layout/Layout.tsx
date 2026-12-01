import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"

export function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" })
      return
    }
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
