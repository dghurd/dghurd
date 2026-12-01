/**
 * CONTACT EMAIL — PLACEHOLDER
 * There is no live inbox yet. Cal.com is the only live contact path.
 * This is the only email address on the site. When the inbox exists,
 * set live to true. Do not add a second address.
 */
export const contactEmail = {
  address: "hello@dillonghurd.com",
  live: false,
  label: "Placeholder — this inbox is not active yet.",
} as const

/** Live Cal.com event. Change this if the event slug changes. */
export const BOOKING_URL = "https://cal.com/dillon-hurd/setup-meeting"
export const BOOKING_EMBED_URL = `${BOOKING_URL}?embed=true`

/**
 * The Cal.com event page currently shows a fee in the scheduler header.
 * An iframe would put that fee on this site, so the embed stays off.
 * Set this to true only after that fee is no longer shown on the event page.
 */
export const EMBED_SCHEDULER = false

export const meeting = {
  length: "30 minutes",
  where: "Google Meet",
  when: "Fridays, 12 to 4 PM Central Time (CT)",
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
    for: "Founders and leaders without a senior technical peer",
    help: "Architecture review, roadmap, build versus buy, technical due diligence, hiring plans, and time as a fractional engineering lead.",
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
    help: "Hybrid models, including W-PINN-style models, for forecasting, virtual sensing, and back-testing.",
    deliverables: "A working model, a validation report, and code someone else can run.",
  },
  {
    name: "Process automation and optimization",
    for: "Operators and manufacturers",
    help: "Controls strategy, data pipelines, and work aimed at how a process actually performs.",
    deliverables: "A control or optimization design, a pilot, and a results readout.",
  },
] as const

/**
 * Engagement shapes. Do not add prices to this file or to the pages.
 * Fees are quoted after the intro call.
 */
export const engagements = [
  {
    name: "Intro call",
    detail:
      "Thirty minutes on Google Meet, Fridays 12 to 4 PM Central. We use it to understand the problem and whether it is a fit.",
  },
  {
    name: "Advisory retainer",
    detail:
      "A monthly block of hours for ongoing technical leadership. The hours and the fee are quoted after the intro call.",
  },
  {
    name: "Project",
    detail:
      "A fixed scope, milestones, and a fixed fee, usually two to eight weeks. You get a written proposal within three business days of the call.",
  },
] as const

export const audiences = [
  {
    name: "Manufacturers",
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
] as const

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
    detail: "Named inventor, including a solid-state heart assist device.",
  },
  {
    title: "Built and sold",
    detail: "Co-founded a hardware-software company that was acquired in 2024.",
  },
] as const

export const steps = [
  {
    title: "Intro call",
    detail:
      "Thirty minutes on Google Meet. Fridays, 12 to 4 PM Central. We look at the problem and whether it is a fit.",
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
