"use client"

import { useMemo, useState } from "react"
import { PageShell } from "@/components/site-nav"
import { useSolanaWallet } from "@/components/solana-provider"

type Sample = {
  id: string
  title: string
  titleZh: string
  hook: string
  hookZh: string
  material: string
  materialZh: string
  axes: string[]
  reverseTest: string
  outputTitle: string
  outputTitleZh: string
  preview: string
  fullOutput: string
}

const samples: Sample[] = [
  {
    id: "medical-authority",
    title: "Archive 1: Bodily access wrapped in medical authority",
    titleZh: "档案 1：被医疗权威包裹的身体接触权",
    hook: "When care becomes a bodily access system, the probe under the white coat turns into a digital weapon against consent.",
    hookZh: "当照护系统转化为身体准入系统，白袍下的探针成为了剥夺意志的数字武器。",
    material:
      "Structural material about hospital authority, sedation, digital storage devices, and harm against women in vulnerable care settings. It is used as Fiction Layer material to analyze how institutional trust can cover abuse.",
    materialZh:
      "该条目涉及医疗权威、镇静类药物、数字存储设备及针对脆弱情境下女性的伤害行为，用于分析制度信任如何成为伤害掩护。",
    axes: ["Camera and evidence-chain axis / 镜头与证据链轴", "Legal and procedural power axis / 法律与程序权力轴"],
    reverseTest: "Reverse evidence control / 反转证据控制",
    outputTitle: "The Observer of the Silent Sea",
    outputTitleZh: "静谧之海的观测者",
    preview:
      "Preview: evidence ownership becomes the engine of suspense. The structure is not expanded into graphic detail; it is converted into a conflict over who owns the camera, the record, and the definition of care.",
    fullOutput:
      "In a near future ruled by Deep Blue Medicine, pain is treated as procedural noise. A will-auditor holds protected anesthesia authority and claims to optimize citizens lost in neural systems. During each sacred cleanup, he uses Zero, a drug that breaks consciousness into fragments, while private visual sensors upload unconscious reactions to the Abyss Archive. The conflict begins when he claims naming rights over the footage. A patient once considered voiceless has planted an illegal bio-plugin inside consciousness itself, recording his tremor during the procedure. In the court of procedural power, whoever owns the camera owns the definition of care.",
  },
  {
    id: "border-mobility",
    title: "Archive 2: Mobility freedom and border identity collapse",
    titleZh: "档案 2：移动自由与边界身份的消亡",
    hook: "The traveler's desire to explore is converted by religious authority into a bloody livestream of purification.",
    hookZh: "旅居者的探索欲在宗教权威的话术下，被异化为一场关于净化的血色直播。",
    material:
      "Structural material about an attack against two foreign women in Morocco, where filming became a medium for terror, hatred, and ownership of interpretation.",
    materialZh:
      "该素材描述摩洛哥发生的针对两名外籍女性的袭击，影像拍摄成为恐怖、仇恨与解释权的媒介。",
    axes: ["Religion axis / 宗教轴", "Geography axis / 地域轴"],
    reverseTest: "Reverse legitimacy language / 反转合法性话术",
    outputTitle: "The Pilgrims' Livestream",
    outputTitleZh: "朝圣者的直播间",
    preview:
      "Preview: belonging is converted into a territorial algorithm. The generator tracks how religious wording, border control, and media control combine into a structure of exclusion.",
    fullOutput:
      "Two strangers searching for a spiritual wilderness enter an unmarked zone called the Pure Border. Its guardians are not police but self-declared shepherds of the soul. Through religious language, they define curiosity as invasive impurity. Instead of expelling the travelers, they launch a livestream called Final Testimony. Violence is translated as doctrine, screaming is renamed response, and the right to translate belongs to those holding the blade and the lens. The event becomes a territorial war over who is allowed to belong. By ritualizing and mediating brutality, the attackers build a sacred territory based on fear, making erasure a preset result inside the search algorithm.",
  },
  {
    id: "reproduction-rhetoric",
    title: "Archive 3: Objectified reproduction and species-continuation rhetoric",
    titleZh: "档案 3：被物化的生育职能与物种延续话术",
    hook: "When reproduction is declared a supreme species mission, the individual womb becomes a colony occupied by chains and needles.",
    hookZh: "当繁育被定义为至高无上的族群使命，个体的子宫便成了被铁链与针管永久占领的殖民地。",
    material:
      "Structural material about chained elephant breeding, infant animals used as emotional hostages, and the death of an elderly female turtle under repeated artificial insemination pressure. It studies how authority uses survival rhetoric to occupy bodily contact rights.",
    materialZh:
      "该素材记录铁链禁锢、幼体作为情感人质以及高龄雌性动物在多次人工授精压力下死亡的事件，用于分析权威如何借生命延续话术占领身体接触权。",
    axes: ["Master/pet axis / 主人宠物轴", "Biological-chain metaphor axis / 生物链隐喻轴"],
    reverseTest: "Reverse care labor / 反转照护劳动",
    outputTitle: "The Last Light in the Petri Dish",
    outputTitleZh: "培养皿中的末日余晖",
    preview:
      "Preview: care language is inverted. The generator keeps the focus on resource extraction, emotional hostage logic, and the false shell of continuation rhetoric.",
    fullOutput:
      "Inside the Life Seed Vault, the last Mother is worshiped as sacred while living as a prisoner. Administrators insist she carries the holy duty of preserving civilization. To prevent depression or refusal, they build an emotional-anchor system: her only offspring is placed behind a fence, receiving food only when the Mother accepts cold automated probes carrying male genetic sequences. Reproduction is no longer life unfolding, but calculated extraction. Science, care, and survival legalize invasion. After the ninth optimization implant causes organ collapse, the administrators panic. They realize they were never saving the species; they were feeding on pain while calling it life. The event is renamed not as scientific cost, but as a hunt against bodily sovereignty wearing the costume of continuation.",
  },
]

