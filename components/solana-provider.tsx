"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { useToast } from "@/components/toast-host"
import {
  bytesToHex,
  getBalance,
  getClusterConfig,
  getInjectedSolanaProvider,
  requestAirdrop as requestClusterAirdrop,
  SOLANA_CLUSTER_OPTIONS,
  sha256Hex,
  shortenAddress,
  type SolanaCluster,
  type SolanaProvider,
} from "@/lib/solana-rpc"

type SyncRecord = {
  walletAddress: string
  signedMessage: string
  signatureHex: string
  identityHash: string
  syncedAt: string
}

export type BalanceScanResult = {
  cluster: SolanaCluster
  label: string
  endpoint: string
  balance: number | null
  error?: string
}

type SolanaContextValue = {
  provider: SolanaProvider | null
  walletAddress: string
  shortAddress: string
  connected: boolean
  signerReady: boolean
  balance: number | null
  cluster: SolanaCluster
  clusterLabel: string
  clusterLabelZh: string
  rpcEndpoint: string
  customRpcEndpoint: string
  balanceScan: BalanceScanResult[]
  balanceScanLoading: boolean
  syncRecord: SyncRecord | null
  setCluster: (cluster: SolanaCluster) => void
  setCustomRpcEndpoint: (endpoint: string) => void
  useManualAddress: (address: string) => Promise<void>
  connectWallet: () => Promise<void>
  disconnectWallet: () => Promise<void>
  refreshBalance: () => Promise<void>
  scanBalances: () => Promise<void>
  requestAirdrop: () => Promise<void>
  signAndSyncIdentity: () => Promise<void>
}

const SolanaContext = createContext<SolanaContextValue | null>(null)

