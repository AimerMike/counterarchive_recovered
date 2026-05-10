# Technical Architecture

## Frontend

- Next.js App Router
- TypeScript
- Tailwind
- shadcn-style components
- Wallet adapter UI later

## Data Layer

MVP uses central mock data in `lib/mock-data.ts`.

Future database:

- Supabase or Neon Postgres
- stories
- story_versions
- story_analysis
- story_tags
- generation_runs
- access_grants
- chain_logs
- users_profile

## AI Agent Layer

MVP uses deterministic functions in `lib/agent-pipeline.ts`.

Agents:

1. Intake Agent
2. Privacy Agent
3. Structure Agent
4. Suppression Engine Agent
5. Risk Scoring Agent
6. Generator Agent
7. Chain Proof Agent

## Web3 Layer

- Solana DevNet
- Anchor program
- PDA accounts for archive entries and version proofs
- Only hashes/metadata go on-chain

## Storage Strategy

- Raw text: off-chain only
- Public copy: off-chain
- Generated output: off-chain / JSON export
- Hashes: on-chain
- Future: IPFS/Pinata for exported sanitized bundles

## Privacy Strategy

- Raw source visible only in private/raw layer
- Public display uses fictionalizedPublicCopy
- PII and explicit identifying details should be hidden from public layer
- Chain never stores private text
