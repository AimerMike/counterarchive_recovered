# Hackathon Submission Copy / 黑客松提交文案

Use this for `https://hack.dev3pack.xyz/member/projects`.

用于填写 `https://hack.dev3pack.xyz/member/projects`。

## Project Name / 项目名称

```text
CounterArchive Sol
```

## One-Liner / 一句话简介

English only, under 120 characters:

```text
A Solana counter-archive for encrypted memory, proof hashes, and semantic tools for women creators.
```

## Repository / 仓库

```text
https://github.com/AimerMike/counterarchive_sol
```

## Website / 网站

Use the deployed Vercel URL after publishing this repo. If the form requires a URL before deployment, use the current MVP draft only as a temporary demo link:

部署这个仓库后填写 Vercel 地址。如果表单在部署前必须填网站，可以暂时使用当前 MVP 草稿链接：

```text
https://counter-archive.vercel.app/
```

## Track / 赛道

Recommended if only one track is allowed:

```text
Social / Community
```

Add this too if multiple tracks are allowed:

```text
AI / ML
```

## Tech Stack / 技术栈

Select these chips if available:

```text
TypeScript
React
Next.js
Tailwind CSS
Solana web3.js
Rust
Anchor
```

Note: the current frontend uses Solana JSON-RPC and injected wallet providers directly. The Anchor scaffold is included for the next deployed program step.

注意：当前前端直接使用 Solana JSON-RPC 和注入钱包 provider。Anchor 脚手架已包含，用于下一步部署真实 program。

## Description / 描述

Paste this into the long description field:

```text
CounterArchive Sol is an encrypted counter-memory archive and semantic generator for women creators. It turns erased, softened, or renamed harm structures into safe public records, proof hashes, and creator-facing outputs.

CounterArchive Sol 是面向女性创作者的加密反记忆档案与语义生成器。把被删除、被软化、被改名的害女结构，变成女性创作者可保存、可生成、可导出、可上链证明的反叙事武器库.

The MVP has three layers: a public archive with encrypted short descriptions and safe detail pages; a Solana wallet/proof layer for public address sync, selected-cluster balance lookup, identity signature, and source-hash drafts; and a generator that uses semantic axes and reverse tests to transform archive structures into game missions, reports, scripts, and other creator formats.

MVP 包含三层：公开档案层展示加密短描述与安全详情页；Solana 钱包/证明层同步公开地址、按所选网络查询余额、签名身份、生成 source hash 草稿；生成器通过语义轴与反转测试，把档案结构转化为游戏任务线、报告、脚本等创作格式。

Sensitive raw material stays off-chain. Solana stores or verifies only proof metadata such as wallet, category, source hash, and metadata URI.

敏感原始材料不上链；Solana 只用于证明钱包、分类、source hash 与 metadata URI 等元数据。

DevNet Program ID: 48xaKkH6tR1CyeVwbUFLwyyfhL4TwqgsPoCB3hyXJia4
```

## Demo Workflow / 演示流程

1. Open Home and explain the encrypted counter-memory archive.
2. Open Archive, show encrypted short event descriptions, then click a detail page.
3. Open Chain, match Phantom and app cluster, connect wallet, refresh balance, sign identity sync, and create proof hash draft.
4. Open Generator, transform one archive structure into a creator output.
5. Open Export, show the proof/generator data for judges.

1. 打开 Home，说明加密反记忆档案。
2. 打开 Archive，展示加密短描述并点击详情页。
3. 打开 Chain，让 Phantom 与网页网络一致，连接钱包，刷新余额，签名身份同步，创建 proof hash 草稿。
4. 打开 Generator，把一个档案结构转换为创作者输出。
5. 打开 Export，向评委展示证明与生成器数据。

## Wallet Troubleshooting / 钱包排查

- A public wallet address is safe to paste.
- Never share seed phrase, private key, or secret key JSON.
- If Phantom shows 5 test SOL but the app shows 0, Phantom and the app are probably checking different clusters.
- Choose DevNet or TestNet in both Phantom and the app, then refresh balance.
- `Request test SOL` can fail with HTTP 429 when the public faucet is rate-limited. That does not mean the wallet is empty.

- 公开钱包地址可以粘贴。
- 永远不要分享助记词、私钥或 secret key JSON。
- 如果 Phantom 显示 5 个测试 SOL 但网页显示 0，通常是 Phantom 和网页查询的网络不同。
- 请在 Phantom 和网页里选择同一个 DevNet 或 TestNet，再刷新余额。
- 公共 faucet 被限流时，`Request test SOL` 可能出现 HTTP 429。这不代表钱包为空。
