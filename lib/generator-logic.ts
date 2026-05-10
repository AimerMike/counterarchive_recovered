import { getStory } from "./mock-data"

export type GeneratorInput = {
  storyId: string
  medium: "game_questline" | "poetic_manifesto" | "investigative_brief" | "exhibition_wall_text" | "platform_report"
  axes: string[]
  reversals: string[]
  paidUnlocked: boolean
}

export const mediumOptions = [
  { id: "game_questline", label: "Game mission line" },
  { id: "poetic_manifesto", label: "Poetic manifesto" },
  { id: "investigative_brief", label: "Investigative brief" },
  { id: "exhibition_wall_text", label: "Exhibition wall text" },
  { id: "platform_report", label: "Platform report" },
] as const

export const generatorAxisOptions = [
  "Gendered authorship",
  "Evidence control",
  "Platform visibility",
  "Legal/procedural authority",
  "Memory erasure",
  "Care labor and access",
]

export const reversalOptions = [
  "Reverse credibility",
  "Reverse evidence ownership",
  "Reverse shame attribution",
  "Reverse searchability",
  "Reverse memory erasure",
]

export function generateCounterArchiveOutput(input: GeneratorInput) {
  const story = getStory(input.storyId)
  const medium = mediumOptions.find((item) => item.id === input.medium)?.label ?? input.medium

  if (!input.paidUnlocked) {
    return {
      title: "Locked semantic transformation",
      plan: [
        "Connect wallet.",
        "Verify creator identity through a consent-based route.",
        "Pay a small crypto unlock for the generation run.",
      ],
      body: "The archive remains free. Only the hard semantic transformation tool is gated because it performs creator-grade restructuring, safety review, and style-specific output.",
      safety: "No raw unsafe details are expanded before unlock.",
    }
  }

  return {
    title: `${medium}: ${story.title.en}`,
    plan: [
      `Source hash retained: ${story.sourceHash}`,
      `Locked category: ${story.categoryLabel.en}`,
      `Axes: ${input.axes.join(", ") || "Evidence control"}`,
      `Reverse tests: ${input.reversals.join(", ") || "Reverse credibility"}`,
      "Generate structured plan before prose.",
      "Produce creator-facing language without exposing unsafe raw detail.",
    ],
    body:
      `A sealed record becomes a creator-facing map. The protagonist restores sequence, names who holds proof, and turns erased labor into a visible chain. ` +
      `The transformation keeps the archive's evidence boundary intact while changing the style into ${medium.toLowerCase()} for women creators.`,
    safety:
      "The output avoids graphic detail, real faces, operational harm steps, private identifiers, and unsupported legal claims.",
  }
}
