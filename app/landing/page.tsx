import Link from "next/link"
import { PageShell, SectionHeader } from "@/components/site-nav"

export default function LandingPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Demo landing"
          title="A hackathon-readable MVP with a real product spine."
          body="This page exists for judges and demo viewers: the archive is free, wallet login supports proof, verification is consent-based, and paid crypto unlocks hard semantic transformation."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["1", "Browse encrypted event cards", "Open /archive and inspect sealed descriptions, categories, tags, and proof hashes."],
            ["2", "Verify or contribute", "Open /submit to see the creator verification and contribution flow."],
            ["3", "Unlock transformation", "Open /generator and toggle the crypto unlock to show style-specific semantic output."],
          ].map(([step, title, body]) => (
            <article key={step} className="border border-violet-300/20 bg-zinc-950 p-5">
              <p className="text-sm font-black text-violet-300">Step {step}</p>
              <h2 className="mt-3 text-2xl font-black text-white">{title}</h2>
              <p className="mt-3 text-sm font-semibold leading-6 text-zinc-400">{body}</p>
            </article>
          ))}
        </div>
        <Link href="/archive" className="mt-8 inline-flex bg-violet-500 px-6 py-4 text-sm font-black text-white">Start demo</Link>
      </section>
    </PageShell>
  )
}
