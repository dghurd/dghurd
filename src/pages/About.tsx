import { Link } from "react-router-dom"
import { ExternalLink } from "@/components/ExternalLink"
import { PageMeta } from "@/components/PageMeta"
import {
  credentials,
  heartPatent,
  neutralDescription,
  neutralParagraphs,
  otherApplications,
  safePapers,
  tdrPlain,
  wPinnPlain,
} from "@/content/bio"
import { aboutJsonLd, personJsonLd } from "@/content/schema"
import { profiles } from "@/content/site"
import { GrainRelatedBlock, applyGrainSchema } from "@/grain/related"

const aboutTitle = "Dillon Hurd, Ph.D. | Dillon G. Hurd"
const aboutDescription =
  "Dillon Hurd, Ph.D. (Dillon G. Hurd, Dillon Gene Hurd). Ph.D. in Chemical & Biological Engineering, Iowa State University. Inventor of the Wiener Physically-Informed Neural Network (W-PINN). Biography, research, and patents."

const aboutMeta = {
  title: aboutTitle,
  description: aboutDescription,
  path: "/about",
  ogType: "profile" as const,
  keywords:
    "Dillon Hurd, Dillon G. Hurd, Dillon Gene Hurd, Dillon Hurd Ph.D., Dillon Hurd PhD, W-PINN, Iowa State University",
  jsonLd: aboutJsonLd(applyGrainSchema(personJsonLd(neutralDescription)), {
    title: aboutTitle,
    description: aboutDescription,
  }),
}

export function About() {
  return (
    <>
      <PageMeta {...aboutMeta} />
      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy">Dillon G. Hurd</p>
        <div className="mt-6 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-start sm:gap-8">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/dillon-hurd-headshot-400.webp 400w, /images/dillon-hurd-headshot.webp 800w"
              sizes="(min-width: 640px) 176px, 160px"
            />
            <img
              src="/images/dillon-hurd-headshot.jpg"
              alt="Portrait of Dillon Hurd, Ph.D."
              width={800}
              height={800}
              {...{ fetchpriority: "high" }}
              className="h-40 w-40 border border-steel object-cover sm:h-44 sm:w-44"
            />
          </picture>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-navy sm:text-5xl">Dillon Hurd, Ph.D.</h1>
            <p className="mt-3 text-lg leading-snug sm:max-w-md">
              <span className="block sm:inline">Founder, engineer, and AI researcher</span>{" "}
              <span className="block sm:inline">who builds companies and the products behind them</span>
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-base leading-relaxed sm:text-lg">
          {neutralParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12">
          <GrainRelatedBlock />
        </div>

        <section className="mt-12" aria-labelledby="credentials-heading">
          <h2 id="credentials-heading" className="text-2xl font-semibold tracking-tight text-navy">
            Credentials
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12" id="research" aria-labelledby="research-heading">
          <h2 id="research-heading" className="text-2xl font-semibold tracking-tight text-navy">
            Research and patents
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed sm:text-lg">
            <p>{wPinnPlain}</p>
            <p>{tdrPlain}</p>
            <p>{otherApplications}</p>
          </div>
          <h3 className="mt-8 text-lg font-semibold text-navy">Papers</h3>
          <ul className="mt-3 space-y-4">
            {safePapers.map((paper) => (
              <li key={paper.href}>
                <ExternalLink href={paper.href}>{paper.title}</ExternalLink>
                <span className="mt-1 block text-sm">{paper.cite}</span>
              </li>
            ))}
          </ul>
          <h3 id="patents" className="mt-8 text-lg font-semibold text-navy">
            Patent
          </h3>
          <ul className="mt-3">
            <li>
              <ExternalLink href={heartPatent.href}>{heartPatent.title}</ExternalLink>
              <span className="mt-1 block text-sm">{heartPatent.cite}</span>
              <span className="mt-1 block text-sm">
                A solid-state heart (ventricular) assist device. Dillon Hurd is a named inventor.
              </span>
            </li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="profiles-heading">
          <h2 id="profiles-heading" className="text-2xl font-semibold tracking-tight text-navy">
            Profiles
          </h2>
          <ul className="mt-4 space-y-2">
            {profiles.map((profile) => (
              <li key={profile.href}>
                <ExternalLink href={profile.href} me>
                  {profile.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed">
            To talk about a project,{" "}
            <Link className="font-semibold text-navy underline underline-offset-4" to="/book">
              schedule a 30-minute intro call
            </Link>
            .
          </p>
        </section>
      </article>
    </>
  )
}
