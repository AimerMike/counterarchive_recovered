import type { Metadata, Viewport } from "next"
import { SolanaAppProvider } from "@/components/solana-provider"
import { ToastProvider } from "@/components/toast-host"
import "./globals.css"

export const metadata: Metadata = {
  title: "CounterArchive | Encrypted Counter-Memory Network",
  description:
    "A black-purple crypto-native counter-archive for women creators, encrypted event records, and semantic transformation.",
}

export const viewport: Viewport = {
  themeColor: "#05030a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ToastProvider>
          <SolanaAppProvider>{children}</SolanaAppProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
