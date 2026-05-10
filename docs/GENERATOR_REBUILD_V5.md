# CounterArchive Generator Rebuild V5

This patch rebuilds the generator around the research report pattern:

1. Protect source data first: local encryption, hashing, and chain-proof parameters.
2. Generate a structured rewrite plan before prose.
3. Use external semantic axes and reversal-test schema, not loose prompt text.
4. Generate natural language output that strictly follows the selected case, axes, tests, and medium.
5. Provide a validation checklist.

## Files

```text
app/generator/page.tsx
lib/generator-logic.ts
docs/GENERATOR_REBUILD_V5.md
```

## Apply

```powershell
Expand-Archive "$env:USERPROFILE\Downloads\counterarchive_generator_rebuild_v5.zip" "D:\solidity\counterarchive_generator_rebuild_v5_unzip" -Force
cd D:\solidity\counterarchive
Copy-Item -Force "D:\solidity\counterarchive_generator_rebuild_v5_unzip\app\generator\page.tsx" ".\app\generator\page.tsx"
Copy-Item -Force "D:\solidity\counterarchive_generator_rebuild_v5_unzip\lib\generator-logic.ts" ".\lib\generator-logic.ts"
Copy-Item -Force "D:\solidity\counterarchive_generator_rebuild_v5_unzip\docs\GENERATOR_REBUILD_V5.md" ".\docs\GENERATOR_REBUILD_V5.md"
npx --yes pnpm@9 build
npx --yes pnpm@9 dev
```

Open:

```text
http://localhost:3000/generator
```

## Function 1: encryption/hash/chain proof protection

The browser generates:

- AES-GCM encrypted payload
- SHA-256 plaintext hash
- SHA-256 ciphertext hash
- SHA-256 metadata hash
- IV and salt
- `registerCaseProof` parameters for the AVAX Fuji contract

No raw source is sent on-chain.

## Function 2: strict semantic rewrite

The generator requires:

- selected source case
- output medium
- semantic axes
- reversal tests
- simple or advanced mode

It outputs:

- structured rewrite plan
- role replacement map
- narrative contract
- natural-language draft
- validation checklist
- exportable JSON
