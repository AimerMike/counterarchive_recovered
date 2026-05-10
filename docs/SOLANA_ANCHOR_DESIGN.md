# Solana + Anchor Program Design

## Program Name

counter_archive

## On-chain Rule

Never store rawSourceText or private details on-chain.

Store only:

- creator wallet
- entry_id
- content_hash
- public_copy_hash
- output_hash
- previous_hash
- fiction_status code
- risk_level code
- timestamps
- version count
- action type

## Accounts

### ArchiveConfig

PDA seed: `[b"config"]`

Fields:

- authority: Pubkey
- entry_count: u64
- bump: u8

### ArchiveEntry

PDA seed: `[b"entry", creator.key().as_ref(), entry_id.as_bytes()]`

Fields:

- creator: Pubkey
- entry_id: String
- content_hash: [u8; 32]
- public_copy_hash: [u8; 32]
- fiction_status: u8
- risk_level: u8
- created_at: i64
- updated_at: i64
- version_count: u64
- bump: u8

### VersionProof

PDA seed: `[b"version", entry.key().as_ref(), version_no.to_le_bytes().as_ref()]`

Fields:

- entry: Pubkey
- version_no: u64
- previous_hash: [u8; 32]
- output_hash: [u8; 32]
- action_type: u8
- created_at: i64
- bump: u8

## Instructions

- initialize_config
- register_entry
- register_version

## Action Types

1. raw_registered
2. public_copy_generated
3. tags_generated
4. creative_output_generated
5. json_exported
6. member_generation

## Demo UI

Buttons:

- Register Raw Proof on DevNet
- Register Generated Output Proof
- View Tx on Solana Explorer
