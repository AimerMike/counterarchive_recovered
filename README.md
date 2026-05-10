# CounterArchive Sol

CounterArchive Sol is a Solana counter-archive for encrypted memory, proof hashes, and semantic tools for women creators.

CounterArchive Sol 是面向女性创作者的 Solana 反档案系统，用于保存加密记忆、生成证明哈希，并把被压低的叙事转化为可创作、可导出、可上链证明的结构。

## Overview / 项目概览

CounterArchive Sol combines a public archive, a Solana wallet proof layer, and a semantic transformation generator. Public users can browse encrypted short descriptions of events, open safe detail pages, connect Phantom or Solflare, verify a public address on the selected Solana cluster, sign an identity-sync message, and create proof hash drafts for future Anchor contract registration.

CounterArchive Sol 把公开档案、Solana 钱包证明层和语义转换生成器放在同一个 MVP 里。公开用户可以浏览加密短描述，进入安全详情页，连接 Phantom 或 Solflare，在所选 Solana 网络上验证公开地址，签名身份同步消息，并生成未来可写入 Anchor 合约的 proof hash 草稿。

## Problem / 问题

Many violence, credit-theft, erasure, and narrative-control records about women creators are deleted, softened, renamed, or forced into unsafe exposure. Existing archive tools often choose between two bad options: hide everything and lose evidence, or expose too much and create new risk.

许多关于女性创作者的暴力、署名盗取、抹除和叙事控制记录，会被删除、被软化、被改名，或者被迫以不安全的方式公开。现有档案工具常常只能在两个坏选择之间摇摆：要么全部隐藏、失去证据，要么暴露过多、制造新的风险。

## Solution / 解决方案

CounterArchive Sol separates raw material, encrypted public description, semantic category, proof hash, wallet identity, and creator-facing output. Sensitive raw material stays off-chain. Solana is used for public wallet sync, signature proof, source hashes, metadata URIs, and future smart-contract verification.

CounterArchive Sol 把原始材料、加密公开描述、语义分类、证明哈希、钱包身份和创作者输出拆开处理。敏感原始材料不上链；Solana 只用于公开钱包同步、签名证明、source hash、metadata URI 和未来的智能合约验证。

The core mission is: 把被删除、被软化、被改名的害女结构，变成女性创作者可保存、可生成、可导出、可上链证明的反叙事武器库.

## Tech Stack / 技术栈

- Next.js App Router / Next.js App Router
- React / React
- TypeScript / TypeScript
- Tailwind CSS / Tailwind CSS
- Solana JSON-RPC / Solana JSON-RPC
- Phantom and Solflare injected wallet providers / Phantom 与 Solflare 注入钱包
- Anchor program scaffold / Anchor 合约脚手架
- Local SHA-256 proof hash generation / 本地 SHA-256 证明哈希生成

## MVP Features / MVP 功能

- Public encrypted event list / 公开加密事件列表
- Safe archive detail pages / 安全档案详情页
- Locked counter-archive taxonomy / 锁定反档案分类
- Consent-based woman creator verification concept / 基于同意的女性创作者验证设计
- Real Phantom/Solflare wallet connection / 真实 Phantom/Solflare 钱包连接
- DevNet/TestNet/Mainnet/custom RPC selector / DevNet、TestNet、Mainnet、自定义 RPC 选择器
- Selected-cluster SOL balance refresh / 按所选网络刷新 SOL 余额
- Test SOL airdrop request with rate-limit handling / 测试 SOL 请求与限流提示
- Wallet message signing for identity sync / 钱包消息签名身份同步
- Local identity hash and proof hash drafts / 本地身份哈希与证明哈希草稿
- Anchor program account existence check / Anchor 程序账户存在性检查
- PDF-style semantic transformation generator / PDF 风格语义转换生成器
- Agent-readable export page / Agent 可读导出页面

## Solana Flow / Solana 流程

1. Open `/chain`.
2. Choose the same Solana cluster as Phantom test mode.
3. Connect Phantom or Solflare.
4. Refresh balance.
5. Request test SOL only if the selected cluster supports faucet access.
6. Sign identity sync.
7. Create a source proof hash draft.
8. Check the configured Anchor program ID.

