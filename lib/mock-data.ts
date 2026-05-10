import { categoryLabels, type ArchiveCategoryId, type BilingualText } from "./archive-taxonomy"

export type ArchiveStory = {
  id: string
  title: BilingualText
  categoryId: ArchiveCategoryId
  categoryLabel: BilingualText
  sealedDescription: BilingualText
  detail: BilingualText
  tags: string[]
  sourceHash: string
  metadataURI: string
  chainStatus: "local-demo" | "solana-devnet-ready" | "hash-anchored"
}

export const mockStories: ArchiveStory[] = [
  {
    id: "credit-theft-001",
    title: {
      en: "Authorship rerouted through a public mentor account",
      zh: "创作署名被导师账号重新路由",
    },
    categoryId: "credit_theft",
    categoryLabel: categoryLabels.credit_theft,
    sealedDescription: {
      en: "enc:7f31... A woman's original research frame is republished through a higher-status gatekeeper; attribution is displaced, then normalized.",
      zh: "enc:7f31... 女性原创研究框架经由更高地位的把关者重新发布，署名被转移并被正常化。",
    },
    detail: {
      en: "This record tracks a pattern where creative or research labor is extracted from a woman creator, reintroduced through an institutionally trusted voice, and then cited as if the later public account were the source.",
      zh: "该记录关注女性创作或研究劳动被抽取、经由制度信任的声音重新引入，并被引用成后出现账号才是来源的结构。",
    },
    tags: ["authorship", "timestamp", "platform visibility"],
    sourceHash: "0x91c8f9d4a1b2c70019ea",
    metadataURI: "ipfs://counterarchive/credit-theft-001",
    chainStatus: "hash-anchored",
  },
  {
    id: "manufactured-lies-001",
    title: {
      en: "Rumor chain converted into procedural truth",
      zh: "谣言链被转换成程序事实",
    },
    categoryId: "manufactured_lies",
    categoryLabel: categoryLabels.manufactured_lies,
    sealedDescription: {
      en: "enc:2b10... A false narrative repeats across private chats, public captions, and review language until it becomes an administrative fact.",
      zh: "enc:2b10... 一个虚假叙事在私聊、公开文案和审查语言中反复出现，直到变成行政事实。",
    },
    detail: {
      en: "This event is structured around how repetition, institutional wording, and selective screenshots can harden an unsupported claim into an apparently neutral record.",
      zh: "该事件用于展示重复、制度措辞和选择性截图如何把无支撑的说法硬化成看似中立的记录。",
    },
    tags: ["rumor chain", "procedure", "credibility"],
    sourceHash: "0x72af66d9014d8bce03ff",
    metadataURI: "ipfs://counterarchive/manufactured-lies-001",
    chainStatus: "solana-devnet-ready",
  },
  {
    id: "misogyny-crimes-001",
    title: {
      en: "Evidence access controlled by the same authority under review",
      zh: "证据入口被待审查的权威控制",
    },
    categoryId: "misogyny_crimes",
    categoryLabel: categoryLabels.misogyny_crimes,
    sealedDescription: {
      en: "enc:cc94... A protection system becomes the gatekeeper of memory, evidence, and permitted language around a woman's reported harm.",
      zh: "enc:cc94... 一个保护系统成为女性伤害叙述中记忆、证据和可说语言的把关者。",
    },
    detail: {
      en: "The record avoids graphic detail and focuses on power structure: who controls bodily access, who controls evidence, who is believed, and what language is allowed in the official timeline.",
      zh: "该记录避免暴露图像化细节，聚焦权力结构：谁控制身体入口、谁控制证据、谁被相信、官方时间线允许什么语言。",
    },
    tags: ["evidence chain", "authority", "memory"],
    sourceHash: "0xa4c87219de9004bb88ae",
    metadataURI: "ipfs://counterarchive/misogyny-crimes-001",
    chainStatus: "hash-anchored",
  },
  {
    id: "other-001",
    title: {
      en: "Unmatched contribution awaiting semantic review",
      zh: "待语义复核的未匹配贡献",
    },
    categoryId: "other",
    categoryLabel: categoryLabels.other,
    sealedDescription: {
      en: "enc:0ef2... A submission carries useful counter-memory material but does not yet fit the locked category logic.",
      zh: "enc:0ef2... 一条提交包含有价值的反记忆材料，但尚未适配锁定分类逻辑。",
    },
    detail: {
      en: "Other is not a trash bin. It is a holding state for records that require reviewer interpretation, new tag design, or future category governance.",
      zh: "其他不是废弃箱，而是给需要复核者解释、新标签设计或未来分类治理的记录保留的状态。",
    },
    tags: ["review needed", "taxonomy", "contribution"],
    sourceHash: "0xb602a3dd4400ef119c0a",
    metadataURI: "ipfs://counterarchive/other-001",
    chainStatus: "local-demo",
  },
]

export function getStory(id: string) {
  return mockStories.find((story) => story.id === id) ?? mockStories[0]
}
