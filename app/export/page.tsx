import { PageShell, SectionHeader } from "@/components/site-nav"
import { mockStories } from "@/lib/mock-data"

export default function ExportPage() {
  const exportJson = JSON.stringify(
    {
      project: "CounterArchive",
      version: "recovered-mvp",
      rules: [
        "Do not store sensitive raw content on-chain.",
        "Do not infer woman identity from voice automatically.",
        "Keep locked categories separate.",
        "Gate advanced semantic transformation, not basic archive access.",
      ],
      records: mockStories.map((story) => ({
        id: story.id,
        category: story.categoryLabel.en,
        hash: story.sourceHash,
        metadataURI: story.metadataURI,
        tags: story.tags,
      })),
    },
    null,
    2,
  )

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Agent-readable export"
          title="A clean JSON summary for judges, agents, and future rebuilds."
          body="This replaces dirty patch fragments with a compact, portable description of the MVP state."
        />
        <pre className="overflow-auto border border-white/10 bg-black p-5 text-sm leading-6 text-zinc-200">{exportJson}</pre>
      </section>
    </PageShell>
  )
}
