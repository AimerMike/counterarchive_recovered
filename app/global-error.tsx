"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#05030a] p-6 text-white">
        <main className="mx-auto grid min-h-screen max-w-2xl place-items-center">
          <section className="border border-violet-300/20 bg-zinc-950 p-6">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-violet-300">CounterArchive recovered error boundary</p>
            <h1 className="mt-4 text-3xl font-black">The app caught an error.</h1>
            <p className="mt-3 text-sm font-semibold leading-6 text-zinc-400">{error.message}</p>
            <button type="button" onClick={reset} className="mt-5 bg-violet-500 px-5 py-3 text-sm font-black text-white">
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  )
}
