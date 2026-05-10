import Link from "next/link"
import { PageShell } from "@/components/site-nav"

const actions = [
  {
    href: "/submit",
    title: "Submit endless events",
    zh: "持续提交事件",
    body: "Contribute sealed event records, safe summaries, proof notes, and voluntary verification routes.",
  },
  {
    href: "/archive",
    title: "View the database",
    zh: "浏览反档案数据库",
    body: "Browse encrypted short descriptions for free, open safe details, and decide what needs deeper transformation.",
  },
  {
    href: "/generator",
    title: "Unlock full generator",
    zh: "解锁完整生成器",
    body: "Use crypto unlocks for hard semantic transformation into creator-ready styles and formats.",
  },
]

export default function HomePage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-violet-300/15">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#05030a_0%,#160624_42%,#061017_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl items-center gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1fr_.86fr]">
          <div>
            <p className="mb-5 text-sm font-black uppercase tracking-[0.28em] text-violet-300">CounterArchive / 反档案</p>
            <h1 className="max-w-5xl text-5xl font-black leading-none tracking-normal text-white md:text-7xl">
              Submit. Browse. Unlock semantic power.
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-semibold leading-9 text-zinc-300">
              Free archive browsing stays open. Contributors add endless sealed events. Creators can pay with crypto when they need full semantic transformation.
              <br />
              免费浏览档案，持续贡献事件；需要完整语义转换时，再用加密钱包解锁创作者功能。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/submit" className="bg-violet-500 px-6 py-4 text-base font-black text-white shadow-[0_0_40px_rgba(168,85,247,.35)]">
                Submit event / 提交事件
              </Link>
              <Link href="/archive" className="border border-cyan-300/30 bg-cyan-300/10 px-6 py-4 text-base font-black text-cyan-100">
                View database / 查看数据库
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            {actions.map((item) => (
              <Link key={item.href} href={item.href} className="group border border-violet-300/20 bg-black/45 p-5 transition hover:border-violet-300/60 hover:bg-violet-500/10">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200">{item.zh}</p>
                <h2 className="mt-3 text-3xl font-black text-white">{item.title}</h2>
                <p className="mt-3 text-base font-semibold leading-7 text-zinc-300">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
