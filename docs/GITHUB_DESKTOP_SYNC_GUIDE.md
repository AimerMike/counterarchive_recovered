# GitHub Desktop Sync Guide

Target repository:

```text
https://github.com/AimerMike/counter-archive-sol
```

## Important

Do not commit:

- `node_modules`
- `.next`
- `.env`
- private keys
- seed phrases
- secret wallet JSON files

## Step 1. Open GitHub Desktop

Open GitHub Desktop.

## Step 2. Add Local Repository

Choose:

```text
File -> Add local repository
```

Select:

```text
C:\Users\Aimer\Documents\Codex\2026-05-08\files-mentioned-by-the-user-counterarchive\counterarchive_recovered
```

If GitHub Desktop says it is not a Git repository, click:

```text
create a repository
```

Use:

```text
Name: counter-archive-sol
Local path: C:\Users\Aimer\Documents\Codex\2026-05-08\files-mentioned-by-the-user-counterarchive\counterarchive_recovered
Git ignore: Node
License: optional
```

## Step 3. Check `.gitignore`

Make sure `.gitignore` includes:

```text
node_modules
.next
.env
*.log
tsconfig.tsbuildinfo
```

## Step 4. First Commit

In GitHub Desktop:

```text
Summary: Restore CounterArchive Sol MVP with Solana wallet flow
Description:
- recover source-only CounterArchive app
- restore PDF-style generator page
- add Solana DevNet wallet/RPC layer
- add judge demo docs and submission copy
- add proof draft and identity sync workflow
```

Click:

```text
Commit to main
```

## Step 5. Publish Repository

Click:

```text
Publish repository
```

Set:

```text
Name: counter-archive-sol
Owner: AimerMike
Visibility: Public or Private
```

If it asks whether to keep code private, choose based on hackathon rules. Public is usually easier for judges.

Click:

```text
Publish Repository
```

Expected URL:

```text
https://github.com/AimerMike/counter-archive-sol
```

## Step 6. Push Changes

After future edits:

```text
Commit to main -> Push origin
```

## Optional PR Flow

If you want a Pull Request workflow:

1. In GitHub Desktop, create branch:

```text
feature/solana-wallet-flow
```

2. Commit changes.
3. Click:

```text
Publish branch
```

4. Click:

```text
Create Pull Request
```

5. PR title:

```text
Add functional Solana wallet and proof sync flow
```

6. PR body:

```text
This PR restores the CounterArchive MVP, duplicates the older PDF-style generator page, and adds a functional Solana DevNet wallet/RPC layer with wallet connection, balance lookup, airdrop, identity signature, proof hash draft, and contract program check.
```

## PowerShell Alternative

Only use this if you prefer CLI:

```powershell
cd "C:\Users\Aimer\Documents\Codex\2026-05-08\files-mentioned-by-the-user-counterarchive\counterarchive_recovered"
git init
git branch -M main
git add .
git commit -m "Restore CounterArchive Sol MVP with Solana wallet flow"
git remote add origin https://github.com/AimerMike/counter-archive-sol.git
git push -u origin main
```

This requires the GitHub repo to already exist or GitHub CLI/auth to be configured.
