import Link from "next/link"
import { Chip, PageShell, SectionHeader } from "@/components/site-nav"
import { mockStories } from "@/lib/mock-data"

export default function ArchivePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Encrypted event index"
          title="Read the short sealed description first, then open the record."
          body="This public layer is free. It shows safe summaries, categories, tags, hashes, and proof state without exposing raw sensitive material."
        />

        <div className="grid gap-4">
          {mockStories.map((story) => (
            <article key={story.id} className="grid gap-5 border border-violet-300/20 bg-zinc-950 p-5 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-violet-300">{story.categoryLabel.en} / {story.categoryLabel.zh}</p>
                <h2 className="mt-3 text-3xl font-black text-white">{story.title.en}</h2>
                <p className="mt-3 text-base font-semibold leading-7 text-zinc-300">{story.sealedDescription.en}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {story.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)}
                </div>
              </div>
              <div className="flex flex-col justify-between gap-3 md:min-w-56">
                <div className="border border-white/10 bg-black p-3 text-xs font-bold leading-6 text-zinc-400">
                  <span className="block text-zinc-200">Proof hash</span>
                  {story.sourceHash}
                </div>
                <Link href={`/story/${story.id}`} className="bg-violet-500 px-5 py-3 text-center text-sm font-black text-white">
                  Open record
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
