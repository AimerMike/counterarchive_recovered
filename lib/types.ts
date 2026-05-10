export type FictionStatus =
  | "fictionalized_by_default"
  | "reality_inspired_fiction"
  | "rumor_transformed_fiction"
  | "structural_fiction"
  | "anonymous_source_fiction"
  | "composite_fiction"
  | "speculative_fiction"
  | "mythicized_institutional_horror"

export type RiskLevel = "low" | "medium" | "high" | "extreme"

export type RiskScores = {
  severity: number
  repeatability: number
  detectabilityDifficulty: number
  angerPotential: number
  erasureRisk: number
  privacyRisk: number
  misuseRisk: number
  creativeValue: number
}

export type SuppressionAnalysis = {
  lowDetectabilityHarm: boolean
  cumulativeWeakening: string[]
  angerTriggerPotential: number
  erasureRisk: number
  proxyFormationRisk: number
  counterforceDeprivation: string
  dominantPowerMonopoly: string
  evidenceSuppressionMechanism: string[]
  femaleAngerContainment: string[]
  memoryErasurePattern: string[]
}

export type ArchiveEntry = {
  id: string
  title: string
  dateLabel: string
  creator: string
  fictionStatus: FictionStatus
  sourceMode: string
  riskLevel: RiskLevel
  rawSourceText: string
  fictionalizedPublicCopy: string
  visibleClaim: string
  hiddenMechanism: string
  powerStructure: {
    whoBenefits: string
    whoPays: string
    whoControlsNarrative: string
    whoIsSilenced: string
  }
  hostResources: string[]
  extractionMechanisms: string[]
  camouflageRhetoric: string[]
  autoTags: string[]
  parasiteHostStructure: {
    hostResources: string[]
    parasiteMechanism: string[]
    camouflageLanguage: string[]
  }
  suppressionAnalysis: SuppressionAnalysis
  structureDetector: {
    isWomanHarmingStructure: boolean
    reason: string
    identitySwapTest: string
    reversalTest: string
  }
  riskScores: RiskScores
  counterPoints: string[]
  femaleCounteractionArc: string
  creativeDirections: string[]
  safeCreativeNotes: string
}

/** Where this log row is backed (honest MVP labeling). */
export type ChainLogStorageLayer = "local_mock" | "solana_devnet"

export type ChainLog = {
  logId: string
  storyId: string
  action: string
  contentHash: string
  previousHash: string
  timestamp: string
  actorRole: string
  metadata: Record<string, unknown>
  storageLayer: ChainLogStorageLayer
  /** Present only when a real Solana tx exists — do not fake for demo. */
  txSignature?: string
}

/** Mock `/api/analyze` narrative payload (tag-combination generator). */
export type GeneratedNarrative = {
  title: string
  logline: string
  premise: string
  medium_format: string
  character_archetype: string
  character_map: {
    protagonist: string
    antagonist: string
    supporting: string[]
  }
  core_conflict: string
  power_dynamic: string
  host_resources: string[]
  parasite_mechanism: string
  camouflage_rhetoric: string
  institutional_rule_or_lie: string
  rupture_point: string
  female_counteraction_arc: string
  possible_endings: string[]
  counter_narrative_hook: string
  visual_motifs: string[]
  suggested_formats: string[]
  safe_creative_notes: string
}
