# CounterArchive Judge Demo Flow

## 1. Complete Mermaid Flow

```mermaid
flowchart TD
  A["Start: Judge opens CounterArchive"] --> B["Home page /"]
  B --> C{"Choose role"}

  C --> R1["Public Viewer"]
  C --> R2["Wallet User"]
  C --> R3["Verified Woman Creator"]
  C --> R4["Paid Creator"]
  C --> R5["Maintainer / Admin"]

  R1 --> P1["Open Archive /archive"]
  P1 --> P2["Read encrypted short event descriptions"]
  P2 --> P3["Open Record Detail /story/[id]"]
  P3 --> P4["View safe public detail, category, tags, proof hash"]

  R2 --> W1["Open Chain page /chain"]
  W1 --> W2["Switch Phantom to Solana DevNet"]
  W2 --> W3["Connect Phantom or paste public address"]
  W3 --> W4{"Wallet injected?"}
  W4 -->|Yes| W5["Read real public key"]
  W4 -->|No| W6["Manual public address fallback"]
  W5 --> W7["Query DevNet balance via RPC"]
  W6 --> W7
  W7 --> W8["Request 1 DevNet SOL if needed"]
  W8 --> W9["Refresh balance"]
  W9 --> W10["Toast: success or failure"]

  R3 --> V1["Open Submit / Verify /submit"]
  V1 --> V2["Choose verification route"]
  V2 --> V3["Voice note review"]
  V2 --> V4["Scheduled live call"]
  V2 --> V5["Community vouch + wallet signature"]
  V3 --> V6["Consent-based review, no gender inference"]
  V4 --> V6
  V5 --> V6
  V6 --> V7["Store verification status + proof hash only"]

  R4 --> G1["Open Generator /generator"]
  G1 --> G2["Select archive material"]
  G2 --> G3["Select output medium"]
  G3 --> G4["Select semantic axes"]
  G4 --> G5["Select reverse tests"]
  G5 --> G6["Click Generate"]
  G6 --> G7["Output structured creative draft"]
  G7 --> G8["Sign identity sync from generator header"]

  W10 --> S1["Sign identity sync"]
  S1 --> S2["Wallet signs CounterArchive message"]
  S2 --> S3["Create local identityHash"]
  S3 --> S4["Toast: identity synced locally"]

  S4 --> D1["Create proof draft"]
  D1 --> D2["Hash wallet + category + metadata URI + payload"]
  D2 --> D3["Store local proof draft"]
  D3 --> D4["Ready for Anchor instruction"]

  R5 --> M1["Check contract"]
  D4 --> M1
  M1 --> M2{"Program ID configured?"}
  M2 -->|No| M3["Toast: set NEXT_PUBLIC_COUNTERARCHIVE_PROGRAM_ID"]
  M2 -->|Yes| M4["RPC getAccountInfo(programId)"]
  M4 --> M5{"Program exists on DevNet?"}
  M5 -->|No| M6["Toast: program not found"]
  M5 -->|Yes| M7["RPC getProgramAccounts(programId)"]
  M7 --> M8["Toast: program checked"]

  D4 --> F1["Future Anchor sync"]
  F1 --> F2["initialize_identity(identity_hash, role)"]
  F1 --> F3["register_case_proof(source_hash, category, metadata_uri, fiction_layer)"]
```

## 2. Page Switch Flow

1. `/` Home  
   Judge sees product thesis, locked categories, and free archive/paid transformation model.

2. `/archive` Archive  
   Judge sees encrypted short event descriptions, category labels, tags, and proof hashes.

3. `/story/[id]` Record detail  
   Judge sees safe detail, bilingual labels, metadata URI, and hash proof field.

4. `/submit` Submit / Verify  
   Judge sees contribution form and consent-based woman creator verification routes.

5. `/chain` Solana flow  
   Judge sees real Solana DevNet wallet/RPC panel, manual address fallback, balance, airdrop, signing, proof draft, and contract check.

6. `/generator` Generator  
   Judge sees the older PDF-style generator: source material, output medium, semantic axes, reverse tests, generation output, and validation checklist.

7. `/export` Export  
   Judge sees agent-readable JSON summary.

## 3. User Roles

- Public Viewer: browse archive for free.
- Wallet User: connect Solana wallet or paste public address to verify DevNet balance.
- Verified Woman Creator: use voluntary verification routes without automated gender inference.
- Paid Creator: use semantic transformation tools after payment/role unlock in future version.
- Maintainer/Admin: check program, review proof drafts, sync future Anchor instructions.
