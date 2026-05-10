import Link from "next/link"
import { PageShell, SectionHeader } from "@/components/site-nav"

const routes = [
  "Voice message review / 语音留言审核",
  "Scheduled live call / 预约实时通话",
  "Community vouch + wallet signature / 社群担保 + 钱包签名",
]

const demoEvents = [
  {
    title: "Archive 1: Bodily access wrapped in medical authority",
    zhTitle: "档案 1：被医疗权威包裹的身体接触权",
    hook:
      "When care becomes a bodily access system, the probe under the white coat turns into a digital weapon against consent.",
    zhHook: "当照护系统转化为身体准入系统，白袍下的探针成为了剥夺意志的数字武器。",
    material:
      "A structural record about hospital authority, sedation, digital storage devices, and harm against women in vulnerable care settings. The fiction layer studies how institutional trust can become cover for abuse.",
    axes: "Camera and evidence-chain axis + legal/procedural power axis",
    reverseTest: "Reverse evidence control: let ownership of evidence drive suspense.",
    storyTitle: "The Observer of the Silent Sea",
    transformed:
      "In a near future ruled by Deep Blue Medicine, pain is treated as procedural noise. An will-auditor holds protected anesthesia authority and claims to optimize citizens lost in neural systems. During each sacred cleanup, he uses Zero, a drug that breaks consciousness into fragments, while private visual sensors upload patients' unconscious reactions to the Abyss Archive. The conflict begins when he claims naming rights over the footage. A patient once considered voiceless has planted an illegal bio-plugin inside consciousness itself, recording his tremor during the procedure. In the court of procedural power, whoever owns the camera owns the definition of care.",
  },
  {
    title: "Archive 2: Mobility freedom and border identity collapse",
    zhTitle: "档案 2：移动自由与边界身份的消亡",
    hook:
      "The traveler's desire to explore is converted by religious authority into a bloody livestream of purification.",
    zhHook: "旅居者的探索欲在宗教权威的话术下，被异化为一场关于净化的血色直播。",
    material:
      "A structural record about an attack against two foreign women in Morocco, where filming became a medium for terror, hatred, and ownership of interpretation.",
    axes: "Religious axis + geographic axis",
    reverseTest: "Reverse legitimacy language: convert official or religious wording into terror.",
    storyTitle: "The Pilgrims' Livestream",
    transformed:
      "Two strangers searching for a spiritual wilderness enter an unmarked zone called the Pure Border. Its guardians are not police but self-declared shepherds of the soul. Through religious language, they define curiosity as invasive impurity. Instead of expelling the travelers, they launch a livestream called Final Testimony. Violence is translated as doctrine, screaming is renamed response, and the right to translate belongs to those holding the blade and the lens. The event becomes a territorial war over who is allowed to belong. By ritualizing and mediating brutality, the attackers build a sacred territory based on fear, making erasure a preset result inside the search algorithm.",
  },
  {
    title: "Archive 3: Objectified reproduction and species-continuation rhetoric",
    zhTitle: "档案 3：被物化的生育职能与物种延续话术",
    hook:
      "When reproduction is declared a supreme species mission, the individual womb becomes a colony occupied by chains and needles.",
    zhHook: "当繁育被定义为至高无上的族群使命，个体的子宫便成了被铁链与针管永久占领的殖民地。",
    material:
      "A structural record about chained elephant breeding, infant animals used as emotional hostages, and the death of an elderly female turtle under repeated artificial insemination pressure. The fiction layer studies how authority uses survival rhetoric to occupy bodily contact rights.",
    axes: "Master/pet axis + biological-chain metaphor axis",
    reverseTest: "Reverse care labor: whose unpaid care becomes another actor's freedom?",
    storyTitle: "The Last Light in the Petri Dish",
    transformed:
      "Inside the Life Seed Vault, the last Mother is worshiped as sacred while living as a prisoner. Administrators insist she carries the holy duty of preserving civilization. To prevent depression or refusal, they build an emotional-anchor system: her only offspring is placed behind a fence, receiving food only when the Mother accepts cold automated probes carrying male genetic sequences. Reproduction is no longer life unfolding, but calculated extraction. Science, care, and survival legalize invasion. After the ninth optimization implant causes organ collapse, the administrators panic. They realize they were never saving the species; they were feeding on pain while calling it life. The event is renamed not as scientific cost, but as a hunt against bodily sovereignty wearing the costume of continuation.",
  },
]

