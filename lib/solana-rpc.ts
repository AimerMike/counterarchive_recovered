export type SolanaProvider = {
  isPhantom?: boolean
  isSolflare?: boolean
  publicKey?: { toString(): string }
  connect(args?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: { toString(): string } }>
  disconnect?(): Promise<void>
  signMessage?(message: Uint8Array, display?: "utf8" | "hex"): Promise<{ signature: Uint8Array }>
}

export type RpcResult<T> = {
  jsonrpc: "2.0"
  id: string
  result?: T
  error?: {
    code: number
    message: string
  }
}

export type SolanaCluster = "devnet" | "testnet" | "mainnet-beta" | "custom"

export type SolanaClusterConfig = {
  id: Exclude<SolanaCluster, "custom">
  label: string
  labelZh: string
  endpoint: string
  faucetEnabled: boolean
}

export const SOLANA_CLUSTERS: SolanaClusterConfig[] = [
  {
    id: "devnet",
    label: "DevNet",
    labelZh: "开发网",
    endpoint: "https://api.devnet.solana.com",
    faucetEnabled: true,
  },
  {
    id: "testnet",
    label: "TestNet",
    labelZh: "测试网",
    endpoint: "https://api.testnet.solana.com",
    faucetEnabled: true,
  },
  {
    id: "mainnet-beta",
    label: "Mainnet Beta",
    labelZh: "主网",
    endpoint: "https://api.mainnet-beta.solana.com",
    faucetEnabled: false,
  },
]

export const SOLANA_DEVNET_RPC = SOLANA_CLUSTERS[0].endpoint

export const SOLANA_CLUSTER_OPTIONS: SolanaCluster[] = ["devnet", "testnet", "mainnet-beta"]

export function getClusterConfig(cluster: SolanaCluster) {
  return SOLANA_CLUSTERS.find((item) => item.id === cluster) ?? SOLANA_CLUSTERS[0]
}

export function getInjectedSolanaProvider(): SolanaProvider | null {
  if (typeof window === "undefined") return null
  const maybeWindow = window as typeof window & {
    solana?: SolanaProvider
    solflare?: SolanaProvider
    phantom?: {
      solana?: SolanaProvider
    }
  }

  return maybeWindow.phantom?.solana ?? maybeWindow.solana ?? maybeWindow.solflare ?? null
}

export function shortenAddress(address: string) {
  if (address.length <= 12) return address
  return `${address.slice(0, 4)}...${address.slice(-4)}`
}

export function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
}

export async function solanaRpc<T>(endpoint: string, method: string, params: unknown[] = []): Promise<T> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: `counterarchive-${Date.now()}`,
      method,
      params,
    }),
  })

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Solana public RPC/faucet is rate-limited (HTTP 429). Your wallet can still be valid; wait, switch cluster/RPC, or use Phantom's faucet.")
    }
    throw new Error(`Solana RPC HTTP ${response.status}`)
  }

  const payload = (await response.json()) as RpcResult<T>
  if (payload.error) {
    throw new Error(payload.error.message)
  }

  if (payload.result === undefined) {
    throw new Error(`Solana RPC ${method} returned no result`)
  }

  return payload.result
}

export async function getBalance(endpoint: string, publicKey: string) {
  const result = await solanaRpc<{ value: number }>(endpoint, "getBalance", [publicKey, { commitment: "confirmed" }])
  return result.value / 1_000_000_000
}

export async function requestAirdrop(endpoint: string, publicKey: string, sol = 1) {
  return solanaRpc<string>(endpoint, "requestAirdrop", [publicKey, Math.round(sol * 1_000_000_000)])
}

export async function confirmSignature(endpoint: string, signature: string) {
  return solanaRpc<{ value: Array<{ confirmationStatus: string | null; err: unknown }> }>(endpoint, "getSignatureStatuses", [
    [signature],
    { searchTransactionHistory: true },
  ])
}

export async function getAccountInfo(endpoint: string, publicKey: string) {
  return solanaRpc<{ value: unknown | null }>(endpoint, "getAccountInfo", [publicKey, { encoding: "base64", commitment: "confirmed" }])
}

export async function getProgramAccounts(endpoint: string, programId: string) {
  return solanaRpc<Array<{ pubkey: string; account: unknown }>>(endpoint, "getProgramAccounts", [
    programId,
    { encoding: "base64", commitment: "confirmed" },
  ])
}

export async function sha256Hex(input: string) {
  const data = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest("SHA-256", data)
  return bytesToHex(new Uint8Array(digest))
}
