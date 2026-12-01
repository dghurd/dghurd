import { Link } from "react-router-dom"
import { PageMeta } from "@/components/PageMeta"
import { meeting } from "@/content/site"

const thanksMeta = {
  title: "Intro call booked | Hurd & Co.",
  description: "Your Hurd & Co. intro call is booked. What to expect and what to prepare.",
  path: "/thanks",
  robots: "noindex, follow",
}

const prep = [
  "Your name and company",
  "The problem in two sentences",
  "The timeline you have in mind",
  "What a useful outcome from the call would be",
]

export function Thanks() {
  return (
    <>
      <PageMeta {...thanksMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Booked</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">You are on the calendar</h1>
        <p className="mt-5 text-lg leading-relaxed">
          The intro call is {meeting.length} on {meeting.where}. The invite has the meeting link. {meeting.when}.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-navy">What to prepare</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          {prep.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed">To change the time, use the link in the calendar email.</p>
        <p className="mt-8">
          <Link className="font-semibold text-navy underline underline-offset-4" to="/">
            Back to Hurd &amp; Co.
          </Link>
        </p>
      </article>
    </>
  )
}
