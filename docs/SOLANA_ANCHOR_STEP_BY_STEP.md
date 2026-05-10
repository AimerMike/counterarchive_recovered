# CounterArchive — Solana DevNet Anchor step-by-step

Remix cannot deploy Solana programs. Remix is for EVM contracts such as AVAX Fuji. Solana DevNet uses Anchor CLI in WSL/Linux/macOS, or Solana Playground in the browser.

## Local Anchor CLI path

### 1. Install WSL if needed

PowerShell as Administrator:

```powershell
wsl --install -d Ubuntu
```

Restart if needed, then open Ubuntu.

### 2. Install Solana + Anchor in Ubuntu

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://solana-install.solana.workers.dev | bash
```

Close and reopen Ubuntu, then verify:

```bash
rustc --version
solana --version
anchor --version
node --version
yarn --version
```

### 3. Go to the Anchor project

```bash
cd /mnt/d/solidity/counterarchive/anchor
```

### 4. Use DevNet

```bash
solana config set --url https://api.devnet.solana.com
solana config get
```

### 5. Create keypair if needed

```bash
solana-keygen new --outfile ~/.config/solana/id.json
solana address
```

Do not paste private keys into Vercel, GitHub, frontend code, or chat.

### 6. Airdrop DevNet SOL

```bash
solana airdrop 2
solana balance
```

### 7. Build

```bash
anchor build
```

### 8. Get generated program id

```bash
solana address -k target/deploy/counter_archive-keypair.json
```

### 9. Put program id in two places

`Anchor.toml`:

```toml
[programs.devnet]
counter_archive = "YOUR_PROGRAM_ID"
```

`programs/counter_archive/src/lib.rs`:

```rust
declare_id!("YOUR_PROGRAM_ID");
```

### 10. Rebuild and deploy

```bash
anchor build
anchor deploy --provider.cluster devnet
```

### 11. Confirm deployment

```bash
solana program show YOUR_PROGRAM_ID --url https://api.devnet.solana.com
```

### 12. Frontend public env later

```env
NEXT_PUBLIC_SOLANA_CLUSTER=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_COUNTER_ARCHIVE_PROGRAM_ID=YOUR_PROGRAM_ID
```

## Solana Playground path

1. Open Solana Playground.
2. Create an Anchor project.
3. Copy code from `D:\solidity\counterarchive\anchor\programs\counter_archive\src\lib.rs`.
4. Select Devnet.
5. Build.
6. Deploy.
7. Copy the program id.
8. Add the public program id to frontend env.
