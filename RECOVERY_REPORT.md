# CounterArchive Recovery Report

Recovery date: 2026-05-08

## What Was Recovered

This folder is a source-only recovery copy of `D:\solidity\counterarchive`, rebuilt from the visible local artifacts and timestamp sequence.

The restored MVP keeps:

- Black and purple future visual direction.
- Wallet-style sign-in button.
- Free public archive browsing.
- Free contribution path.
- Consent-based woman creator verification.
- Encrypted short event descriptions in the archive list.
- Click-through record detail pages.
- Crypto-gated hard semantic transformation.
- Locked CounterArchive categories:
  - Credit Theft / 男盗女创
  - Manufactured Lies / 人为规训谎言
  - Misogyny Crimes / 厌女恶性犯罪
  - Other / 其他
- Solana DevNet proof framing: hashes and metadata only, sensitive content off-chain.
- Agent-readable export page.

## Timeline Inference

The artifact timeline suggests:

- 2026-05-05 versions contain the better landing/home/taxonomy/story work.
- 2026-05-06 01:14-01:20 contains the fuller landing/generator demo direction.
- 2026-05-06 09:38 contains a richer generator rebuild.
- 2026-05-06 10:43 onward appears to introduce simplification, dirty overwrite, wallet-stage patches, and broken local opening behavior.
- `D:\solidity\counterarchive` was touched around 2026-05-06 11:13 and contains a dirty working tree.

## Dirty Data Found

The broken state included:

- Mojibake Chinese text inside TypeScript/TSX source.
- Unterminated string literals.
- Malformed JSX tags around bilingual copy.
- Large untracked patch fragments mixed into the repo.
- `node_modules` and `.next` generated folders making copy/compression unreliable.
- Backup TSX files inside compile paths, which can break builds even when they are not routed pages.

## Repair Strategy

The recovery copy does not overwrite the original repo.

Instead, it:

- Replaces corrupted public-facing pages with clean compile-oriented pages.
- Preserves historical broken backup TSX files as `.txt` under `docs/recovered-broken-backups`.
- Keeps source content small and compressible.
- Avoids copying `node_modules`, `.next`, or `.git`.
- Adds clean data schemas under `lib/`.
- Keeps the product logic in the app instead of a hidden chat-only plan.

## Why The Full Folder Would Not Compress

The complete folder likely failed to compress because it included generated dependency/cache folders:

- `node_modules`
- `.next`
- possibly `.git`

These contain deep paths, symlinks/junctions, many tiny files, and transient build artifacts. They should not be zipped for project handoff.

Use source-only archives instead.

Recommended archive exclusions:

```text
node_modules
.next
.git
.env
*.log
```

## Run Instructions

From this folder:

```powershell
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
http://localhost:3000/archive
http://localhost:3000/submit
http://localhost:3000/generator
```

If `npm install` is slow on Windows, let it continue for several minutes. Do not copy `node_modules` from another folder into this one unless you know the package manager layout is compatible.

## Current Verification Notes

I verified:

- Source-only recovery copy was created.
- Generated/cache folders were excluded from the copy.
- Corrupted backup TSX files were moved out of the compile path and renamed to `.txt`.
- Core app files were rewritten cleanly.
- Next build with a `node_modules` junction failed because Next 16/Turbopack rejects symlinks pointing outside the project root.
- Webpack mode got past the Turbopack restriction but also failed with invalid external pnpm path resolution from the junction.
- A proper local install is the correct next step for final run verification.

The recovered source is intended to be self-contained after `npm install`.

## Solana Wallet Update

The fake wallet button was replaced with a functional Solana DevNet layer:

- injected wallet connect/disconnect
- real user public key display
- DevNet balance lookup
- DevNet airdrop request
- signed identity sync message
- local proof hash draft
- program ID existence check through Solana JSON-RPC
- success/failure popups

See `docs/SOLANA_WALLET_FUNCTIONAL_LAYER.md`.

## Important Safety Rule

Do not use AI to infer whether someone is a woman from voice. Voice notes and calls should be voluntary, consent-based reviewer routes. Store verification status and proof hashes by default, not raw identity material.
