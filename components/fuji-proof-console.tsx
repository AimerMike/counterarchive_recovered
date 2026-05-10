"use client"

import { useMemo, useState } from "react"
import { createPublicClient, createWalletClient, custom, encodeFunctionData, http, parseAbi, type Address, type Hex } from "viem"

const fuji = {
  id: 43113,
  name: "Avalanche Fuji C-Chain",
  nativeCurrency: { decimals: 18, name: "Avalanche Fuji AVAX", symbol: "AVAX" },
  rpcUrls: {
    default: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
    public: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
  },
  blockExplorers: { default: { name: "Snowtrace Testnet", url: "https://testnet.snowtrace.io" } },
} as const

const ABI = parseAbi([
  "function admin() view returns (address)",
  "function selfVerify(bytes32 identityHash,uint8 requestedRole)",
  "function canBrowsePublic(address user) view returns (bool)",
  "function canUseCreatorTools(address user) view returns (bool)",
  "function registerCaseProof(bytes32 sourceHash,string metadataURI,uint8 category,bool desensitizedPublic)",
  "function caseProofs(uint256 id) view returns (uint256 id, bytes32 sourceHash, bytes32 previousHash, string metadataURI, uint8 category, address contributor, uint256 timestamp, bool desensitizedPublic)",
])

declare global {
  interface Window { ethereum?: any }
}

type Proof = {
  id: string
  sourceHash: string
  previousHash: string
  metadataURI: string
  category: string
  contributor: string
  timestamp: string
  desensitizedPublic: boolean
}

const categoryOptions = [
  { value: 1, label: "Credit Theft / 男盗女创" },
  { value: 2, label: "Manufactured Lies / 人为规训谎言" },
  { value: 3, label: "Misogyny Crimes / 厌女恶性犯罪" },
  { value: 0, label: "Other / 其他" },
]

