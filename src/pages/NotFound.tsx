import { Link } from "react-router-dom"
import { PageMeta } from "@/components/PageMeta"

const notFoundMeta = {
  title: "Page not found | Hurd & Co.",
  description: "This address is not a page on the Hurd & Co. site.",
  path: "/404",
  robots: "noindex, follow",
}

export function NotFound() {
  return (
    <>
      <PageMeta {...notFoundMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Page not found</h1>
        <p className="mt-4 text-lg leading-relaxed">This address is not a page on the site.</p>
        <p className="mt-6">
          <Link className="font-semibold text-navy underline underline-offset-4" to="/">
            Hurd &amp; Co.
          </Link>
        </p>
      </article>
    </>
  )
}
