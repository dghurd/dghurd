import {
  heartPatent,
  neutralDescription,
  personId,
  personSameAs,
  safePapers,
} from "@/content/bio"
import { engagements, services } from "@/content/site"
import { canonicalUrl, SITE } from "@/lib/meta"

const organizationId = `${SITE}/#hurd-and-co`
const websiteId = `${SITE}/#website`

const organizationDescription =
  "Hurd & Co. is Dillon Hurd's independent consulting practice for senior engineering, product, and strategy. Hardware, software, and physics-informed AI from one Ph.D. engineer."

export function breadcrumbList(path: string, name: string) {
  const url = canonicalUrl(path)
  const itemListElement = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
  ]
  if (path !== "/") {
    itemListElement.push({ "@type": "ListItem", position: 2, name, item: url })
  }
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement,
  }
}

export function webPageNode(meta: { path: string; title: string; description: string }) {
  const url = canonicalUrl(meta.path)
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: "en",
    breadcrumb: { "@id": `${url}#breadcrumb` },
  }
}

export function pageJsonLd(
  meta: { path: string; title: string; description: string; name: string },
  extra: object[] = [],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [webPageNode(meta), breadcrumbList(meta.path, meta.name), ...extra],
  }
}

const offerCatalog = {
  "@type": "OfferCatalog",
  name: "Ways to work together",
  itemListElement: engagements.map((engagement) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: engagement.name,
      description: engagement.detail,
      provider: { "@id": organizationId },
      areaServed: "United States",
    },
  })),
}

const professionalService = {
  "@type": ["ProfessionalService", "Organization"],
  "@id": organizationId,
  name: "Hurd & Co.",
  url: `${SITE}/`,
  image: `${SITE}/og.png`,
  logo: `${SITE}/images/logo-full.png`,
  description: organizationDescription,
  slogan: "Engineering · Product · Strategy",
  founder: { "@id": personId },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Place", name: "Midwest" },
  ],
  knowsAbout: [
    "engineering",
    "product development",
    "strategy",
    "physics-informed machine learning",
    "physics-informed AI",
    "hardware-software products",
    "process automation",
    "edge-to-cloud IoT",
    "technical due diligence",
    "quantitative research",
    "financial modeling",
    "medical devices",
  ],
  hasOfferCatalog: offerCatalog,
}

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${SITE}/`,
  name: "Hurd & Co.",
  description: organizationDescription,
  publisher: { "@id": organizationId },
  inLanguage: "en",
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
    jobTitle: "Founder, engineer, and AI researcher",
    alternateName: [
      "Dillon G. Hurd",
      "Dillon Gene Hurd",
      "Dillon Hurd, Ph.D.",
      "Dillon Hurd Ph.D.",
    ],
    url: `${SITE}/about`,
    mainEntityOfPage: `${SITE}/about`,
    description,
    affiliation: [
      { "@id": organizationId },
      { "@type": "Organization", name: "Nemus Insights" },
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Iowa State University",
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "CMT Level I (Chartered Market Technician)",
      credentialCategory: "certification",
    },
    knowsAbout: [
      "physics-informed neural networks",
      "Wiener Physically-Informed Neural Network",
      "W-PINN",
      "hardware-software products",
      "edge-to-cloud IoT",
      "chemical and biological engineering",
      "quantitative research",
      "medical devices",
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

function withoutContext(node: Record<string, unknown>) {
  const { "@context": _context, ...rest } = node
  return rest
}

const homeMeta = {
  path: "/",
  name: "Home",
  title: "Hurd & Co. | Engineering, Product, and Strategy Consulting",
  description:
    "Hurd & Co. is Dillon Hurd's consulting practice for senior engineering, product, and strategy. Hardware, software, and physics-informed AI from one Ph.D. engineer. Book a 30-minute intro call.",
}

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    professionalService,
    website,
    withoutContext(personJsonLd(neutralDescription)),
    webPageNode(homeMeta),
    breadcrumbList("/", "Home"),
    ...services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.help,
      provider: { "@id": organizationId },
      areaServed: "United States",
    })),
  ],
}

export const aboutDescriptionBase = neutralDescription

export function aboutJsonLd(
  person: Record<string, unknown>,
  meta: { title: string; description: string },
) {
  return pageJsonLd(
    { path: "/about", name: "Dillon Hurd", title: meta.title, description: meta.description },
    [withoutContext(person)],
  )
}
