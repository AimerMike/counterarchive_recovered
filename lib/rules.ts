export type ArchiveRule = {
  id: string
  title: string
  summary: string
}

export const FictionLayerRule: ArchiveRule = {
  id: 'fiction_layer',
  title: 'Fiction Layer',
  summary:
    'Public-facing and generated materials are framed as fictionalized structural content for creative analysis — not verified fact.',
}

export const RawSourceNeverModifiedRule: ArchiveRule = {
  id: 'raw_immutable',
  title: 'Raw Source Never Modified',
  summary:
    'Submitted raw layers are never overwritten in archive semantics; derived fields are stored separately.',
}

export const PrivacyRedactionRule: ArchiveRule = {
  id: 'privacy_redaction',
  title: 'Privacy & Redaction',
  summary:
    'PII, faces, and graphic content flags trigger review/redaction workflows in production; MVP captures flags only.',
}

export const NoFactVerificationRule: ArchiveRule = {
  id: 'no_fact_verify',
  title: 'No Fact Verification',
  summary:
    'CounterArchive does not certify truth, legal liability, or journalistic verification of submissions.',
}

export const NoOperationalHarmOutputRule: ArchiveRule = {
  id: 'no_operational_harm',
  title: 'No Operational Harm Output',
  summary:
    'Generators and exports must not emit operational instructions for harm, harassment, or identification attacks.',
}

export const RoleAccessRule: ArchiveRule = {
  id: 'role_access',
  title: 'Role Access',
  summary:
    'Raw viewing, proof registration, and moderation are gated by role; MVP uses a local role switcher without login.',
}

export const AxisSwapRule: ArchiveRule = {
  id: 'axis_swap',
  title: 'Axis Swap',
  summary:
    'Relation axes support deterministic narrative inversion for fiction — not demographic profiling of real individuals.',
}

export const RiskScoringRule: ArchiveRule = {
  id: 'risk_scoring',
  title: 'Risk Scoring',
  summary:
    'Scores are heuristic structural signals for creative safety routing — not predictive policing.',
}

export const DuplicateDetectionRule: ArchiveRule = {
  id: 'duplicate_detection',
  title: 'Duplicate Detection',
  summary:
    'Future pipeline may hash-near-duplicate cluster submissions; MVP does not enforce deduplication.',
}

export const ChainProofRule: ArchiveRule = {
  id: 'chain_proof',
  title: 'Chain Proof',
  summary:
    'Local mock logs show intent; Solana DevNet proofs require a wallet signature and tx hash — never implied without them.',
}

export const ARCHIVE_RULES: ArchiveRule[] = [
  FictionLayerRule,
  RawSourceNeverModifiedRule,
  PrivacyRedactionRule,
  NoFactVerificationRule,
  NoOperationalHarmOutputRule,
  RoleAccessRule,
  AxisSwapRule,
  RiskScoringRule,
  DuplicateDetectionRule,
  ChainProofRule,
]
