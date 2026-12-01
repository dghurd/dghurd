import {
  heartPatent,
  neutralDescription,
  personId,
  personSameAs,
  safePapers,
} from "@/content/bio"
import { services } from "@/content/site"
import { SITE } from "@/lib/meta"

const organizationId = `${SITE}/#hurd-and-co`

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": organizationId,
      name: "Hurd & Co.",
      url: `${SITE}/`,
      image: `${SITE}/og.png`,
      logo: `${SITE}/images/logo-full.png`,
      description:
        "Hurd & Co. gives industrial and technology companies a senior engineer for hardware, software, and physics-informed models.",
      slogan: "Engineering · Product · Strategy",
      founder: { "@id": personId },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Place", name: "Midwest" },
      ],
      knowsAbout: [
        "engineering",
        "product development",
        "physics-informed machine learning",
        "process automation",
        "edge-to-cloud IoT",
      ],
    },
    ...services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.help,
      provider: { "@id": organizationId },
      areaServed: "United States",
    })),
  ],
}

export function personJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Dillon Hurd",
    givenName: "Dillon",
    additionalName: "Gene",
    familyName: "Hurd",
    honorificSuffix: "Ph.D.",
    alternateName: [
      "Dillon G. Hurd",
      "Dillon Gene Hurd",
      "Dillon Hurd, Ph.D.",
      "Dillon Hurd Ph.D.",
    ],
    url: `${SITE}/about`,
    mainEntityOfPage: `${SITE}/about`,
    description,
    affiliation: {
      "@type": "Organization",
      name: "Nemus Insights",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Iowa State University",
    },
    knowsAbout: [
      "physics-informed neural networks",
      "Wiener Physically-Informed Neural Network",
      "W-PINN",
      "hardware-software products",
      "edge-to-cloud IoT",
    ],
    subjectOf: [
      ...safePapers.map((paper) => ({
        "@type": "ScholarlyArticle",
        name: paper.title,
        datePublished: paper.datePublished,
        url: paper.href,
        isPartOf: { "@type": "Periodical", name: "Stats" },
      })),
      {
        "@type": "Patent",
        name: heartPatent.title,
        identifier: heartPatent.identifier,
        url: heartPatent.href,
      },
    ],
    sameAs: personSameAs,
  }
}

export const aboutDescriptionBase = neutralDescription
