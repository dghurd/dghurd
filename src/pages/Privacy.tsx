import { ExternalLink } from "@/components/ExternalLink"
import { PageMeta } from "@/components/PageMeta"
import { PlaceholderNote } from "@/components/PlaceholderNote"
import { contactEmail } from "@/content/site"

const privacyMeta = {
  title: "Privacy | Hurd & Co.",
  description:
    "How Hurd & Co. handles information on dillonghurd.com. This site does not run analytics. Booking is handled by Cal.com.",
  path: "/privacy",
}

export function Privacy() {
  return (
    <>
      <PageMeta {...privacyMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Privacy</h1>
        <div className="mt-6">
          <PlaceholderNote>Have this page reviewed before publishing.</PlaceholderNote>
        </div>
        <div className="mt-8 space-y-4 text-base leading-relaxed sm:text-lg">
          <p>
            dillonghurd.com is a static site. It does not run analytics scripts, it does not ask you to create an account, and it does not set its own cookies.
          </p>
          <p>
            Booking is handled by Cal.com. Their pages may set cookies and process what you submit there. Read{" "}
            <ExternalLink href="https://cal.com/privacy">Cal.com&apos;s privacy policy</ExternalLink>.
          </p>
          <p>
            {contactEmail.address} is a placeholder and is not a working inbox. Do not send personal information to it.
          </p>
          <p>This site does not sell personal information. It has no mailing list and no embedded advertising.</p>
        </div>
      </article>
    </>
  )
}
