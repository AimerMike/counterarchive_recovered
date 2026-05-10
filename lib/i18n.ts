export type Locale = "en" | "zh"

export const UI_STRINGS = {
  en: {
    navHome: "Home",
    navArchive: "Archive",
    navSubmit: "Submit",
    navGenerator: "Transformer",
    navChain: "Chain",
    navExport: "Export",
  },
  zh: {
    navHome: "首页",
    navArchive: "档案",
    navSubmit: "提交",
    navGenerator: "转换器",
    navChain: "链上证明",
    navExport: "导出",
  },
} satisfies Record<Locale, Record<string, string>>
