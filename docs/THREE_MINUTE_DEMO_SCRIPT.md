# Three-Minute Demo Recording Script

## Goal

Record a fluent 3-minute video showing CounterArchive as a real Solana-aware archive and semantic generator.

## Setup Before Recording

1. Start local app:

```powershell
cd "C:\Users\Aimer\Documents\Codex\2026-05-08\files-mentioned-by-the-user-counterarchive\counterarchive_recovered"
npm run dev -- --port 3000
```

2. Open:

```text
http://localhost:3000
```

3. Switch Phantom to Solana DevNet.
4. Keep Phantom unlocked.
5. Prepare browser tabs:
   - `/`
   - `/archive`
   - `/chain`
   - `/generator`
   - `/submit`
   - `/export`

## 0:00 - 0:20 Opening

Show Home page.

Say:

> CounterArchive is an encrypted counter-memory network for women creators and counter-narrative builders. Basic browsing and contribution are free. Crypto is used for wallet identity, proof registration, and future paid semantic transformation.

Point out:

- black/purple future interface
- locked categories
- free archive / paid creator tool model

## 0:20 - 0:45 Archive

Go to `/archive`.

Say:

> The archive list shows short encrypted descriptions first. The public layer is safe: it gives category, tags, metadata, and proof hash without exposing sensitive raw material.

Open one record.

Say:

> Detail pages separate sealed summary, safe public detail, category, hash, metadata URI, and chain status.

## 0:45 - 1:35 Solana Wallet

Go to `/chain`.

Say:

> This is the functional Solana DevNet layer. It connects a real Phantom or Solflare wallet, reads the public address, checks DevNet balance through JSON-RPC, and gives every action a success or failure popup.

Click:

1. `Connect Solana`
2. approve Phantom
3. `Refresh balance`

If Phantom connection fails, paste public address in manual fallback.

Say:

> The manual public address fallback lets judges verify DevNet balance even if browser injection fails.

Click:

1. `Sign identity sync`
2. approve message

Say:

> Signing creates a local identity hash. This does not spend SOL. It proves wallet control and prepares the identity profile for the Anchor smart contract.

Create proof draft.

Say:

> The proof draft hashes wallet, category, metadata URI, and payload. This source hash is the value that should be registered on-chain after deployment.

Click `Check contract`.

Say:

> The app does not fake a contract write. Until the Anchor program is deployed and configured, it honestly reports that the program ID is missing.

## 1:35 - 2:30 Generator

Go to `/generator`.

Say:

> This page duplicates the older Generator prototype. It is not a generic paraphraser. It requires source material, medium, semantic axes, and reverse tests before generating.

Select:

- archive item
- `游戏任务线 / Game questline`
- advanced mode
- several axes
- several reverse tests

Click `Generate`.

Say:

> The output preserves structure instead of exposing unsafe detail. It creates a draft, logic map, and validation checklist for women creators.

Point out:

- semantic axes
- reverse tests
- generated draft
- safety checklist

## 2:30 - 2:50 Submit / Verify

Go to `/submit`.

Say:

> Verification is consent-based. The app should never infer whether someone is a woman from voice. Voice note, live call, or community vouch are voluntary review routes, and the system stores status and proof hashes by default.

## 2:50 - 3:00 Export / Close

Go to `/export`.

Say:

> The export page gives an agent-readable project summary for judges and future AI review. CounterArchive combines archive structure, Solana proof, and semantic transformation into one workflow.

End.
