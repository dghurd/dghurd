import { PageMeta } from "@/components/PageMeta"
import { PlaceholderNote } from "@/components/PlaceholderNote"

const termsMeta = {
  title: "Terms | Hurd & Co.",
  description:
    "Terms for using the Hurd & Co. site. An intro call is not a project agreement. Later work starts under a separate written agreement.",
  path: "/terms",
}

export function Terms() {
  return (
    <>
      <PageMeta {...termsMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Terms</h1>
        <div className="mt-6">
          <PlaceholderNote>Have this page reviewed before publishing.</PlaceholderNote>
        </div>
        <div className="mt-8 space-y-4 text-base leading-relaxed sm:text-lg">
          <p>The pages on this site describe Hurd &amp; Co. They are not an offer that forms a contract by themselves.</p>
          <p>
            An intro call does not start a project. Advisory and project work starts only under a separate written agreement. The scheduler shows the time and the terms presented at booking.
          </p>
          <p>Fees for later work are in that written agreement, not on this page.</p>
        </div>
      </article>
    </>
  )
}
