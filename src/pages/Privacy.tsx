import { Link } from "react-router-dom"
import { ExternalLink } from "@/components/ExternalLink"
import { PageMeta } from "@/components/PageMeta"
import { pageJsonLd } from "@/content/schema"

const privacyTitle = "Privacy policy | Hurd & Co."
const privacyDescription =
  "Privacy policy for dillonghurd.com. The site is static, with no analytics, accounts, or first-party cookies. Booking is handled by Cal.com."

const privacyMeta = {
  title: privacyTitle,
  description: privacyDescription,
  path: "/privacy",
  jsonLd: pageJsonLd({
    path: "/privacy",
    name: "Privacy",
    title: privacyTitle,
    description: privacyDescription,
  }),
}

export function Privacy() {
  return (
    <>
      <PageMeta {...privacyMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Privacy</h1>
        <p className="mt-3 text-sm leading-relaxed">Last updated: December 1, 2026</p>
        <div className="mt-10 space-y-10 text-base leading-relaxed sm:text-lg">
          <section>
            <h2 className="text-2xl font-semibold text-navy">What this site collects</h2>
            <p className="mt-3">
              dillonghurd.com is a static site. Hurd &amp; Co. does not collect personal information directly through these pages. The site does not run analytics scripts, it does not ask you to create an account, and it does not set first-party cookies.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Hosting logs</h2>
            <p className="mt-3">
              The site is hosted by Cloudflare. Cloudflare keeps standard server and hosting logs for security and operations. Those logs can include an IP address, the page requested, the time of the request, and similar technical details a host records to run and protect the service.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Booking and payment</h2>
            <p className="mt-3">
              Booking and payment are handled by Cal.com and its payment processor, not by this site. Information you submit while booking is used only to schedule and hold the meeting. Read{" "}
              <ExternalLink href="https://cal.com/privacy">Cal.com&apos;s privacy policy</ExternalLink>.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Selling, sharing, and advertising</h2>
            <p className="mt-3">
              Hurd &amp; Co. does not sell personal information and does not share it. This site has no advertising and no mailing list.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Links to other sites</h2>
            <p className="mt-3">
              This site links to other sites, including Cal.com and LinkedIn. Those sites are not operated by Hurd &amp; Co., and their own policies apply once you leave dillonghurd.com.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Children&apos;s privacy</h2>
            <p className="mt-3">
              This site is not directed at children under 13. Hurd &amp; Co. does not knowingly collect personal information from children under 13.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Data security</h2>
            <p className="mt-3">
              The site is served over an encrypted connection by its hosting provider. Hurd &amp; Co. does not store booking details on this site. No method of sending or storing information is perfectly secure.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Changes to this policy</h2>
            <p className="mt-3">
              Hurd &amp; Co. may update this policy. When it does, the date at the top of this page will change. The version posted here is the one that applies.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Contact</h2>
            <p className="mt-3">
              Questions about this policy can be raised by booking a call through the{" "}
              <Link className="font-semibold text-navy underline underline-offset-4" to="/book">
                Book page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
