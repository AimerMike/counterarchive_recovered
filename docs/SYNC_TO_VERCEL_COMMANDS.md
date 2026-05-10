# Sync to GitHub and Vercel

```powershell
cd D:\solidity\counterarchive
npx --yes pnpm@9 add viem
npx --yes pnpm@9 build
git status
git add app components lib contracts anchor docs package.json pnpm-lock.yaml
git commit -m "Embed AVAX Fuji proof console and document Solana Anchor deploy"
git push origin main
```

If push fails, use GitHub Desktop: Changes -> Commit to main -> Push origin.

Add public env vars in Vercel:

```env
NEXT_PUBLIC_COUNTER_ARCHIVE_FUJI_CONTRACT=0xYOUR_DEPLOYED_FUJI_CONTRACT
NEXT_PUBLIC_SOLANA_CLUSTER=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_COUNTER_ARCHIVE_PROGRAM_ID=YOUR_SOLANA_PROGRAM_ID
```

Never add private keys, seed phrases, Vercel tokens, GitHub tokens, or deploy keypairs.
