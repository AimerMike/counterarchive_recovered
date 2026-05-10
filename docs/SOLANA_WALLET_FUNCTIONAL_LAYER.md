# Solana Functional Wallet Layer

## Tool Choice

The easiest and least fragile path for this recovered MVP is:

- Frontend: Next.js App Router.
- Wallet: injected Solana browser wallet provider, such as Phantom or Solflare.
- Network: Solana DevNet.
- RPC: direct Solana JSON-RPC calls to `https://api.devnet.solana.com`.
- User identity: real wallet public key plus signed message.
- Contract sync draft: local proof hash and metadata payload ready for Anchor instruction wiring.

I first attempted to install the official `@solana/web3.js` and wallet-adapter packages, but the approval/install path was blocked by a service error. To avoid unsafe workarounds, the implementation uses the injected wallet provider and raw JSON-RPC, which is still real Solana interaction and avoids fake wallet state.

## What Is Functional Now

The app can:

- Detect an injected Solana wallet.
- Connect Phantom/Solflare and read the real user public key.
- Disconnect wallet.
- Query real Solana DevNet balance through JSON-RPC.
- Request 1 DevNet SOL airdrop.
- Ask the wallet to sign a CounterArchive identity-sync message.
- Hash wallet + signature into a local `identityHash`.
- Store the sync record in `localStorage`.
- Create a local case proof draft:
  - wallet address
  - category enum
  - metadata URI
  - payload hash
  - timestamp
- Check whether a configured Anchor program ID exists on Solana DevNet.
- Show success/failure popups for every action.

## What Is Not Pretended

The Anchor program currently still has placeholder IDs:

```text
declare_id!("11111111111111111111111111111111")
Anchor.toml: REPLACE_WITH_DEPLOYED_PROGRAM_ID
```

So the UI does **not** pretend to write to a deployed CounterArchive smart contract yet.

After deployment, set:

```powershell
$env:NEXT_PUBLIC_COUNTERARCHIVE_PROGRAM_ID="YOUR_DEPLOYED_SOLANA_PROGRAM_ID"
```

Then restart:

```powershell
npm run dev -- --port 3000
```

## Next Contract Step

After Anchor deploy, wire these instructions from the existing Rust program:

- `initialize_identity(identity_hash, role)`
- `register_case_proof(source_hash, category, metadata_uri, fiction_layer)`

The frontend already produces:

- user wallet address
- signed identity hash
- case source hash
- category enum string
- metadata URI

These are the fields needed for the smart contract sync step.