1. 打开 `/chain`。
2. 选择与 Phantom 测试模式一致的 Solana 网络。
3. 连接 Phantom 或 Solflare。
4. 刷新余额。
5. 仅在所选网络支持 faucet 时请求测试 SOL。
6. 签名身份同步。
7. 创建 source proof hash 草稿。
8. 检查已配置的 Anchor program ID。

If Phantom shows test SOL but the app shows `0`, the wallet and the app are probably checking different clusters. Match Phantom test mode with the app selector first, then refresh balance.

如果 Phantom 显示测试 SOL 但网页显示 `0`，通常是钱包和网页查询的网络不同。先把 Phantom 测试模式和网页选择器切到同一个网络，再刷新余额。

## Smart Contract Status / 智能合约状态

The frontend does not fake a deployed contract write. The current app has a functional wallet/RPC/signature layer and an Anchor scaffold. Real on-chain writes require a deployed Solana program ID.

前端不会假装已经完成合约写入。当前应用已经具备真实的钱包、RPC、签名层，以及 Anchor 脚手架；真正的链上写入需要先部署 Solana program ID。

Anchor scaffold:

```text
anchor/programs/counter_archive/src/lib.rs
```

Planned instructions / 计划指令:

- `initialize_identity(identity_hash, role)`
- `register_case_proof(source_hash, category, metadata_uri, fiction_layer)`

Deployed DevNet Program ID / 已部署 DevNet 合约地址:

```text
48xaKkH6tR1CyeVwbUFLwyyfhL4TwqgsPoCB3hyXJia4
```

Explorer / 浏览器验证:

```text
https://explorer.solana.com/address/48xaKkH6tR1CyeVwbUFLwyyfhL4TwqgsPoCB3hyXJia4?cluster=devnet
```

Local override / 本地覆盖:

```powershell
$env:NEXT_PUBLIC_COUNTERARCHIVE_PROGRAM_ID="48xaKkH6tR1CyeVwbUFLwyyfhL4TwqgsPoCB3hyXJia4"
npm run dev -- --port 3000
```

## Project Structure / 项目结构

```text
app/
  archive/      Public archive list and detail routes
  chain/        Solana wallet, identity sync, and proof hash workflow
  generator/    PDF-style semantic transformation generator
  submit/       Verification and contribution flow
  export/       Agent-readable export page
components/
  solana-provider.tsx
  solana-wallet-panel.tsx
lib/
  solana-rpc.ts
  generator-logic.ts
anchor/
  programs/counter_archive/src/lib.rs
docs/
  JUDGE_DEMO_FLOW.md
  WORK_INSTRUCTIONS_FROM_SCRATCH.md
  THREE_MINUTE_DEMO_SCRIPT.md
  HACKATHON_SUBMISSION_COPY.md
```

## Run Locally / 本地运行

```powershell
npm install
npm run dev -- --port 3000
```

Open / 打开:

```text
http://localhost:3000
http://localhost:3000/archive
http://localhost:3000/chain
http://localhost:3000/generator
```

## Demo Script / 演示脚本

1. Show the home page and explain the encrypted counter-memory archive.
2. Open Archive and click one event detail.
3. Open Chain, choose the same network as Phantom, connect wallet, refresh balance, sign identity sync, and create a proof hash draft.
4. Open Generator and transform one archive structure into a creator output.
5. Open Export and show agent-readable proof/generator data.

1. 展示首页，说明加密反记忆档案。
2. 打开 Archive，点击一个事件详情。
3. 打开 Chain，选择与 Phantom 一致的网络，连接钱包，刷新余额，签名身份同步，创建 proof hash 草稿。
4. 打开 Generator，把一个档案结构转换为创作者输出。
5. 打开 Export，展示 Agent 可读的证明与生成器数据。

## Hackathon Submission / 黑客松提交

- Repository / 仓库: `https://github.com/AimerMike/counterarchive_sol`
- Suggested track / 建议赛道: Social / Community, with AI / ML if multiple tracks are allowed
- One-liner: `A Solana counter-archive for encrypted memory, proof hashes, and semantic tools for women creators.`

## License / 许可证

MIT
