import { profiles } from "@/content/site"

export const personId = "https://dillonghurd.com/#dillon-hurd"

export const neutralParagraphs = [
  "He co-founded Haber Technologies and was its president from 2019 to 2024. The company was acquired in 2024.",
  "As president of Haber, he handled the business as well as the engineering: business development and strategy, raising capital and managing investors, and reporting to and working with the board.",
  "Dillon Hurd, Ph.D. (Dillon G. Hurd) is an engineer who builds hardware, software, and the models that connect them. He holds a Ph.D. in Chemical & Biological Engineering from Iowa State University, where he developed the Wiener Physically-Informed Neural Network (W-PINN), a physics-informed neural network for nonlinear dynamic systems.",
  "He is a named inventor on US10918772B1, a solid-state heart (ventricular) assist device, and he authored NIH and NSF STTR Phase I grant proposals. His Ph.D. research applied W-PINN to Type 1 diabetes glucose forecasting for artificial pancreas systems.",
  "In 2019, and again from 2026 as a contractor, he did modeling and quantitative analysis for Greenwich Creek Capital Management. He developed and back-tested systematic trading strategies, quantitative models, and supporting software, plus predictive models for investment research. W-PINN outperformed standard LSTM networks on dynamic time-series forecasting and control, and preliminary work applying it to financial-market data showed promising early results. That work used regression and time-series analysis, numerical optimization, machine learning with PyTorch, TensorFlow, and scikit-learn, and back-testing.",
  "He is Head of Product at Nemus Insights, whose agentic health insurance and benefits platform grew from zero to more than 1,000 users in its first eight months.",
]

export const credentials = [
  "Ph.D. in Chemical & Biological Engineering, Iowa State University",
  "M.Eng. and B.S., Iowa State University",
  "CMT Level I (Chartered Market Technician)",
]

export const safePapers = [
  {
    title:
      "Two-Stage Wiener-Physically-Informed-Neural-Network (W-PINN) AI Methodology for Highly Dynamic and Highly Complex Static Processes",
    cite: "Stats, 2026",
    href: "https://doi.org/10.3390/stats9010006",
    datePublished: "2026-01-02",
  },
  {
    title:
      "Theoretically Based Dynamic Regression (TDR)—A New and Novel Regression Framework for Modeling Dynamic Behavior",
    cite: "Stats, 2025",
    href: "https://doi.org/10.3390/stats8040089",
    datePublished: "2025-09-30",
  },
]

export const heartPatent = {
  title: "Solid state heart assist device",
  cite: "US10918772B1",
  href: "https://patents.google.com/patent/US10918772B1",
  identifier: "US10918772B1",
}

export const wPinnPlain =
  "W-PINN is the Wiener Physically-Informed Neural Network, a physics-informed neural network for nonlinear dynamic systems. The published method is a two-stage approach for processes that are highly dynamic, or highly complex and static."

export const otherApplications =
  "Ph.D. research applied W-PINN to Type 1 diabetes glucose forecasting for artificial pancreas systems. The same methods have also been applied to distillation-column control."

export const tdrPlain =
  "Theoretically Based Dynamic Regression (TDR) is a regression framework for modeling dynamic behavior."

export const neutralDescription = neutralParagraphs.join(" ")

export const personSameAs = profiles.map((profile) => profile.href)