export default function SubmitPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Submit and verify / 提交与验证"
          title="Feed the database. Unlock the generator."
          body="Anyone can contribute sealed events and browse the public database. Creator verification is voluntary and consent-based. Full semantic transformation can be unlocked through crypto."
        />

        <div className="grid gap-5 lg:grid-cols-[1fr_.9fr]">
          <form className="grid gap-4 border border-violet-300/20 bg-zinc-950 p-5">
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.14em] text-zinc-400">
              Archive category / 档案分类
              <select className="border border-white/10 bg-black p-3 text-base normal-case tracking-normal text-white">
                <option>Credit Theft / 男盗女创</option>
                <option>Manufactured Lies / 人为规训谎言</option>
                <option>Misogyny Crimes / 厌女恶性犯罪</option>
                <option>Other / 其他</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.14em] text-zinc-400">
              Short sealed description / 加密短描述
              <textarea className="min-h-32 border border-white/10 bg-black p-3 text-base normal-case tracking-normal text-white" placeholder="Write a safe minimized public summary / 写入安全、压缩后的公开摘要" />
            </label>
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.14em] text-zinc-400">
              Source or proof note / 来源或证明备注
              <textarea className="min-h-32 border border-white/10 bg-black p-3 text-base normal-case tracking-normal text-white" placeholder="Keep sensitive raw details off public display. Store hashes and metadata only. / 敏感原文不公开，只保存哈希与元数据。" />
            </label>
            <button type="button" className="bg-violet-500 px-5 py-4 text-sm font-black text-white">Save local demo contribution / 保存本地演示贡献</button>
          </form>

          <aside className="border border-cyan-300/20 bg-cyan-300/5 p-5">
            <h2 className="text-3xl font-black text-white">Woman creator verification / 女性创作者验证</h2>
            <p className="mt-3 text-base font-semibold leading-7 text-zinc-300">
              Choose a voluntary route. Reviewers confirm creator identity and consent context; the app keeps verification state and proof hash by default.
              选择自愿路径，由审核者确认创作者身份与同意语境；系统默认只保存验证状态与证明哈希。
            </p>
            <div className="mt-5 grid gap-3">
              {routes.map((route) => (
                <div key={route} className="border border-white/10 bg-black/60 p-4 text-sm font-black text-cyan-100">{route}</div>
              ))}
            </div>
            <Link href="/chain" className="mt-5 inline-flex bg-white px-5 py-4 text-sm font-black text-black">Connect wallet / 连接钱包</Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <div className="mb-6 max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-violet-300">Demo event transformations / 演示事件转换</p>
          <h2 className="mt-3 text-4xl font-black text-white">Three submitted structures, three generator outputs.</h2>
        </div>
        <div className="grid gap-5">
          {demoEvents.map((event) => (
            <article key={event.title} className="border border-violet-300/20 bg-black/50 p-5">
              <div className="grid gap-4 lg:grid-cols-[.95fr_1.05fr]">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-200">{event.zhTitle}</p>
                  <h3 className="mt-2 text-3xl font-black text-white">{event.title}</h3>
                  <p className="mt-4 text-base font-black leading-7 text-violet-100">{event.hook}</p>
                  <p className="mt-2 text-base font-semibold leading-7 text-zinc-300">{event.zhHook}</p>
                  <p className="mt-4 text-sm font-semibold leading-6 text-zinc-400">{event.material}</p>
                  <div className="mt-4 grid gap-2 text-sm font-bold text-zinc-300">
                    <p><span className="text-violet-200">Semantic axes:</span> {event.axes}</p>
                    <p><span className="text-violet-200">Reverse test:</span> {event.reverseTest}</p>
                  </div>
                </div>
                <div className="border border-white/10 bg-zinc-950 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-300">Transformed story / 转换故事</p>
                  <h4 className="mt-3 text-2xl font-black text-white">[{event.storyTitle}]</h4>
                  <p className="mt-4 text-base font-semibold leading-8 text-zinc-300">{event.transformed}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
