/** Booking on Cal.com is the only contact path. Do not publish an email address. */

/** Live Cal.com event. Change this if the event slug changes. */
export const BOOKING_URL = "https://cal.com/dillon-hurd/setup-meeting"
export const BOOKING_EMBED_URL = `${BOOKING_URL}?embed=true`

/**
 * The Cal.com event page currently shows a fee in the scheduler header.
 * An iframe would put that fee on this site, so the embed stays off.
 * Set this to true only after that fee is no longer shown on the event page.
 */
export const EMBED_SCHEDULER = false

/** Availability lives in Cal.com. Do not put days or hours on the site. */
export const meeting = {
  length: "30 minutes",
  where: "Google Meet",
} as const

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dillon-g-hurd" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=CdxiJikAAAAJ" },
  { label: "ORCID", href: "https://orcid.org/0000-0003-3648-3262" },
  { label: "GitHub", href: "https://github.com/dghurd" },
  { label: "SciProfiles", href: "https://sciprofiles.com/profile/5632745" },
  { label: "F6S", href: "https://www.f6s.com/dillonhurd" },
] as const

export const services = [
  {
    name: "Technical advisory and strategy",
    for: "Founders and leaders without a senior technical peer, before or after a raise",
    help: "Architecture review, roadmap, build versus buy, technical due diligence, hiring plans, fundraising and board readiness (the technical story behind a raise, investor and board updates), and time as a fractional engineering lead.",
    deliverables: "A written review, a roadmap, a decision memo, and regular office hours.",
  },
  {
    name: "0-to-1 product development",
    for: "Teams shipping a connected product",
    help: "Hardware and software scoping, IoT and edge-to-cloud design, over-the-air updates, and a plan from prototype to production.",
    deliverables: "An architecture, a prototype, a test plan, and handoff notes.",
  },
  {
    name: "Physics-informed ML and modeling",
    for: "Teams with dynamic, noisy, real-world processes",
    help: "Hybrid models, including W-PINN-style models, for forecasting, virtual sensing, and back-testing. Applications include medical forecasting for artificial-pancreas glucose models and financial time series.",
    deliverables: "A working model, a validation report, and code someone else can run.",
  },
  {
    name: "Process automation and optimization",
    for: "Operators and manufacturers",
    help: "Controls strategy, data pipelines, and work aimed at how a process actually performs.",
    deliverables: "A control or optimization design, a pilot, and a results readout.",
  },
  {
    name: "Quantitative research and financial modeling",
    for: "Funds, fintech teams, and investment researchers",
    help: "Systematic strategy development and back-testing, time-series and predictive models, and physics-informed methods applied to market data.",
    deliverables: "A tested model, a back-test report, and code your team can run.",
  },
] as const

/**
 * Engagement shapes. Do not add prices to this file or to the pages.
 * Fees are quoted after the intro call.
 */
export const engagements = [
  {
    name: "Consultations",
    detail:
      "Focused working sessions on a specific problem: an architecture review, a build-versus-buy call, a technical due-diligence question, or a second opinion before a big decision. Booked as needed.",
  },
  {
    name: "Advisory retainer",
    detail:
      "A monthly block of hours for ongoing technical and strategic leadership, with regular office hours and on-call guidance between them. Hours and fee are set after the intro call.",
  },
  {
    name: "Work management and project oversight",
    detail:
      "Hands-on oversight of your team, contractors, or vendors: setting the plan, running reviews, tracking milestones, and making sure what gets built matches what was scoped.",
  },
  {
    name: "Fixed-scope projects",
    detail:
      "A defined deliverable with milestones and a fixed fee, usually two to eight weeks. You get a written proposal within three business days of the intro call.",
  },
  {
    name: "Principal investigator on federal grants",
    detail:
      "Serving as PI or co-PI on federal research grants, including USDA (NIFA and USDA SBIR), NIH, and NSF SBIR and STTR programs, from proposal writing through technical execution and reporting.",
  },
  {
    name: "Speaking engagements",
    detail:
      "Talks and panels on physics-informed AI, building hardware-software products, and taking a technical startup from founding to acquisition.",
  },
  {
    name: "Technical reviews",
    detail:
      "Independent technical review for academic and research-affiliated work: grant proposals, manuscripts, research programs, and technical due diligence.",
  },
] as const

