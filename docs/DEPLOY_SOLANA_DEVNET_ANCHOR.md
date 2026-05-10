# Deploy CounterArchive Anchor program to Solana DevNet

Solana programs are not deployed through Remix. Use Anchor CLI or Solana Playground.

## Local Anchor CLI path

1. Install Solana CLI and Anchor.
2. Configure DevNet:

```bash
solana config set --url https://api.devnet.solana.com
solana airdrop 2
```

3. From the `anchor/` directory:

```bash
anchor build
anchor deploy --provider.cluster devnet
```

4. Copy the deployed program id.
5. Replace `REPLACE_WITH_DEPLOYED_PROGRAM_ID` in `anchor/Anchor.toml`.
6. Replace `declare_id!("11111111111111111111111111111111")` in `anchor/programs/counter_archive/src/lib.rs`.
7. Rebuild and redeploy.

## Frontend env after deploy

Only public values belong in Vercel:

```txt
NEXT_PUBLIC_SOLANA_CLUSTER=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_COUNTER_ARCHIVE_PROGRAM_ID=<your_program_id>
```

Never put wallet private keys, seed phrases, deploy keypairs, GitHub tokens, or Vercel tokens in Vercel frontend env.