const mediums = [
  "Fiction story / 虚构故事",
  "Game questline / 游戏任务线",
  "Video script / 视频脚本",
  "Exhibition wall text / 展览墙文",
  "Platform report / 平台报告",
]

export default function GeneratorPage() {
  const [selectedId, setSelectedId] = useState(samples[0].id)
  const [rawInput, setRawInput] = useState(`${samples[0].material}\n\n${samples[0].materialZh}`)
  const [medium, setMedium] = useState(mediums[0])
  const [uploadedName, setUploadedName] = useState("")
  const [demoUnlocked, setDemoUnlocked] = useState(false)
  const [generated, setGenerated] = useState(samples[0].preview)
  const { connected, signerReady, shortAddress, signAndSyncIdentity } = useSolanaWallet()

  const sample = useMemo(() => samples.find((item) => item.id === selectedId) ?? samples[0], [selectedId])
  const unlocked = signerReady || demoUnlocked

  function loadSample(next: Sample) {
    setSelectedId(next.id)
    setRawInput(`${next.material}\n\n${next.materialZh}`)
    setGenerated(next.preview)
  }

  function generate() {
    if (!unlocked) {
      setGenerated(
        "Locked preview: sign identity sync with Phantom, or enable demo unlock, to generate full creator-grade output.\n\n锁定预览：请用 Phantom 完成身份签名同步，或启用演示解锁，才能生成完整创作者级输出。",
      )
      return
    }

    setGenerated(
      `${sample.fullOutput}\n\nFormat target / 输出媒介: ${medium}\n\nInput trace / 输入追踪:\n${rawInput.slice(0, 700)}`,
    )
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-violet-300">Generator / 生成器</p>
            <h1 className="mt-4 text-5xl font-black leading-tight text-white md:text-7xl">Hard semantic transformation.</h1>
            <p className="mt-5 max-w-3xl text-xl font-semibold leading-9 text-zinc-300">
              Load a demo sample, paste new material, or upload a text file. Free users see structure; a signer or demo unlock enables full creator output.
              <br />
              载入演示样本、粘贴新素材，或上传文本文件。免费用户查看结构；签名钱包或演示解锁后输出完整创作者版本。
            </p>
          </div>
          <button
            type="button"
            onClick={signAndSyncIdentity}
            className="border border-violet-300/40 bg-violet-500/15 px-5 py-4 text-base font-black text-violet-100"
          >
            {signerReady ? `Signer ready ${shortAddress}` : connected ? `Connected ${shortAddress}, click to sign / 已连接，点击签名` : "Connect signer / 连接签名钱包"}
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[.86fr_1.14fr]">
          <section className="grid gap-5">
            <Panel title="1. Demo samples / 演示样本">
              <div className="grid gap-3">
                {samples.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => loadSample(item)}
                    className={`border px-4 py-3 text-left text-sm font-black leading-6 ${selectedId === item.id ? "border-violet-400 bg-violet-500/20 text-white" : "border-zinc-800 bg-black text-zinc-300"}`}
                  >
                    {item.title} / {item.titleZh}
                  </button>
                ))}
              </div>
            </Panel>

            <Panel title="2. Input or upload / 输入或上传">
              <label className="grid gap-2 text-sm font-black uppercase tracking-[0.14em] text-zinc-400">
                Paste raw structural material / 粘贴结构素材
                <textarea
                  value={rawInput}
                  onChange={(event) => setRawInput(event.target.value)}
                  className="min-h-48 border border-white/10 bg-black p-3 text-base normal-case leading-7 tracking-normal text-white"
                />
              </label>
              <label className="mt-4 grid gap-2 text-sm font-black uppercase tracking-[0.14em] text-zinc-400">
                Upload text file / 上传文本文件
                <input
                  type="file"
                  accept=".txt,.md,.json"
                  onChange={async (event) => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    setUploadedName(file.name)
                    setRawInput(await file.text())
                  }}
                  className="border border-white/10 bg-black p-3 text-base normal-case tracking-normal text-white"
                />
              </label>
              {uploadedName ? <p className="mt-3 text-sm font-bold text-cyan-200">Loaded / 已载入: {uploadedName}</p> : null}
            </Panel>

            <Panel title="3. Output controls / 输出控制">
              <select value={medium} onChange={(event) => setMedium(event.target.value)} className="w-full border border-white/10 bg-black p-3 text-base font-black text-white">
                {mediums.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <label className="mt-4 flex items-center gap-3 border border-violet-300/20 bg-black p-4 text-base font-black text-white">
                <input type="checkbox" checked={demoUnlocked} onChange={(event) => setDemoUnlocked(event.target.checked)} />
                Demo unlock override / 演示解锁开关
              </label>
              <p className="mt-3 text-sm font-bold leading-6 text-zinc-400">
                Unlock status / 解锁状态: {unlocked ? "Full generation enabled / 完整生成已启用" : "Preview only / 仅预览"}.
                {signerReady ? " Wallet signature is ready. / 钱包签名已就绪。" : " Use Wallet page to sign identity sync, or enable demo unlock. / 到 Wallet 页面签名身份同步，或启用演示解锁。"}
              </p>
              <button type="button" onClick={generate} className="mt-4 w-full bg-white px-5 py-4 text-base font-black text-black">
                Generate / 生成
              </button>
            </Panel>
          </section>

          <section className="grid gap-5">
            <Panel title="Selected structure / 已选结构">
              <h2 className="text-3xl font-black text-white">{sample.title}</h2>
              <p className="mt-1 text-2xl font-black text-violet-100">{sample.titleZh}</p>
              <p className="mt-4 text-lg font-black leading-8 text-violet-100">{sample.hook}</p>
              <p className="mt-2 text-base font-semibold leading-7 text-zinc-300">{sample.hookZh}</p>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <Info label="Semantic axes / 语义轴" value={sample.axes.join(" + ")} />
                <Info label="Reverse test / 反转测试" value={sample.reverseTest} />
              </div>
            </Panel>

            <Panel title="Generated result / 生成结果">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-violet-300">
                {sample.outputTitle} / {sample.outputTitleZh}
              </p>
              <pre className="mt-4 whitespace-pre-wrap border border-zinc-800 bg-black p-5 text-base font-semibold leading-8 text-zinc-200">{generated}</pre>
            </Panel>
          </section>
        </div>
      </section>
    </PageShell>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-violet-300/20 bg-zinc-950 p-5">
      <h2 className="mb-4 text-2xl font-black text-white">{title}</h2>
      {children}
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-zinc-800 bg-black p-4">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-violet-300">{label}</p>
      <p className="mt-2 text-sm font-bold leading-6 text-zinc-200">{value}</p>
    </div>
  )
}
