# CounterArchive Work Instructions From Scratch

## Safety First

You may paste your Solana public wallet address. It is safe.

Never paste:

- seed phrase
- recovery phrase
- private key
- secret key JSON
- Phantom exported private key

## Step 1. Open the Project

```powershell
cd "C:\Users\Aimer\Documents\Codex\2026-05-08\files-mentioned-by-the-user-counterarchive\counterarchive_recovered"
```

## Step 2. Start the Local Site

```powershell
npm run dev -- --port 3000
```

Open:

```powershell
start http://localhost:3000/chain
```

If port 3000 is busy:

```powershell
npm run dev -- --port 3001
start http://localhost:3001/chain
```

## Step 3. Switch Phantom To DevNet

1. Open Phantom.
2. Click your profile/avatar.
3. Open `Settings`.
4. Open `Developer Settings`.
5. Turn on `Testnet Mode`.
6. Choose `Solana Devnet`.
7. Return to `localhost`.
8. Hard refresh the page with `Ctrl + Shift + R`.

If Phantom still shows “Buy SOL with cash,” you may still be looking at the main wallet home view. Look for network/testnet controls in Developer Settings.

## Step 4. Connect Wallet

On `/chain`:

1. Click `Connect Solana`.
2. Approve connection in Phantom.
3. The app should show:
   - wallet public key
   - DevNet RPC
   - balance
4. If it says wallet not found, hard refresh and reopen Phantom.

## Step 5. Manual Public Address Fallback

If Phantom injection fails:

1. Copy your public address from Phantom.
2. Paste it into `Manual public address fallback`.
3. Click `Load address`.
4. The app queries DevNet balance directly by public address.

This proves the balance/RPC path even before wallet signing works.

## Step 6. Get DevNet SOL

Click:

```text
Request 1 DevNet SOL
```

Wait a few seconds, then click:

```text
Refresh balance
```

If airdrop fails, Phantom may already have enough DevNet SOL, or the faucet may be rate-limited.

## Step 7. Sign Identity Sync

Click:

```text
Sign identity sync
```

Phantom should ask you to sign a message. This does not spend SOL.

After approval, the app creates:

- signed message
- signature hex
- identity hash
- local sync record

## Step 8. Create Proof Draft

In `Proof draft`:

1. Choose category enum.
2. Keep or edit metadata URI.
3. Keep or edit payload text.
4. Click `Create proof hash draft`.

The app creates a `source_hash` ready for a future Anchor instruction.

## Step 9. Check Contract

Click:

```text
Check contract
```

Expected result before deployment:

```text
Program ID missing
```

This is correct right now because the Anchor program still has placeholder IDs.

After deployment, set:

```powershell
$env:NEXT_PUBLIC_COUNTERARCHIVE_PROGRAM_ID="YOUR_DEPLOYED_SOLANA_PROGRAM_ID"
npm run dev -- --port 3000
```

Then `Check contract` will verify the real deployed program on DevNet.

## Step 10. Demo The Generator

Open:

```powershell
start http://localhost:3000/generator
```

Workflow:

1. Select archive material.
2. Select output medium.
3. Select simple/advanced mode.
4. Select semantic axes.
5. Select reverse tests.
6. Click `Generate`.
7. Show generated draft and validation checklist.
8. Click `签名同步 ...` to connect generator identity back to wallet.

## Why Balance May Not Show

Common causes:

- Phantom is on Mainnet instead of DevNet.
- You got test SOL on a different Phantom account.
- Phantom extension did not inject into `localhost` before page load.
- Browser needs hard refresh after switching network.
- The app is not connected and no public address was pasted.
- DevNet RPC is temporarily slow or rate-limited.

Use the manual public address fallback to separate wallet-injection problems from actual DevNet balance problems.
