/**
 * Grain-related biography, papers, and patents.
 * This is the only module that mentions grain drying, DRI-Stack, or APEX.
 * To remove that material from the page and from Person schema, delete this
 * file and the two uses in src/pages/About.tsx (the block, and applyGrainSchema).
 */
import { ExternalLink } from "@/components/ExternalLink"

export const grainParagraphs = [
  "He is Chief Engineering & Technology Director at Shivvers Technology & Innovation Group (STIG), where he leads engineering for Shivvers' grain-drying division and a 12-person software, electrical, mechanical, and field team. He architected APEX, an edge-to-cloud IoT platform for counterflow dryers and multi-bin sites, including remote monitoring, sensor fusion, and over-the-air updates.",
  "At Haber Technologies he invented the DRI-Stack® grain-drying system, with about 20% shorter time-to-dry and IoT-based controls. The company raised more than $7 million, grew revenue from $0 to $2 million in four years, and was acquired by Shivvers Manufacturing in spring 2024.",
]

export const grainPaper = {
  title:
    "A powerful AI grain moisture sensor approach with demonstration on a real in-bin grain dryer",
  cite: "Smart Agricultural Technology, 2025",
  href: "https://doi.org/10.1016/j.atech.2025.101467",
  datePublished: "2025-09-29",
  publication: "Smart Agricultural Technology",
}

export const grainPatents = [
  {
    title:
      "Framework for monitoring, controlling, reporting, recording and data authentication of grain storage container systems",
    cite: "US20230413733A1",
    href: "https://patents.google.com/patent/US20230413733A1",
    identifier: "US20230413733A1",
  },
  {
    title: "Autonomous crop drying, conditioning and storage management",
    cite: "CA3224883A1",
    href: "https://patents.google.com/patent/CA3224883A1",
    identifier: "CA3224883A1",
  },
]

export const grainApplicationNote =
  "W-PINN and theoretically based dynamic regression have also been applied to in-bin grain moisture sensing."

export function GrainRelatedBlock() {
  return (
    <section aria-labelledby="industry-background">
      <h2 id="industry-background" className="text-2xl font-semibold tracking-tight text-navy">
        Current role and earlier product
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed sm:text-lg">
        {grainParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>{grainApplicationNote}</p>
      </div>
      <h3 className="mt-8 text-lg font-semibold text-navy">Related paper</h3>
      <ul className="mt-3 space-y-4">
        <li>
          <ExternalLink href={grainPaper.href}>{grainPaper.title}</ExternalLink>
          <span className="mt-1 block text-sm">{grainPaper.cite}</span>
        </li>
      </ul>
      <h3 className="mt-8 text-lg font-semibold text-navy">Related patents</h3>
      <ul className="mt-3 space-y-4">
        {grainPatents.map((patent) => (
          <li key={patent.identifier}>
            <ExternalLink href={patent.href}>{patent.title}</ExternalLink>
            <span className="mt-1 block text-sm">{patent.cite}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

type Schema = Record<string, unknown>

function asList(value: unknown) {
  if (Array.isArray(value)) return value
  if (value) return [value]
  return []
}

export function applyGrainSchema(schema: Schema): Schema {
  const knowsAbout = Array.isArray(schema.knowsAbout) ? schema.knowsAbout : []
  const subjectOf = Array.isArray(schema.subjectOf) ? schema.subjectOf : []
  return {
    ...schema,
    jobTitle: [...asList(schema.jobTitle), "Chief Engineering & Technology Director"],
    worksFor: [
      ...asList(schema.worksFor),
      {
        "@type": "Organization",
        name: "Shivvers Technology & Innovation Group",
        alternateName: "STIG",
      },
    ],
    description: `${String(schema.description)} ${grainParagraphs.join(" ")}`,
    knowsAbout: [...knowsAbout, "grain drying", "APEX", "DRI-Stack"],
    subjectOf: [
      ...subjectOf,
      {
        "@type": "ScholarlyArticle",
        name: grainPaper.title,
        datePublished: grainPaper.datePublished,
        url: grainPaper.href,
        isPartOf: { "@type": "Periodical", name: grainPaper.publication },
      },
      ...grainPatents.map((patent) => ({
        "@type": "Patent",
        name: patent.title,
        identifier: patent.identifier,
        url: patent.href,
      })),
    ],
  }
}
