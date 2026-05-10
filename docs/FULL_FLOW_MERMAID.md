# CounterArchive Sol Full Flow / 全流程图

This diagram matches the current README and page naming: Home, Database, Submit, Generator, Wallet, Export.

本图与当前 README 和页面命名一致：首页、数据库、提交、生成器、钱包、导出。

```mermaid
flowchart TD
  A["Home / 首页\nProduct entry: submit, browse, unlock"] --> B["Database / 数据库\nFree encrypted event list"]
  A --> C["Submit / 提交\nContribute sealed event + proof note"]
  A --> D["Generator / 生成器\nPreview structure or create full output"]
  A --> E["Wallet / 钱包\nConnect Phantom + scan balance"]

  B --> B1["Open event detail / 打开事件详情\nSafe public description, category, proof metadata"]
  B1 --> D

  C --> C1["Choose category / 选择分类\nCredit Theft, Manufactured Lies, Misogyny Crimes, Other"]
  C1 --> C2["Add sealed description / 添加加密短描述"]
  C2 --> C3["Choose verification route / 选择验证路径\nVoice note, live call, community vouch + wallet signature"]
  C3 --> E
  C2 --> D

  E --> E1["Connect wallet / 连接钱包\nPhantom injected provider"]
  E1 --> E2["Scan balances / 扫描余额\nDevNet, TestNet, Mainnet Beta"]
  E2 --> E3["Refresh selected network / 刷新当前网络"]
  E3 --> E4["Sign identity sync / 签名身份同步\nLocal identity hash"]
  E4 --> E5["Create proof hash draft / 创建证明哈希草稿"]
  E5 --> X["Export / 导出\nAgent-readable data and demo proof"]

  D --> D1["Load sample / 载入样本\nThree demo archive structures"]
  D --> D2["Paste or upload input / 粘贴或上传素材\n.txt, .md, .json"]
  D1 --> D3["Preview selected structure / 预览结构\nFree, no wallet required"]
  D2 --> D3
  D3 --> D4{"Unlock status / 解锁状态"}
  D4 -->|"Signer ready / 签名钱包已就绪"| D5["Generate full creator output / 生成完整创作者输出"]
  D4 -->|"Demo unlock / 演示解锁"| D5
  D4 -->|"Preview only / 仅预览"| D6["Show locked preview / 显示锁定预览"]
  D5 --> X
  D6 --> E

  X --> Z["Hackathon demo / 黑客松演示\nShow database, wallet proof, generator output, and export"]
```

## Consistency Checklist / 一致性检查

- Navigation names / 导航命名: `Home`, `Database`, `Submit`, `Generator`, `Wallet`.
- README names / README 命名: same page names and same product loop.
- Free path / 免费路径: Home -> Database -> event detail -> Generator preview.
- Contribution path / 贡献路径: Home -> Submit -> verification route -> Wallet proof.
- Paid or unlock path / 付费或解锁路径: Generator preview -> signer/demo unlock -> full transformation.
- Wallet path / 钱包路径: connect Phantom -> scan balance -> sign identity sync -> proof hash draft.
- On-chain honesty / 链上诚实性: the app does not fake smart contract writes; Anchor write requires a deployed program id.
- Sensitive-data rule / 敏感数据规则: raw sensitive material stays off-chain; public pages use sealed summaries and proof metadata.
```
