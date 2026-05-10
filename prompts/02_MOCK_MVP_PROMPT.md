Now edit the code.

Do not rebuild from scratch.
Do not use external AI APIs.
Do not require Supabase, IPFS, or real database yet.
Do not require wallet to view the app.

Implement a working mock MVP first.

Tasks:

1. Create or fix:
- lib/types.ts
- lib/mock-data.ts
- lib/hash.ts
- lib/risk-scoring.ts
- lib/agent-pipeline.ts

2. ArchiveEntry type must include:
- id
- title
- dateLabel
- creator
- fictionStatus
- sourceMode
- riskLevel
- rawSourceText
- fictionalizedPublicCopy
- visibleClaim
- hiddenMechanism
- powerStructure
- hostResources
- extractionMechanisms
- camouflageRhetoric
- autoTags
- parasiteHostStructure
- suppressionAnalysis
- structureDetector
- riskScores
- counterPoints
- femaleCounteractionArc
- creativeDirections
- safeCreativeNotes

3. Add story-004 as FICTIONALIZED STRUCTURAL MATERIAL.
Preserve rawSourceText separately from fictionalizedPublicCopy.

4. Add suppression analysis fields:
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

5. Make these pages functional with mock data:
- /archive
- /story/[id]
- /generator
- /logs
- /export

6. Generator:
Allow selecting one story, multiple tags, and one medium.
Generate deterministic mock counter-narrative output.
No external AI API.

7. Export:
Download selected story + generated output + chain logs as JSON.

8. Logs:
Show mock chain logs with:
- logId
- storyId
- action
- contentHash
- previousHash
- timestamp
- actorRole
- metadata

9. Add Anchor scaffold:
anchor/programs/counter_archive/src/lib.rs
with initialize_config, register_entry, register_version.
Do not wire frontend yet unless simple.

10. Run pnpm build.
Fix build errors only.

After editing, output:
- files changed
- what now works
- what remains mock
- next Solana integration step
