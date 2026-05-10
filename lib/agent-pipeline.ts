import type { ArchiveEntry, GeneratedNarrative } from "./types"
import {
  getAxisById,
  getEntityById,
  getOutputMediaById,
  getReversalTestById,
  mergeAllAdvancedTags,
  RELATION_AXIS_KEYS,
  type AxisAdvancedFields,
  type SemanticAxisId,
} from "./generator-axes"

export type GeneratedCounterNarrative = {
  newTitle: string
  mediumFormat: string
  coreConflict: string
  characterMap: string[]
  hostResourcesExtracted: string[]
  parasiteMechanism: string
  camouflageRhetoric: string[]
  institutionalRuleOrLie: string
  rupturePoint: string
  femaleCounteractionArc: string
  possibleEndings: string[]
  visualMotifs: string[]
  safeCreativeNotes: string
}

export type GeneratorContext = {
  swapAB?: boolean
  relationAxis?: string
  advancedSummary?: string
}

export function generateCounterNarrative(
  entry: ArchiveEntry,
  selectedTags: string[],
  medium: string,
  ctx?: GeneratorContext
): GeneratedCounterNarrative {
  const tagLine = selectedTags.length ? selectedTags.join(", ") : "structure reversal"
  let coreConflict = `A woman creator turns ${tagLine} into a counter-narrative against the system that tried to rename, erase, or consume the source structure.`
  if (ctx?.relationAxis) {
    coreConflict += ` Relation axis (fiction routing): ${ctx.relationAxis}.`
  }
  if (ctx?.swapAB) {
    coreConflict += ` Inversion: primary A/B positions swapped for structural remix only.`
  }
  if (ctx?.advancedSummary) {
    coreConflict += ` ${ctx.advancedSummary}`
  }

  return {
    newTitle: `Counter-File: ${entry.title}`,
    mediumFormat: medium,
    coreConflict,
    characterMap: [
      "female archive keeper / evidence-chain hijacker",
      "institutional narrator who calls harm procedure",
      "proxy figure trained to defend the system",
      "deleted witness / erased source",
      "future creator who inherits the counter-archive"
    ],
    hostResourcesExtracted: entry.hostResources,
    parasiteMechanism: entry.parasiteHostStructure.parasiteMechanism.join("; "),
    camouflageRhetoric: entry.camouflageRhetoric,
    institutionalRuleOrLie: entry.visibleClaim,
    rupturePoint: "The protagonist discovers the deletion trail itself is the proof layer.",
    femaleCounteractionArc: entry.femaleCounteractionArc,
    possibleEndings: [
      "The raw source stays private, but every deletion trace becomes permanent.",
      "The protagonist turns the camera back onto the evidence chain.",
      "The proxy figure realizes she was trained to defend the extraction machine.",
      "A new counter-archive auto-generates whenever the system deletes a rage-triggering event."
    ],
    visualMotifs: [
      "black archive screen",
      "red recording dot",
      "broken filename",
      "hash as scar",
      "mirror that reflects the viewer instead of the victim"
    ],
    safeCreativeNotes:
      "Fictional structure only. No real-world harm steps, no operational abuse instructions, no private identities on-chain."
  }
}

export type SemanticGeneratorInput = {
  entry: ArchiveEntry
  uiLocale: "en" | "zh"
  mediumId: string
  mode: "simple" | "advanced"
  simple?: {
    axisId: SemanticAxisId
    entityAId: string
    entityBId: string
    reversalTestIds: string[]
    swapAB: boolean
  }
  advanced?: {
    axisStates: Record<SemanticAxisId, AxisAdvancedFields>
    globalReversalTestIds: string[]
  }
}

function bi(en: string, zh: string): string {
  return `EN: ${en} | ZH: ${zh}`
}