export function SolanaAppProvider({ children }: { children: React.ReactNode }) {
  const [provider, setProvider] = useState<SolanaProvider | null>(null)
  const [walletAddress, setWalletAddress] = useState("")
  const [balance, setBalance] = useState<number | null>(null)
  const [cluster, setClusterState] = useState<SolanaCluster>("devnet")
  const [customRpcEndpoint, setCustomRpcEndpointState] = useState("")
  const [balanceScan, setBalanceScan] = useState<BalanceScanResult[]>([])
  const [balanceScanLoading, setBalanceScanLoading] = useState(false)
  const [syncRecord, setSyncRecord] = useState<SyncRecord | null>(null)
  const { pushToast } = useToast()

  const connected = Boolean(walletAddress)
  const signerReady = Boolean(walletAddress && provider?.signMessage)
  const shortAddress = walletAddress ? shortenAddress(walletAddress) : ""
  const clusterConfig = getClusterConfig(cluster)
  const rpcEndpoint = cluster === "custom" && customRpcEndpoint.trim() ? customRpcEndpoint.trim() : clusterConfig.endpoint
  const clusterLabel = cluster === "custom" ? "Custom RPC" : clusterConfig.label
  const clusterLabelZh = cluster === "custom" ? "自定义 RPC" : clusterConfig.labelZh

  const refreshBalanceForAddress = useCallback(
    async (address: string) => {
      const nextBalance = await getBalance(rpcEndpoint, address)
      setBalance(nextBalance)
      return nextBalance
    },
    [rpcEndpoint],
  )

  const connectWallet = useCallback(async () => {
    try {
      const nextProvider = getInjectedSolanaProvider()
      if (!nextProvider) {
        pushToast({
          tone: "error",
          title: "No Solana wallet found",
          body: "Install Phantom or Solflare, then refresh this page.",
        })
        return
      }

      const response = await nextProvider.connect()
      const nextAddress = response.publicKey.toString()
      setProvider(nextProvider)
      setWalletAddress(nextAddress)
      const nextBalance = await refreshBalanceForAddress(nextAddress)
      pushToast({
        tone: "success",
        title: "Wallet connected",
        body: `${shortenAddress(nextAddress)} on Solana ${clusterLabel}. Balance: ${nextBalance.toFixed(4)} SOL.`,
      })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Wallet connection failed",
        body: error instanceof Error ? error.message : "The wallet rejected or failed the connection.",
      })
    }
  }, [pushToast, refreshBalanceForAddress])

  const useManualAddress = useCallback(
    async (address: string) => {
      const trimmed = address.trim()
      if (!trimmed) {
        pushToast({ tone: "error", title: "Paste a public wallet address first" })
        return
      }

      try {
        setWalletAddress(trimmed)
        setProvider(null)
        const nextBalance = await refreshBalanceForAddress(trimmed)
        pushToast({
          tone: "success",
          title: "Public address loaded",
          body: `${shortenAddress(trimmed)} ${clusterLabel} balance: ${nextBalance.toFixed(4)} SOL. This is read-only; message signing still needs Phantom connection.`,
        })
      } catch (error) {
        setWalletAddress(trimmed)
        setBalance(null)
        pushToast({
          tone: "error",
          title: "Address loaded, balance failed",
          body: error instanceof Error ? error.message : "Solana DevNet did not return a balance for this address.",
        })
      }
    },
    [pushToast, refreshBalanceForAddress],
  )

  const disconnectWallet = useCallback(async () => {
    try {
      await provider?.disconnect?.()
      setProvider(getInjectedSolanaProvider())
      setWalletAddress("")
      setBalance(null)
      pushToast({ tone: "info", title: "Wallet disconnected" })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Disconnect failed",
        body: error instanceof Error ? error.message : "Could not disconnect wallet.",
      })
    }
  }, [provider, pushToast])

  const refreshBalance = useCallback(async () => {
    if (!walletAddress) {
      pushToast({ tone: "error", title: "Connect wallet first" })
      return
    }
    try {
      const nextBalance = await refreshBalanceForAddress(walletAddress)
      pushToast({
        tone: "success",
        title: "Balance refreshed",
        body: `${nextBalance.toFixed(4)} SOL on ${clusterLabel}.`,
      })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Balance refresh failed",
        body: error instanceof Error ? error.message : "Solana RPC did not return a balance.",
      })
    }
  }, [pushToast, refreshBalanceForAddress, walletAddress])

  const scanBalances = useCallback(async () => {
    if (!walletAddress) {
      pushToast({
        tone: "error",
        title: "Connect wallet or load address first",
        body: "先连接钱包或载入公开地址。",
      })
      return
    }

    setBalanceScanLoading(true)
    const results = await Promise.all(
      SOLANA_CLUSTER_OPTIONS.map(async (clusterId) => {
        const config = getClusterConfig(clusterId)
        try {
          const nextBalance = await getBalance(config.endpoint, walletAddress)
          return {
            cluster: clusterId,
            label: `${config.label} / ${config.labelZh}`,
            endpoint: config.endpoint,
            balance: nextBalance,
          } satisfies BalanceScanResult
        } catch (error) {
          return {
            cluster: clusterId,
            label: `${config.label} / ${config.labelZh}`,
            endpoint: config.endpoint,
            balance: null,
            error: error instanceof Error ? error.message : "Balance scan failed",
          } satisfies BalanceScanResult
        }
      }),
    )

    setBalanceScan(results)
    setBalanceScanLoading(false)
    const best = results.find((item) => item.balance !== null && item.balance > 0)
    if (best) {
      setClusterState(best.cluster)
      setBalance(best.balance)
      pushToast({
        tone: "success",
        title: "Balance found",
        body: `${best.balance.toFixed(4)} SOL found on ${best.label}. The app switched to that cluster.`,
      })
      return
    }

    pushToast({
      tone: "error",
      title: "No positive balance found",
      body: "Scanned DevNet, TestNet, and Mainnet Beta. If Phantom still shows 5 SOL, confirm that account address and network match this site.",
    })
  }, [pushToast, walletAddress])

  const requestAirdrop = useCallback(async () => {
    if (!walletAddress) {
      pushToast({ tone: "error", title: "Connect wallet first" })
      return
    }
    try {
      if (cluster === "mainnet-beta") {
        pushToast({
          tone: "error",
          title: "Airdrop disabled",
          body: "Mainnet has no faucet. Switch to DevNet/TestNet or use Phantom test mode.",
        })
        return
      }
      const signature = await requestClusterAirdrop(rpcEndpoint, walletAddress, 1)
      pushToast({
        tone: "success",
        title: "Airdrop requested",
        body: `${clusterLabel} tx: ${shortenAddress(signature)}. Refresh balance in a few seconds.`,
      })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Airdrop failed",
        body:
          error instanceof Error
            ? error.message
            : "The public faucet may be rate-limited. Your existing test SOL may still show after cluster/RPC match.",
      })
    }
  }, [cluster, clusterLabel, pushToast, rpcEndpoint, walletAddress])

  const signAndSyncIdentity = useCallback(async () => {
    if (!walletAddress || !provider) {
      pushToast({
        tone: "error",
        title: "Connect Phantom signer first",
        body: "A pasted public address can query balance, but it cannot sign. Click Connect wallet in Phantom on the same cluster.",
      })
      return
    }
    if (!provider.signMessage) {
      pushToast({
        tone: "error",
        title: "Wallet cannot sign messages",
        body: "Try Phantom or Solflare with message signing enabled.",
      })
      return
    }

    try {
      const signedMessage = `CounterArchive identity sync\nwallet=${walletAddress}\nnetwork=solana-${clusterLabel}\nrpc=${rpcEndpoint}\ntime=${new Date().toISOString()}`
      const encoded = new TextEncoder().encode(signedMessage)
      const result = await provider.signMessage(encoded, "utf8")
      const signatureHex = bytesToHex(result.signature)
      const identityHash = await sha256Hex(`${walletAddress}:${signatureHex}`)
      const record: SyncRecord = {
        walletAddress,
        signedMessage,
        signatureHex,
        identityHash,
        syncedAt: new Date().toISOString(),
      }
      setSyncRecord(record)
      window.localStorage.setItem("counterarchive_solana_identity_sync", JSON.stringify(record))
      pushToast({
        tone: "success",
        title: "Identity synced locally",
        body: `Identity hash ${identityHash.slice(0, 12)}... is ready for the Anchor profile step.`,
      })
    } catch (error) {
      pushToast({
        tone: "error",
        title: "Signature failed",
        body: error instanceof Error ? error.message : "The wallet rejected the signature.",
      })
    }
  }, [clusterLabel, provider, pushToast, rpcEndpoint, walletAddress])

  const setCluster = useCallback(
    (nextCluster: SolanaCluster) => {
      setClusterState(nextCluster)
      setBalance(null)
      pushToast({
        tone: "info",
        title: "Solana cluster changed",
        body: `Now checking ${nextCluster === "custom" ? "Custom RPC" : getClusterConfig(nextCluster).label}. Refresh balance after Phantom is on the same test network.`,
      })
    },
    [pushToast],
  )

  const setCustomRpcEndpoint = useCallback((endpoint: string) => {
    setCustomRpcEndpointState(endpoint)
    setBalance(null)
  }, [])

  useEffect(() => {
    const nextProvider = getInjectedSolanaProvider()
    setProvider(nextProvider)

    try {
      const saved = window.localStorage.getItem("counterarchive_solana_identity_sync")
      if (saved) setSyncRecord(JSON.parse(saved) as SyncRecord)
    } catch {
      /* ignore broken local storage data */
    }
  }, [])

  const value = useMemo(
    () => ({
      provider,
      walletAddress,
      shortAddress,
      connected,
      balance,
      syncRecord,
      signerReady,
      cluster,
      clusterLabel,
      clusterLabelZh,
      rpcEndpoint,
      customRpcEndpoint,
      balanceScan,
      balanceScanLoading,
      setCluster,
      setCustomRpcEndpoint,
      useManualAddress,
      connectWallet,
      disconnectWallet,
      refreshBalance,
      scanBalances,
      requestAirdrop,
      signAndSyncIdentity,
    }),
    [
      balance,
      balanceScan,
      balanceScanLoading,
      connectWallet,
      connected,
      cluster,
      clusterLabel,
      clusterLabelZh,
      customRpcEndpoint,
      disconnectWallet,
      provider,
      refreshBalance,
      requestAirdrop,
      rpcEndpoint,
      scanBalances,
      setCluster,
      setCustomRpcEndpoint,
      shortAddress,
      signerReady,
      signAndSyncIdentity,
      syncRecord,
      useManualAddress,
      walletAddress,
    ],
  )

  return <SolanaContext.Provider value={value}>{children}</SolanaContext.Provider>
}

export function useSolanaWallet() {
  const context = useContext(SolanaContext)
  if (!context) throw new Error("useSolanaWallet must be used inside SolanaAppProvider")
  return context
}
