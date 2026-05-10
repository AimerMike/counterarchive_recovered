"use client"

import Link from "next/link"
import { SolanaWalletButton } from "@/components/solana-wallet-panel"

const links = [
  { href: "/", label: "Home" },
  { href: "/archive", label: "Database" },
  { href: "/submit", label: "Submit" },
  { href: "/generator", label: "Generator" },
  { href: "/wallet", label: "Wallet" },
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-400/20 bg-[#05030a]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:px-6 xl:flex-row xl:items-center xl:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-violet-300/40 bg-violet-500/15 text-sm font-black text-violet-100 shadow-[0_0_28px_rgba(168,85,247,.25)]">
            CA
          </span>
          <span>
            <span className="block text-lg font-black text-white">CounterArchive</span>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              encrypted counter-memory
            </span>
          </span>
        </Link>

        <nav className="flex flex-wrap gap-2 text-sm font-bold text-zinc-300">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="border border-transparent px-3 py-2 hover:border-violet-300/30 hover:bg-violet-500/10 hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <SolanaWalletButton />
      </div>
    </header>
  )
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#05030a] text-zinc-100">
      <SiteNav />
      {children}
    </main>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string
  title: string
  body?: string
}) {
  return (
    <div className="mb-8 max-w-5xl">
      {eyebrow ? <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-violet-300">{eyebrow}</p> : null}
      <h1 className="text-4xl font-black leading-tight tracking-normal text-white md:text-6xl">{title}</h1>
      {body ? <p className="mt-5 max-w-3xl text-lg font-semibold leading-8 text-zinc-300">{body}</p> : null}
    </div>
  )
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-8 items-center border border-cyan-300/25 bg-cyan-300/10 px-2.5 text-xs font-black uppercase tracking-[0.12em] text-cyan-100">
      {children}
    </span>
  )
}
