import { PageShell, SectionHeader } from "@/components/site-nav"
import { SolanaWalletPanel } from "@/components/solana-wallet-panel"
import { mockStories } from "@/lib/mock-data"

export default function ChainPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Solana DevNet proof layer"
          title="Keep sensitive content off-chain. Anchor hashes and metadata only."
          body="The restored MVP treats chain as a proof registry: source hash, category, metadata URI, submitter wallet, and proof status. Large archive material remains encrypted off-chain."
        />
        <SolanaWalletPanel />
        <div className="grid gap-3">
          {mockStories.map((story) => (
            <article key={story.id} className="grid gap-3 border border-white/10 bg-zinc-950 p-4 md:grid-cols-[1fr_1fr_auto]">
              <div>
                <p className="text-sm font-black text-violet-300">{story.categoryLabel.en}</p>
                <h2 className="text-xl font-black text-white">{story.title.en}</h2>
              </div>
              <div className="text-sm font-bold leading-6 text-zinc-400">
                <p>{story.sourceHash}</p>
                <p>{story.metadataURI}</p>
              </div>
              <span className="self-center border border-cyan-300/25 bg-cyan-300/10 px-3 py-2 text-xs font-black uppercase text-cyan-100">{story.chainStatus}</span>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
