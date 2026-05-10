# AI Agent Pipeline Design

## MVP Mode

No external AI API required. Use deterministic mock functions for hackathon stability.

## Agents

### Intake Agent

Preserves rawSourceText unchanged and computes rawSourceHash.

### Privacy Agent

Detects privacy risk and creates fictionalizedPublicCopy.

### Structure Agent

Extracts:

- visibleClaim
- hiddenMechanism
- whoBenefits
- whoPays
- whoControlsNarrative
- whoIsSilenced

### Suppression Engine Agent

Detects:

- lowDetectabilityHarm
- cumulativeWeakening
- angerTriggerPotential
- erasureRisk
- proxyFormationRisk
- counterforceDeprivation
- dominantPowerMonopoly
- evidenceSuppressionMechanism
- femaleAngerContainment
- memoryErasurePattern

### Risk Scoring Agent

Scores:

- Severity
- Repeatability
- DetectabilityDifficulty
- AngerPotential
- ErasureRisk
- PrivacyRisk
- MisuseRisk
- CreativeValue

### Generator Agent

Creates tag-based counter-narrative outputs for selected media.

### Chain Proof Agent

Computes hashes and prepares Solana proof registration.
