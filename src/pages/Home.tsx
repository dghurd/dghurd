import { Link } from "react-router-dom"
import { PageMeta } from "@/components/PageMeta"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { headline } from "@/content/headlines"
import { homeJsonLd } from "@/content/schema"
import { engagements, goodFit, industries, notAFit, proof, services, steps, whyHurd } from "@/content/site"

const homeMeta = {
  title: "Hurd & Co. | Engineering, Product, and Strategy Consulting",
  description:
    "Hurd & Co. is Dillon Hurd's consulting practice for senior engineering, product, and strategy. Hardware, software, and physics-informed AI from one Ph.D. engineer. Book a 30-minute intro call.",
  path: "/",
  keywords:
    "Hurd & Co., engineering consulting, product development, physics-informed AI, connected products, Dillon Hurd",
  jsonLd: homeJsonLd,
}

export function Home() {
  return (
    <>
      <PageMeta {...homeMeta} />
      <section id="hurd-and-co" className="blueprint on-dark text-white">
        <div className="mx-auto w-full max-w-page px-5 py-20 sm:px-8 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">{headline.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {headline.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white">{headline.subhead}</p>
          <p className="mt-3 font-mono text-sm text-steel">One engineer. Not an agency.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild>
              <Link to="/book">Book a call</Link>
            </Button>
            <a className="font-semibold text-white underline underline-offset-4" href="#services">
              See services
            </a>
          </div>
        </div>
      </section>

      <section id="why-hurd" className="bg-white py-16 sm:py-24" aria-labelledby="why-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <h2 id="why-heading" className="max-w-3xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {whyHurd.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{whyHurd.intro}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {whyHurd.points.map((point) => (
              <li key={point.title}>
                <Card className="h-full">
                  <div className="h-0.5 w-10 bg-gold" aria-hidden="true" />
                  <CardHeader>
                    <CardTitle>{point.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed">{point.detail}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed">{whyHurd.close}</p>
        </div>
      </section>

      <section id="industries" className="py-16 sm:py-24" aria-labelledby="who-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Industries</p>
          <h2 id="who-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            A senior technical peer, when you do not have one in the room.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Hurd &amp; Co. is a fit when the work needs one person who can hold the hardware, the software, and the model. The same practice runs across these industries.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.name}>
                <Card className="h-full">
                  <div className="h-0.5 w-10 bg-gold" aria-hidden="true" />
                  <CardHeader>
                    <CardTitle>{industry.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed">{industry.detail}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            Not sure which one?{" "}
            <Link className="font-semibold text-navy underline underline-offset-4" to="/book">
              Book a call
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="services" className="bg-white py-16 sm:py-24" aria-labelledby="services-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Services</p>
          <h2 id="services-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Ways to use a senior engineer.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            These are shapes of work, not a public rate card. The intro call is where we decide which one fits.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => (
              <li key={service.name} className={`lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}>
                <Card className="flex h-full flex-col">
                  <div className="h-0.5 w-10 bg-gold" aria-hidden="true" />
                  <CardHeader>
                    <CardTitle>{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-4 text-sm leading-relaxed">
                    <p>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-navy">For</span>
                      <span className="mt-1 block">{service.for}</span>
                    </p>
                    <p>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-navy">How I help</span>
                      <span className="mt-1 block">{service.help}</span>
                    </p>
                    <p>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-navy">What you get</span>
                      <span className="mt-1 block">{service.deliverables}</span>
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-we-work" className="py-16 sm:py-24" aria-labelledby="process-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">How we work</p>
          <h2 id="process-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            A short call, a written scope, then the work.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border border-dashed border-navy/40 bg-white p-5">
                <p className="font-mono text-sm text-navy">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>

          <h3 className="mt-14 text-2xl font-semibold text-navy">Ways to work together</h3>
          <ul className="mt-6 flex flex-wrap justify-center gap-4">
            {engagements.map((engagement) => (
              <li
                key={engagement.name}
                className="w-full border border-steel bg-white p-5 md:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <h4 className="text-lg font-semibold text-navy">{engagement.name}</h4>
                <p className="mt-2 leading-relaxed">{engagement.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link className="font-semibold text-navy underline underline-offset-4" to="/book">
              Schedule a 30-minute intro call
            </Link>
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-navy">A good fit</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-navy">Not a fit</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {notAFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24" aria-labelledby="proof-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Background</p>
          <h2 id="proof-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            The record, without borrowed logos.
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {proof.map((item, index) => (
              <li
                key={item.title}
                className={`border border-steel p-5 lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}
              >
                <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            Papers and patents are listed on{" "}
            <Link className="font-semibold text-navy underline underline-offset-4" to="/about#research">
              the biography
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24" aria-labelledby="about-teaser-heading">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <div className="border border-steel bg-white p-6 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">About</p>
            <h2 id="about-teaser-heading" className="mt-3 text-3xl font-semibold tracking-tight text-navy">
              The person behind the practice
            </h2>
            <div className="mt-4 max-w-2xl space-y-3 text-lg leading-relaxed">
              <p>
                Dillon Hurd is a founder and Ph.D. engineer. He co-founded Haber Technologies and led it as president
                through fundraising, board governance, and growth to its 2024 acquisition, and he now helps early teams
                like Nemus Insights go from zero to real traction.
              </p>
              <p>His published work includes the Wiener Physically-Informed Neural Network, a method for nonlinear dynamic systems.</p>
              <p>The biography, credentials, papers, and patents live on their own page.</p>
            </div>
            <div className="mt-6">
              <Button variant="secondary" asChild>
                <Link to="/about">About Dillon Hurd</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="blueprint on-dark text-white" aria-labelledby="close-heading">
        <div className="mx-auto w-full max-w-page px-5 py-16 sm:px-8 sm:py-20">
          <h2 id="close-heading" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Have a hard technical problem?
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white">
            Start with a 30-minute intro call. Intro calls are booked through Cal.com.
          </p>
          <div className="mt-8">
            <Button asChild>
              <Link to="/book">Schedule a 30-minute intro call</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