function shortAddress(address?: string) {
  if (!address) return "Not connected / 未连接"
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

function normalizeBytes32(value: string, fallback: string): Hex {
  const v = value.trim()
  if (/^0x[0-9a-fA-F]{64}$/.test(v)) return v as Hex
  return fallback as Hex
}

export function FujiProofConsole() {
  const [contractAddress, setContractAddress] = useState(process.env.NEXT_PUBLIC_COUNTER_ARCHIVE_FUJI_CONTRACT || "")
  const [account, setAccount] = useState<Address | "">("")
  const [chainId, setChainId] = useState<number | null>(null)
  const [admin, setAdmin] = useState("")
  const [canBrowse, setCanBrowse] = useState("Not checked / 未检查")
  const [canCreate, setCanCreate] = useState("Not checked / 未检查")
  const [identityHash, setIdentityHash] = useState("0x1111111111111111111111111111111111111111111111111111111111111111")
  const [sourceHash, setSourceHash] = useState("0x2222222222222222222222222222222222222222222222222222222222222222")
  const [metadataURI, setMetadataURI] = useState("ipfs://counterarchive-demo-json")
  const [category, setCategory] = useState(3)
  const [proofId, setProofId] = useState("1")
  const [proof, setProof] = useState<Proof | null>(null)
  const [txHash, setTxHash] = useState("")
  const [status, setStatus] = useState("Ready / 就绪")

  const validContract = /^0x[0-9a-fA-F]{40}$/.test(contractAddress.trim())
  const publicClient = useMemo(() => createPublicClient({ chain: fuji, transport: http("https://api.avax-test.network/ext/bc/C/rpc") }), [])

  async function connectWallet() {
    if (!window.ethereum) return setStatus("MetaMask not found. / 未发现 MetaMask。")
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
    const currentChain = await window.ethereum.request({ method: "eth_chainId" })
    setAccount(accounts[0])
    setChainId(Number.parseInt(currentChain, 16))
    setStatus("Wallet connected / 钱包已连接")
  }

  async function switchToFuji() {
    if (!window.ethereum) return setStatus("MetaMask not found / 未发现 MetaMask")
    try {
      await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0xa869" }] })
    } catch (error: any) {
      if (error?.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [{ chainId: "0xa869", chainName: "Avalanche Fuji C-Chain", nativeCurrency: { name: "AVAX", symbol: "AVAX", decimals: 18 }, rpcUrls: ["https://api.avax-test.network/ext/bc/C/rpc"], blockExplorerUrls: ["https://testnet.snowtrace.io"] }],
        })
      } else throw error
    }
    const currentChain = await window.ethereum.request({ method: "eth_chainId" })
    setChainId(Number.parseInt(currentChain, 16))
    setStatus("Switched to Avalanche Fuji / 已切换到 Avalanche Fuji")
  }

  function assertReady() {
    if (!validContract) throw new Error("Paste a full deployed contract address first. / 请先粘贴完整合约地址。")
    if (!window.ethereum) throw new Error("MetaMask not found. / 未发现 MetaMask。")
    if (!account) throw new Error("Connect wallet first. / 请先连接钱包。")
    return contractAddress.trim() as Address
  }

  async function readAdmin() {
    try {
      const address = validContract ? (contractAddress.trim() as Address) : assertReady()
      const result = await publicClient.readContract({ address, abi: ABI, functionName: "admin" })
      setAdmin(String(result))
      setStatus("Read admin successfully / admin 读取成功")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  async function selfVerify() {
    try {
      const address = assertReady()
      const walletClient = createWalletClient({ account, chain: fuji, transport: custom(window.ethereum) })
      const hash = await walletClient.sendTransaction({
        to: address,
        data: encodeFunctionData({ abi: ABI, functionName: "selfVerify", args: [normalizeBytes32(identityHash, "0x1111111111111111111111111111111111111111111111111111111111111111"), 2] }),
      })
      setTxHash(hash)
      setStatus("selfVerify sent. Wait a few seconds, then check permission. / selfVerify 已发送，稍后检查权限。")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  async function checkBrowsePermission() {
    try {
      const address = assertReady()
      const result = await publicClient.readContract({ address, abi: ABI, functionName: "canBrowsePublic", args: [account] })
      setCanBrowse(result ? "true / 可浏览公开去敏档案" : "false / 暂不可浏览")
      setStatus("Browse permission checked / 浏览权限已检查")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  async function checkCreatorPermission() {
    try {
      const address = assertReady()
      const result = await publicClient.readContract({ address, abi: ABI, functionName: "canUseCreatorTools", args: [account] })
      setCanCreate(result ? "true / 可用创作者工具" : "false / 暂不可用创作者工具")
      setStatus("Creator permission checked / 创作者权限已检查")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  async function registerProof() {
    try {
      const address = assertReady()
      const walletClient = createWalletClient({ account, chain: fuji, transport: custom(window.ethereum) })
      const hash = await walletClient.sendTransaction({
        to: address,
        data: encodeFunctionData({ abi: ABI, functionName: "registerCaseProof", args: [normalizeBytes32(sourceHash, "0x2222222222222222222222222222222222222222222222222222222222222222"), metadataURI, category, true] }),
      })
      setTxHash(hash)
      setStatus("registerCaseProof sent. Wait a few seconds, then read proof. / 存证交易已发送，稍后读取 proof。")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  async function readProof() {
    try {
      const address = validContract ? (contractAddress.trim() as Address) : assertReady()
      const result: any = await publicClient.readContract({ address, abi: ABI, functionName: "caseProofs", args: [BigInt(proofId || "1")] })
      setProof({ id: String(result[0]), sourceHash: String(result[1]), previousHash: String(result[2]), metadataURI: String(result[3]), category: String(result[4]), contributor: String(result[5]), timestamp: String(result[6]), desensitizedPublic: Boolean(result[7]) })
      setStatus("Proof read successfully / proof 读取成功")
    } catch (error: any) { setStatus(error.message || String(error)) }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-violet-500/40 bg-zinc-950 p-5 md:p-7">
        <h2 className="text-2xl font-black md:text-3xl">Contract Setup / 合约设置</h2>
        <label className="mt-6 block text-base font-black text-zinc-200">Fuji contract address / Fuji 合约地址</label>
        <input value={contractAddress} onChange={(event) => setContractAddress(event.target.value)} placeholder="0x..." className="mt-2 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-base font-semibold text-white outline-none focus:border-violet-400" />
        <p className="mt-2 text-sm font-semibold leading-6 text-zinc-400">Paste the latest Remix deployed address. You can also set NEXT_PUBLIC_COUNTER_ARCHIVE_FUJI_CONTRACT in Vercel later.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <ActionButton onClick={connectWallet}>1. Connect / 连接钱包</ActionButton>
          <ActionButton onClick={switchToFuji}>2. Switch Fuji / 切换 Fuji</ActionButton>
          <ActionButton onClick={readAdmin}>3. Read Admin / 读取管理员</ActionButton>
          <ActionButton onClick={selfVerify}>4. Self Verify / 自验证贡献者</ActionButton>
          <ActionButton onClick={checkBrowsePermission}>5. Can Browse / 检查浏览权限</ActionButton>
          <ActionButton onClick={registerProof}>6. Register Proof / 登记存证</ActionButton>
        </div>
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-4">
          <p className="text-base font-black text-zinc-200">Status / 状态</p>
          <p className="mt-2 break-words text-base font-semibold leading-7 text-zinc-300">{status}</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5 md:p-7">
          <h2 className="text-2xl font-black md:text-3xl">Current Wallet / 当前钱包</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3"><Info label="Account / 账户" value={shortAddress(account)} /><Info label="Chain ID / 链 ID" value={chainId ? String(chainId) : "unknown"} /><Info label="Admin / 管理员" value={shortAddress(admin)} /></div>
          <div className="mt-4 grid gap-4 md:grid-cols-2"><Info label="Public Browse / 公开去敏浏览" value={canBrowse} /><Info label="Creator Tools / 创作者工具" value={canCreate} /></div>
          <button onClick={checkCreatorPermission} className="mt-4 rounded-xl border border-zinc-700 px-4 py-3 text-base font-black hover:bg-zinc-900">Check Creator Permission / 检查创作者权限</button>
        </div>
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5 md:p-7">
          <h2 className="text-2xl font-black md:text-3xl">Register Case Proof / 登记案件哈希存证</h2>
          <label className="mt-5 block text-base font-black">sourceHash / 素材哈希</label>
          <input value={sourceHash} onChange={(event) => setSourceHash(event.target.value)} className="mt-2 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-base font-semibold text-white outline-none focus:border-violet-400" />
          <label className="mt-5 block text-base font-black">metadataURI / 元数据 URI</label>
          <input value={metadataURI} onChange={(event) => setMetadataURI(event.target.value)} className="mt-2 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-base font-semibold text-white outline-none focus:border-violet-400" />
          <label className="mt-5 block text-base font-black">category / 分类</label>
          <select value={category} onChange={(event) => setCategory(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-base font-black text-white outline-none focus:border-violet-400">
            {categoryOptions.map((item) => <option key={item.value} value={item.value}>{item.value} — {item.label}</option>)}
          </select>
          {txHash ? <a href={`https://testnet.snowtrace.io/tx/${txHash}`} target="_blank" rel="noreferrer" className="mt-5 block break-words rounded-xl border border-violet-500/50 bg-violet-500/10 px-4 py-3 text-base font-black text-violet-100 hover:bg-violet-500/20">Latest TX / 最新交易: {txHash}</a> : null}
        </div>
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5 md:p-7">
          <h2 className="text-2xl font-black md:text-3xl">Read Proof / 读取 Proof</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input value={proofId} onChange={(event) => setProofId(event.target.value)} className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-base font-black text-white outline-none focus:border-violet-400 sm:w-32" />
            <button onClick={readProof} className="rounded-xl border border-violet-500 bg-violet-500/15 px-5 py-3 text-base font-black text-violet-100 hover:bg-violet-500/25">Read caseProofs(id) / 读取</button>
          </div>
          {proof ? <pre className="mt-5 overflow-auto rounded-2xl border border-zinc-800 bg-black p-4 text-sm font-semibold leading-7 text-zinc-300">{JSON.stringify(proof, null, 2)}</pre> : null}
        </div>
      </div>
    </section>
  )
}

function ActionButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className="rounded-xl border border-violet-500/60 bg-violet-500/10 px-4 py-3 text-left text-base font-black text-violet-100 hover:bg-violet-500/20">{children}</button>
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl border border-zinc-800 bg-black p-4"><p className="text-sm font-black uppercase tracking-[0.15em] text-violet-300">{label}</p><p className="mt-2 break-words text-base font-black text-white">{value}</p></div>
}
