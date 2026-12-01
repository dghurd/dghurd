/**
 * Home hero headline.
 *
 * DEFAULT: A
 * To swap the hero, change ACTIVE_HEADLINE to "B" or "C".
 * Do not edit the Home page to change the headline.
 */
export const HEADLINES = {
  A: {
    id: "A",
    eyebrow: "Engineering · Product · Strategy",
    title: "Senior engineering for companies that build real things.",
    subhead:
      "A founder who built and sold a company, and a Ph.D. engineer who still builds: hardware, software, and physics-informed AI from one person.",
  },
  B: {
    id: "B",
    eyebrow: "Engineering · Product · Strategy",
    title: "From prototype to product, without hiring a department.",
    subhead:
      "Fractional engineering leadership, 0-to-1 product development, and applied AI.",
  },
  C: {
    id: "C",
    eyebrow: "Engineering · Product · Strategy",
    title: "Where physics meets software.",
    subhead:
      "Connected products and physics-informed models for industrial, ag-tech, and health teams.",
  },
} as const

export const ACTIVE_HEADLINE = "A" satisfies keyof typeof HEADLINES

export const headline = HEADLINES[ACTIVE_HEADLINE]
