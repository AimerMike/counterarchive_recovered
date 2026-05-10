import { PageShell, SectionHeader } from "@/components/site-nav"
import { SolanaWalletPanel } from "@/components/solana-wallet-panel"

export default function WalletPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <SectionHeader
          eyebrow="Wallet / 钱包"
          title="Solana wallet, balance scan, and proof draft."
          body="Connect Phantom, scan DevNet/TestNet/Mainnet balances, sign identity sync, and prepare proof hash data for a deployed Anchor program."
        />
        <SolanaWalletPanel />
      </section>
    </PageShell>
  )
}
