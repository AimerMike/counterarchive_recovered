You are the vibe coding lead for CounterArchive.

We are working in an existing GitHub repo / local Next.js project. Do not rebuild from scratch.

Goal:
Turn the current v0 prototype into a hackathon MVP using:
- Next.js App Router
- Tailwind
- Solana DevNet
- Anchor
- mock AI Agent pipeline
- fictionalized archive data model

Product definition:
CounterArchive is a Solana-backed Fiction Layer for woman-harming structures.
It is built for women creators across fiction, video, games, comics, blogs, podcasts, visual art, interactive fiction, and screenwriting.

It is NOT:
- a fact database
- a journalism archive
- a legal accusation database
- a victim support platform
- a crime instruction platform

Hard rules:
1. Never overwrite rawSourceText.
2. Store fictionalizedPublicCopy separately.
3. Replace truth_status with fictionStatus everywhere.
4. Every entry is FICTIONALIZED STRUCTURAL MATERIAL by default.
5. Do not add fact-checking language.
6. Do not generate real-world harm instructions.
7. Do not put raw text on-chain.
8. Solana stores only hashes, status, risk level, timestamp, wallet, and version proof.

First task:
Audit the repo only. Do not edit files yet.

Check:
1. Existing routes: /, /submit, /archive, /story/[id], /generator, /logs, /export
2. Existing data: mockStories, story-004, fictionStatus, rawSourceText, fictionalizedPublicCopy, mockChainLogs, generatorTags
3. Existing chain/Web3: Anchor folder, contracts folder, CounterArchive.sol, Solana wallet adapter, wagmi/viem/ethers, any real blockchain logic
4. Existing functionality: archive browser, story detail, generator, JSON export, chain logs, build status

Output:
Implemented
Partially implemented
Missing
Broken
Recommended first 5 commits

Do not edit code until I approve.
