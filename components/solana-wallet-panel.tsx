"use client"

import { useState } from "react"
import { useToast } from "@/components/toast-host"
import { useSolanaWallet } from "@/components/solana-provider"
import { getAccountInfo, getProgramAccounts, sha256Hex, SOLANA_CLUSTERS, type SolanaCluster } from "@/lib/solana-rpc"

const ANCHOR_PROGRAM_ID = process.env.NEXT_PUBLIC_COUNTERARCHIVE_PROGRAM_ID || "48xaKkH6tR1CyeVwbUFLwyyfhL4TwqgsPoCB3hyXJia4"

export function SolanaWalletButton() {
  const { connected, signerReady, shortAddress, balance, clusterLabel, connectWallet, disconnectWallet } = useSolanaWallet()

  return (
    <button
      type="button"
      onClick={connected ? disconnectWallet : connectWallet}
      className="inline-flex min-h-11 items-center justify-center gap-2 border border-violet-300/30 bg-white/5 px-4 text-sm font-black text-white"
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          signerReady
            ? "bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,.9)]"
            : connected
              ? "bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.8)]"
              : "bg-fuchsia-400 shadow-[0_0_14px_rgba(232,121,249,.8)]"
        }`}
      />
      {connected ? `${shortAddress} ${clusterLabel} ${balance === null ? "" : `${balance.toFixed(3)} SOL`}` : "Connect Solana / 连接 Solana"}
    </button>
  )
}

export function SolanaWalletPanel() {
  const {
    connected,
    signerReady,
    walletAddress,
    balance,
    cluster,
    clusterLabel,
    clusterLabelZh,
    rpcEndpoint,
    customRpcEndpoint,
    balanceScan,
    balanceScanLoading,
    syncRecord,
    setCluster,
    setCustomRpcEndpoint,
    connectWallet,
    useManualAddress,
    refreshBalance,
    scanBalances,
    requestAirdrop,
    signAndSyncIdentity,
  } = useSolanaWallet()
  const [manualAddress, setManualAddress] = useState("")
  const [caseText, setCaseText] = useState("CounterArchive demo proof payload")
  const [metadataUri, setMetadataUri] = useState("ipfs://counterarchive/demo-proof")
  const [category, setCategory] = useState("MisogynyCrimes")
  const [proofHash, setProofHash] = useState("")
  const [programId, setProgramId] = useState(ANCHOR_PROGRAM_ID === "REPLACE_WITH_DEPLOYED_PROGRAM_ID" ? "" : ANCHOR_PROGRAM_ID)
  const [programStatus, setProgramStatus] = useState("Not checked / 未检查")
  const { pushToast } = useToast()

  async function createProofDraft() {
    if (!walletAddress) {
      pushToast({ tone: "error", title: "Wallet required", body: "Connect a wallet or load a public address first. / 请先连接钱包或载入公开地址。" })
      return
    }

    try {
      const hash = await sha256Hex(`${walletAddress}:${category}:${metadataUri}:${caseText}`)
      setProofHash(hash)
      window.localStorage.setItem(
        "counterarchive_latest_proof_draft",
        JSON.stringify({
          owner: walletAddress,
          category,
          metadataUri,
          sourceHash: hash,
          createdAt: new Date().toISOString(),
        }),
      )
      pushToast({
        tone: "success",
        title: "Proof draft created",
        body: `source_hash=${hash.slice(0, 16)}... saved locally. / 已本地保存证明哈希。`,
      })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Proof draft failed",
        body: error instanceof Error ? error.message : "Could not hash proof payload.",
      })
    }
  }

  async function checkProgram() {
    const trimmedProgramId = programId.trim()
    if (!trimmedProgramId) {
      setProgramStatus("No deployed program id configured / 未配置已部署的 program id")
      pushToast({
        tone: "error",
        title: "Program ID missing",
        body: "Deploy in SolPG, copy the Program ID, paste it here, then check again. / 先在 SolPG 部署，复制 Program ID，粘贴到这里后再检查。",
      })
      return
    }

    try {
      const account = await getAccountInfo(rpcEndpoint, trimmedProgramId)
      if (!account.value) {
        setProgramStatus(`Program account not found on ${clusterLabel} / 该网络未找到程序账户`)
        pushToast({
          tone: "error",
          title: "Program not found",
          body: `The configured program ID does not exist on Solana ${clusterLabel}.`,
        })
        return
      }

      const accounts = await getProgramAccounts(rpcEndpoint, trimmedProgramId)
      setProgramStatus(`Program found. ${accounts.length} account(s) returned. / 已找到程序，返回 ${accounts.length} 个账户。`)
      pushToast({
        tone: "success",
        title: "Program checked",
        body: `${accounts.length} program account(s) returned from ${clusterLabel}.`,
      })
    } catch (error) {
      setProgramStatus("Program check failed / 程序检查失败")
      pushToast({
        tone: "error",
        title: "Program check failed",
        body: error instanceof Error ? error.message : "Solana RPC could not check the program.",
      })
    }
  }

  return (
    <section className="rounded-3xl border border-violet-500/40 bg-zinc-950 p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="inline-flex rounded-full border border-violet-500/60 bg-violet-500/10 px-4 py-2 text-base font-black text-violet-100">
            Solana {clusterLabel} / Real wallet sync / 真实钱包同步
          </p>
          <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Wallet and proof layer / 钱包与证明层</h2>
          <p className="mt-4 max-w-3xl text-lg font-semibold leading-8 text-zinc-300">
            Connect Phantom, read the real public key, scan balances across Solana clusters, sign identity sync, and create proof hash drafts.
            <br />
            连接 Phantom，读取真实公钥，跨 Solana 网络扫描余额，签名身份同步，并创建证明哈希草稿。
          </p>
        </div>
        <button type="button" onClick={connected ? refreshBalance : connectWallet} className="rounded-2xl bg-white px-6 py-4 text-base font-black text-black">
          {connected ? "Refresh selected network / 刷新当前网络" : "Connect wallet / 连接钱包"}
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-5">
        <h3 className="text-2xl font-black">Network diagnosis / 网络诊断</h3>
        <p className="mt-2 text-sm font-semibold leading-6 text-zinc-400">
          If Phantom shows test SOL but this page shows 0, click scan. The app will query DevNet, TestNet, and Mainnet Beta for the connected address and switch to the first network with balance.
          <br />
          如果 Phantom 显示测试 SOL 但页面显示 0，点击扫描。系统会用当前地址查询 DevNet、TestNet、Mainnet Beta，并自动切换到第一个有余额的网络。
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-[220px_1fr_auto]">
          <select value={cluster} onChange={(event) => setCluster(event.target.value as SolanaCluster)} className="field">
            {SOLANA_CLUSTERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} / {item.labelZh}
              </option>
            ))}
            <option value="custom">Custom RPC / 自定义 RPC</option>
          </select>
          <input
            value={customRpcEndpoint}
            onChange={(event) => setCustomRpcEndpoint(event.target.value)}
            placeholder="Optional custom RPC endpoint / 可选自定义 RPC"
            className="field"
          />
          <button type="button" onClick={scanBalances} className="rounded-2xl border border-cyan-400/60 bg-cyan-400/10 px-5 py-3 text-sm font-black text-cyan-100">
            {balanceScanLoading ? "Scanning... / 扫描中..." : "Scan balances / 扫描余额"}
          </button>
        </div>
        {balanceScan.length ? (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {balanceScan.map((item) => (
              <Info
                key={item.cluster}
                label={item.label}
                value={item.error ? `Error: ${item.error}` : `${item.balance?.toFixed(4) ?? "Unknown"} SOL`}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Info label="Network / 网络" value={`${clusterLabel} / ${clusterLabelZh}`} />
        <Info label="RPC" value={rpcEndpoint} />
        <Info label="Wallet / 钱包" value={walletAddress || "Not connected / 未连接"} />
        <Info label="Balance / 余额" value={balance === null ? "Unknown / 未知" : `${balance.toFixed(4)} SOL`} />
        <Info
          label="Signer / 签名能力"
          value={signerReady ? "Ready: Phantom can sign / 已连接可签名钱包" : connected ? "Read-only address / 只读地址" : "Not connected / 未连接"}
        />
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-5">
        <h3 className="text-2xl font-black">Manual public address fallback / 手动公钥查询</h3>
        <p className="mt-2 text-sm font-semibold leading-6 text-zinc-400">
          Public wallet addresses are safe to paste. Never paste seed phrases, private keys, or secret key JSON.
          <br />
          公开钱包地址可以粘贴；永远不要粘贴助记词、私钥或 secret key JSON。
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
          <input value={manualAddress} onChange={(event) => setManualAddress(event.target.value)} placeholder="Paste Solana public address / 粘贴 Solana 公开地址" className="field" />
          <button type="button" onClick={() => useManualAddress(manualAddress)} className="rounded-2xl bg-white px-6 py-4 text-base font-black text-black">
            Load address / 载入地址
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <button type="button" onClick={requestAirdrop} className="rounded-2xl border border-zinc-700 px-5 py-4 text-base font-black hover:bg-zinc-900">
          Request 1 test SOL / 请求 1 个测试 SOL
        </button>
        <button type="button" onClick={signAndSyncIdentity} className="rounded-2xl border border-violet-500 bg-violet-500/15 px-5 py-4 text-base font-black text-violet-100 hover:bg-violet-500/25">
          Sign identity sync / 签名身份同步
        </button>
        <button type="button" onClick={checkProgram} className="rounded-2xl border border-cyan-500/60 bg-cyan-500/10 px-5 py-4 text-base font-black text-cyan-100 hover:bg-cyan-500/20">
          Check contract / 检查合约
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-5">
        <h3 className="text-2xl font-black">Proof draft / 证明草稿</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-black text-zinc-400">
            Category enum / 分类枚举
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="field">
              <option>CreditTheft</option>
              <option>ManufacturedLies</option>
              <option>MisogynyCrimes</option>
              <option>Other</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-black text-zinc-400">
            Metadata URI / 元数据 URI
            <input value={metadataUri} onChange={(event) => setMetadataUri(event.target.value)} className="field" />
          </label>
        </div>
        <label className="mt-4 grid gap-2 text-sm font-black text-zinc-400">
          Payload to hash / 待哈希内容
          <textarea value={caseText} onChange={(event) => setCaseText(event.target.value)} className="field min-h-28" />
        </label>
        <button type="button" onClick={createProofDraft} className="mt-4 rounded-2xl bg-white px-6 py-4 text-base font-black text-black">
          Create proof hash draft / 创建证明哈希草稿
        </button>
        {proofHash ? <p className="mt-4 break-all text-sm font-bold leading-6 text-emerald-200">source_hash: {proofHash}</p> : null}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Info label="Identity sync / 身份同步" value={syncRecord ? syncRecord.identityHash : "No signed identity sync yet / 还没有签名身份同步"} />
        <div className="rounded-2xl border border-zinc-800 bg-black p-4 lg:col-span-2">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-300">Program ID / 合约地址</p>
          <input
            value={programId}
            onChange={(event) => setProgramId(event.target.value)}
            placeholder="Paste SolPG deployed Program ID here / 粘贴 SolPG 部署后的 Program ID"
            className="field mt-3"
          />
          <p className="mt-2 text-sm font-bold leading-6 text-zinc-400">
            This is the Solana smart contract address. It is different from your Phantom wallet address.
            <br />
            这是 Solana 智能合约地址，和你的 Phantom 钱包地址不是同一个东西。
          </p>
        </div>
        <Info label="Program status / 程序状态" value={programStatus} />
        <Info
          label="Next contract step / 下一步合约"
          value="After Anchor deploy, wire initialize_identity and register_case_proof to this wallet address and proof hash. / Anchor 部署后，把身份初始化与证明注册绑定到同一钱包地址和证明哈希。"
        />
      </div>
    </section>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-black p-4">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-300">{label}</p>
      <p className="mt-2 break-all text-sm font-bold leading-6 text-zinc-200">{value}</p>
    </div>
  )
}
