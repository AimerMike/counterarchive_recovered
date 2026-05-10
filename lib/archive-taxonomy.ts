export type Locale = "en" | "zh"

export type BilingualText = {
  en: string
  zh: string
}

export type ArchiveCategoryId =
  | "credit_theft"
  | "manufactured_lies"
  | "misogyny_crimes"
  | "other"

export const categoryLabels: Record<ArchiveCategoryId, BilingualText> = {
  credit_theft: { en: "Credit Theft", zh: "男盗女创" },
  manufactured_lies: { en: "Manufactured Lies", zh: "人为规训谎言" },
  misogyny_crimes: { en: "Misogyny Crimes", zh: "厌女恶性犯罪" },
  other: { en: "Other", zh: "其他" },
}

export const categoryDescriptions: Record<ArchiveCategoryId, BilingualText> = {
  credit_theft: {
    en: "Records where women's creative, technical, intellectual, or organizational labor is renamed, displaced, or absorbed into another authority.",
    zh: "记录女性的创作、技术、知识或组织劳动被改名、转移、吸收进他人权威的结构。",
  },
  manufactured_lies: {
    en: "Records where an artificial rule is packaged as nature, virtue, tradition, professionalism, love, or safety.",
    zh: "记录人为规训被包装成自然、美德、传统、职业要求、爱或安全的结构。",
  },
  misogyny_crimes: {
    en: "Records where misogynistic harm is hidden, softened, privatized, proceduralized, or made unsearchable.",
    zh: "记录厌女伤害被遮蔽、软化、私人化、程序化或不可搜索化的结构。",
  },
  other: {
    en: "A holding category for useful counter-memory material that needs semantic review before it enters a locked category.",
    zh: "用于暂存需要语义复核、尚未进入锁定分类的反记忆材料。",
  },
}