/** Deterministic bilingual mock — no external AI. Returns `GeneratedNarrative` from `lib/types.ts`. */
export function generateSemanticNarrative(input: SemanticGeneratorInput): GeneratedNarrative {
  const { entry, uiLocale, mediumId, mode } = input
  const medium = getOutputMediaById(mediumId)
  const mediumLabel = medium ? (uiLocale === "zh" ? medium.zh : medium.en) : mediumId
  const mediumBilingual = medium ? bi(medium.en, medium.zh) : mediumId

  let axisAnalysisEn = ""
  let axisAnalysisZh = ""
  let reasoningMatrixEn: string[] = []
  let reasoningMatrixZh: string[] = []
  const reversalLines: string[] = []

  if (mode === "simple" && input.simple) {
    const ax = getAxisById(input.simple.axisId)
    const ea = getEntityById(input.simple.axisId, input.simple.entityAId)
    const eb = getEntityById(input.simple.axisId, input.simple.entityBId)
    axisAnalysisEn = `${ax?.en ?? ""}: compare ${ea?.en ?? input.simple.entityAId} vs ${eb?.en ?? input.simple.entityBId}. ${ax?.descriptionEn ?? ""}`
    axisAnalysisZh = `${ax?.zh ?? ""}：对照 ${ea?.zh ?? input.simple.entityAId} 与 ${eb?.zh ?? input.simple.entityBId}。${ax?.descriptionZh ?? ""}`
    if (input.simple.swapAB) {
      axisAnalysisEn += " Swap A/B for fiction routing only."
      axisAnalysisZh += " 虚构路由下互换 A/B。"
    }
    for (const tid of input.simple.reversalTestIds) {
      const t = getReversalTestById(tid)
      if (t) reversalLines.push(bi(t.questionEn, t.questionZh))
    }
  } else if (mode === "advanced" && input.advanced) {
    const tokens = mergeAllAdvancedTags(input.advanced.axisStates)
    axisAnalysisEn = `Token bundle: ${tokens.join(", ") || "(none)"}.`
    axisAnalysisZh = `标记束：${tokens.join("，") || "（空）"}。`
    for (const aid of RELATION_AXIS_KEYS) {
      const st = input.advanced.axisStates[aid]
      if (
        !st.entityA &&
        !st.entityB &&
        !st.swapAB &&
        !st.reverseSocialJudgment &&
        !st.reverseBodyAccess &&
        !st.reverseEvidenceControl &&
        !st.reverseWhoIsBelieved &&
        !st.reverseArchiveOwnership &&
        st.selectedTags.length === 0
      ) {
        continue
      }
      const ax = getAxisById(aid)
      const ea = st.entityA ? getEntityById(aid, st.entityA) : undefined
      const eb = st.entityB ? getEntityById(aid, st.entityB) : undefined
      reasoningMatrixEn.push(
        `${ax?.en ?? aid}: A=${(ea?.en ?? st.entityA) || "-"} B=${(eb?.en ?? st.entityB) || "-"} swap=${st.swapAB} tests=${st.selectedTags.join("+")}`
      )
      reasoningMatrixZh.push(
        `${ax?.zh ?? aid}：A=${(ea?.zh ?? st.entityA) || "-"} B=${(eb?.zh ?? st.entityB) || "-"} 互换=${st.swapAB} 测试=${st.selectedTags.join("+")}`
      )
    }
    for (const tid of input.advanced.globalReversalTestIds) {
      const t = getReversalTestById(tid)
      if (t) reversalLines.push(bi(t.questionEn, t.questionZh))
    }
  }

  const premiseBlock = [
    bi("Fiction-layer axis analysis (not fact verification)", "虚构层轴分析（非事实认证）"),
    bi(axisAnalysisEn || "(no axis)", axisAnalysisZh || "（无轴）"),
    reasoningMatrixEn.length ? bi(`Matrix EN: ${reasoningMatrixEn.join(" | ")}`, `矩阵 ZH：${reasoningMatrixZh.join(" | ")}`) : "",
    reversalLines.length ? bi("Reversal prompts", "反转提示") + "\n" + reversalLines.join("\n") : "",
  ]
    .filter(Boolean)
    .join("\n\n")

  const core = bi(
    `Structural remix on "${entry.title}" using semantic axes; rawSourceText stays untouched in archive semantics.`,
    `对条目《${entry.title}》进行结构性重组；档案语义下 rawSourceText 不被改写。`
  )

  return {
    title: bi(`Counter-File: ${entry.title}`, `反档案：${entry.title}`),
    logline: bi(
      "A woman creator routes institutional harm patterns into counter-narrative material.",
      "女性创作者将制度性伤害模式路由为反叙事素材。"
    ),
    premise: premiseBlock,
    medium_format: mediumBilingual,
    character_archetype: bi("Pattern-recognizing woman creator / archive keeper", "识别模式的女性创作者 / 档案保管人"),
    character_map: {
      protagonist: bi("Woman creator who re-owns narrative tools", "重新掌握叙事工具的女性创作者"),
      antagonist: bi("Extraction structure (institutional / platform)", "提取性结构（制度或平台）"),
      supporting: [
        bi("Erased witness", "被抹除的见证"),
        bi("Future inheritor of counter-archive", "反档案的继承者"),
      ],
    },
    core_conflict: core,
    power_dynamic: bi(
      `Visible claim: "${entry.visibleClaim}" — mapped as fictionalized structural material only.`,
      `可见主张：“${entry.visibleClaim}” — 仅作虚构化结构素材。`
    ),
    host_resources: entry.hostResources.map((h) => bi(h, h)),
    parasite_mechanism: bi(
      entry.parasiteHostStructure.parasiteMechanism.join("; "),
      entry.parasiteHostStructure.parasiteMechanism.join("；")
    ),
    camouflage_rhetoric: bi(entry.camouflageRhetoric.join("; "), entry.camouflageRhetoric.join("；")),
    institutional_rule_or_lie: bi(entry.visibleClaim, entry.visibleClaim),
    rupture_point: bi(
      "The deletion trail becomes legible as fiction-layer proof scaffolding.",
      "删除痕迹在虚构层中可读为证明脚手架。"
    ),
    female_counteraction_arc: bi(entry.femaleCounteractionArc, entry.femaleCounteractionArc),
    possible_endings: [
      bi("She publishes a parallel timeline as fiction.", "她以虚构形式发布平行时间线。"),
      bi("The archive mirrors the viewer instead of the victim.", "档案镜面朝向观看者而非受害者。"),
      bi("Community re-links suppressed tags without doxxing.", "社群重新连接被压标签但不做人肉搜索。"),
      bi("Counter-narrative auto-versioning on each erasure.", "每次抹除触发反叙事自动版本化。"),
    ],
    counter_narrative_hook: bi(
      "Structure is searchable; shame is rerouted in fiction only.",
      "结构可检索；羞耻仅在虚构层改道。"
    ),
    visual_motifs: [
      bi("broken filename", "断裂文件名"),
      bi("hash as scar", "哈希如疤痕"),
      bi("red record light", "红色录制灯"),
    ],
    suggested_formats: [mediumLabel, medium?.en ?? "", medium?.zh ?? ""].filter(Boolean),
    safe_creative_notes: bi(
      "Fiction layer only. No operational harm. No on-chain raw text. Not a verified-fact database.",
      "仅虚构层。无可操作伤害。无链上原文。非事实核验数据库。"
    ),
  }
}