export const industries = [
  {
    name: "Manufacturing and industrial equipment",
    detail:
      "Midwest and Iowa manufacturers adding connected products or software to equipment they already build.",
  },
  {
    name: "Ag-tech and bio-process",
    detail:
      "Ag-tech, food, and bio-process startups, from seed stage to Series B, that need a senior technical lead.",
  },
  {
    name: "Hardware and IoT",
    detail:
      "Hardware and IoT teams that need an edge-to-cloud architecture, over-the-air updates, and a path from prototype to production.",
  },
  {
    name: "Fintech and quantitative research",
    detail:
      "Modeling and quantitative analysis for Greenwich Creek Capital Management in 2019, and again from 2026 as a contractor: systematic trading strategies, quantitative models, supporting software, and predictive models for investment research. Preliminary work applying W-PINN to financial-market data showed promising early results.",
  },
  {
    name: "Health tech and med tech",
    detail:
      "Named inventor on US10918772B1, a solid-state heart (ventricular) assist device, and author of NIH and NSF STTR Phase I grant proposals. Ph.D. research applied W-PINN to Type 1 diabetes glucose forecasting for artificial pancreas systems.",
  },
  {
    name: "Insurtech",
    detail:
      "Head of Product at Nemus Insights, an agentic health insurance and benefits platform that grew from zero to more than 1,000 users in its first eight months.",
  },
] as const

export const whyHurd = {
  heading: "Founder experience and engineering depth, in one person.",
  intro:
    "Most technical advisors have built either the product or the company. Dillon has built both. He co-founded Haber Technologies, raised more than $7 million, grew revenue from $0 to $2 million, and led it as president through its acquisition in 2024. Since then he has helped the Nemus Insights team go from zero to more than 1,000 users in its first eight months.",
  points: [
    {
      title: "Engineering and research",
      detail:
        "Ph.D. engineer, published researcher, and named inventor on U.S. patents. Physics-informed AI and machine learning, including the W-PINN method he created.",
    },
    {
      title: "Physical products, end to end",
      detail:
        "Software, electrical, mechanical, and manufacturing, from the first prototype through production at scale and the field teams that support it.",
    },
    {
      title: "The business side",
      detail:
        "Business development, business strategy, fundraising and investor management, and board management, learned as a founder and president rather than from the sidelines.",
    },
  ],
  close: "That mix means the technical plan and the business plan get made together.",
} as const

export const proof = [
  {
    title: "Ph.D., Iowa State",
    detail: "Chemical & Biological Engineering.",
  },
  {
    title: "Peer-reviewed papers",
    detail: "Physics-informed models, including W-PINN and TDR.",
  },
  {
    title: "U.S. patents",
    detail: "Named inventor, including a solid-state heart (ventricular) assist device.",
  },
  {
    title: "Founded, funded, and sold",
    detail:
      "Co-founded Haber Technologies, raised more than $7M, grew revenue from $0 to $2M, and led it to a 2024 acquisition.",
  },
  {
    title: "Zero to 1,000+ users",
    detail: "Helped Nemus Insights reach more than 1,000 users in its first eight months.",
  },
] as const

export const steps = [
  {
    title: "Intro call",
    detail:
      "Booked through Cal.com. We look at the problem and whether it is a fit.",
  },
  {
    title: "Scoped proposal",
    detail:
      "A short written scope and fee. For a fixed project, the proposal is ready within three business days of the call.",
  },
  {
    title: "Work and weekly check-ins",
    detail: "We work against the scope and review progress every week.",
  },
] as const

export const goodFit = [
  "You want one senior person on the architecture, the model, or the build plan.",
  "The work is a connected product, a technical roadmap, a physics-informed model, or a process-control problem.",
  "You can make time for a weekly check-in.",
]

export const notAFit = [
  "You need a large team to staff a build.",
  "You want a strategy deck with no technical work behind it.",
  "You are looking for staff augmentation rather than a senior technical lead.",
]
