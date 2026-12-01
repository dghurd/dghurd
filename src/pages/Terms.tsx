import { Link } from "react-router-dom"
import { PageMeta } from "@/components/PageMeta"
import { pageJsonLd } from "@/content/schema"

const termsTitle = "Terms of use | Hurd & Co."
const termsDescription =
  "Terms for using the Hurd & Co. site. An intro call is not a project agreement. Later work starts under a separate written agreement."

const termsMeta = {
  title: termsTitle,
  description: termsDescription,
  path: "/terms",
  jsonLd: pageJsonLd({
    path: "/terms",
    name: "Terms",
    title: termsTitle,
    description: termsDescription,
  }),
}

export function Terms() {
  return (
    <>
      <PageMeta {...termsMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Terms</h1>
        <p className="mt-3 text-sm leading-relaxed">Last updated: December 1, 2026</p>
        <div className="mt-10 space-y-10 text-base leading-relaxed sm:text-lg">
          <section>
            <h2 className="text-2xl font-semibold text-navy">Using this site</h2>
            <p className="mt-3">
              These pages describe Hurd &amp; Co. Reading them, or using the site, does not by itself create a client relationship or a contract.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Intro calls and later work</h2>
            <p className="mt-3">
              An intro call does not start a project. Advisory and project work starts only under a separate written agreement. The scheduler shows the time and the terms presented at booking. Fees for later work are in that written agreement, not on this page.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Independence and intellectual property</h2>
            <div className="mt-3 space-y-4">
              <p>
                Hurd &amp; Co. is an independent consulting practice. It is not affiliated with, endorsed by, or acting on behalf of any of Dillon Hurd&apos;s current or past employers.
              </p>
              <p>
                Work product created for a client belongs to the client that engaged Hurd &amp; Co., as set out in that client&apos;s written agreement.
              </p>
              <p>
                No intellectual property or confidential information is shared between clients, employers, or partners. Each client&apos;s information is used only for that client&apos;s work.
              </p>
              <p>
                All non-disclosure agreements, confidentiality obligations, and intellectual property protections are followed in full, with respect to Dillon Hurd, his employers, and his clients.
              </p>
              <p>If these terms and a signed agreement differ, the signed agreement controls.</p>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Site content</h2>
            <p className="mt-3">
              The text, logo, and other materials on this site belong to Hurd &amp; Co. or are used with permission. You may read them and link to them. Copying them for your own commercial use needs permission.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Other sites</h2>
            <p className="mt-3">
              Links to Cal.com, LinkedIn, and other sites leave dillonghurd.com. Those sites set their own terms. Booking and payment for an intro call are handled there, not on this site.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">No warranty</h2>
            <p className="mt-3">
              The site is a general description of the practice. It is not legal, financial, or other professional advice, and it is not a substitute for a written agreement.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Liability</h2>
            <p className="mt-3">
              To the extent the law allows, Hurd &amp; Co. is not liable for damages that come from using this site or from relying on it in place of a written agreement. This limit does not change a written agreement for later work.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Changes to these terms</h2>
            <p className="mt-3">
              Hurd &amp; Co. may update these terms. When it does, the date at the top of this page will change. The version posted here is the one that applies to use of the site.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-navy">Contact</h2>
            <p className="mt-3">
              Questions about these terms can be raised by booking a call through the{" "}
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
