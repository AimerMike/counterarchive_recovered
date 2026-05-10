import Link from "next/link"
import { Chip, PageShell } from "@/components/site-nav"
import { getStory } from "@/lib/mock-data"

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const story = getStory(id)

  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-6">
        <Link href="/archive" className="text-sm font-black text-violet-300 hover:text-violet-100">
          Back to archive
        </Link>
        <p className="mt-8 text-sm font-black uppercase tracking-[0.24em] text-violet-300">{story.categoryLabel.en} / {story.categoryLabel.zh}</p>
        <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-6xl">{story.title.en}</h1>
        <p className="mt-2 text-2xl font-black text-violet-200">{story.title.zh}</p>

        <div className="mt-8 grid gap-5">
          <section className="border border-cyan-300/20 bg-cyan-300/5 p-5">
            <h2 className="text-xl font-black text-cyan-100">Sealed short description</h2>
            <p className="mt-3 text-base font-semibold leading-8 text-zinc-200">{story.sealedDescription.en}</p>
            <p className="mt-3 text-base font-semibold leading-8 text-zinc-400">{story.sealedDescription.zh}</p>
          </section>
          <section className="border border-violet-300/20 bg-violet-950/15 p-5">
            <h2 className="text-xl font-black text-violet-100">Safe detail layer</h2>
            <p className="mt-3 text-base font-semibold leading-8 text-zinc-200">{story.detail.en}</p>
            <p className="mt-3 text-base font-semibold leading-8 text-zinc-400">{story.detail.zh}</p>
          </section>
          <section className="border border-white/10 bg-black p-5">
            <h2 className="text-xl font-black text-white">Proof metadata</h2>
            <dl className="mt-4 grid gap-3 text-sm font-bold text-zinc-300">
              <div><dt className="text-zinc-500">Source hash</dt><dd>{story.sourceHash}</dd></div>
              <div><dt className="text-zinc-500">Metadata URI</dt><dd>{story.metadataURI}</dd></div>
              <div><dt className="text-zinc-500">Chain status</dt><dd>{story.chainStatus}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">{story.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)}</div>
          </section>
        </div>
      </section>
    </PageShell>
  )
}
