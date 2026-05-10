# CounterArchive — Database and chain architecture

## Current MVP database

The current app database is local mock data stored in TypeScript files:

```text
lib/mock-data.ts
lib/archive-taxonomy.ts
lib/generator-logic.ts
lib/permissions.ts
```

- `lib/mock-data.ts` stores demo archive entries, local mock logs, media examples, and generator examples.
- `lib/archive-taxonomy.ts` stores the locked taxonomy: Credit Theft, Manufactured Lies, Misogyny Crimes, Other.
- `lib/generator-logic.ts` stores deterministic semantic generation logic.
- `lib/permissions.ts` stores demo role/access rules.

This is enough for a hackathon demo, but it is not a durable production database.

## What is not persistent yet

If a user submits through the current frontend, it is not saved to a production database unless a backend storage layer is added.

## Recommended production database

Use Supabase Postgres + Supabase Storage first.

Tables:

```sql
profiles
archive_entries
archive_media
entry_taxonomy
entry_semantic_axes
chain_proofs
access_grants
generator_runs
audit_logs
```

Minimal table examples:

```sql
create table archive_entries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  created_by text,
  source_type text not null,
  raw_source_text text,
  objective_restatement text,
  fictionalized_public_copy text,
  category_id text not null,
  taxonomy_status text not null default 'preset',
  visibility text not null default 'anonymized_public',
  contains_pii boolean default false,
  contains_real_faces boolean default false,
  contains_graphic_violence boolean default false,
  needs_redaction boolean default false,
  content_hash text,
  metadata_uri text
);

create table chain_proofs (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid references archive_entries(id) on delete cascade,
  chain text not null,
  contract_or_program text not null,
  tx_signature text,
  source_hash text not null,
  metadata_uri text,
  category_id text,
  proof_status text not null default 'pending',
  created_at timestamptz default now()
);
```

## Chain relationship

The chain does not replace the database.

Database stores searchable/editable product data. Chain stores tamper-evident proof: contributor wallet, timestamp, category, source hash, metadata URI, previous hash, and public/desensitized flag.

Raw text and media stay off-chain.
