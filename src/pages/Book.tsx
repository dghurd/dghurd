import { ExternalLink } from "@/components/ExternalLink"
import { PageMeta } from "@/components/PageMeta"
import { Button } from "@/components/ui/button"
import { pageJsonLd } from "@/content/schema"
import { BOOKING_EMBED_URL, BOOKING_URL, EMBED_SCHEDULER, meeting, profiles } from "@/content/site"

const bookTitle = "Book a 30-minute intro call | Hurd & Co."
const bookDescription =
  "Schedule a 30-minute intro call with Dillon Hurd at Hurd & Co. The call is on Google Meet and is booked through Cal.com."

const bookMeta = {
  title: bookTitle,
  description: bookDescription,
  path: "/book",
  keywords: "Hurd & Co., book a call, intro call, engineering consulting, Dillon Hurd",
  jsonLd: pageJsonLd({
    path: "/book",
    name: "Book a call",
    title: bookTitle,
    description: bookDescription,
  }),
}

const expectations = [
  `${meeting.length} on ${meeting.where}. The calendar invite carries the link.`,
  "Bring the problem in a sentence or two, plus the timeline you have in mind.",
  "If we both want to continue, you get a written scope and fee afterward.",
]

export function Book() {
  return (
    <>
      <PageMeta {...bookMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Intro call</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Schedule a 30-minute intro call
        </h1>
        <p className="mt-5 text-lg leading-relaxed">
          One conversation to see whether Hurd &amp; Co. is the right fit. {meeting.length} on {meeting.where}. Intro calls are booked through Cal.com.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-navy">What to expect</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          {expectations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {EMBED_SCHEDULER ? (
          <div className="mt-8 border border-steel bg-white">
            <iframe
              title="Schedule a 30-minute intro call"
              src={BOOKING_EMBED_URL}
              className="h-[740px] w-full"
              loading="eager"
              allow="payment"
            />
          </div>
        ) : (
          <div className="mt-8">
            <Button asChild>
              <a href={BOOKING_URL}>Schedule a 30-minute intro call</a>
            </Button>
          </div>
        )}
        <p className="mt-4">
          <ExternalLink href={BOOKING_URL}>Open the scheduler on Cal.com</ExternalLink>
        </p>
        <p className="mt-8 leading-relaxed">Booking a call is the way to reach Hurd &amp; Co.</p>
        <p className="mt-6">
          <ExternalLink href={profiles[0].href} me>
            LinkedIn
          </ExternalLink>
        </p>
      </article>
    </>
  )
}
