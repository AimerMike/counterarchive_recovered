"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

type ToastTone = "success" | "error" | "info"

type Toast = {
  id: number
  tone: ToastTone
  title: string
  body?: string
}

type ToastContextValue = {
  pushToast: (toast: Omit<Toast, "id">) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const pushToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random()
    setToasts((items) => [...items, { ...toast, id }])
    window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== id))
    }, 5200)
  }, [])

  const value = useMemo(() => ({ pushToast }), [pushToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 grid w-[min(92vw,380px)] gap-3">
        {toasts.map((toast) => (
          <div key={toast.id} className={`border p-4 shadow-2xl backdrop-blur ${toneClassName(toast.tone)}`}>
            <p className="text-sm font-black uppercase tracking-[0.18em]">{toast.tone}</p>
            <h2 className="mt-1 text-lg font-black">{toast.title}</h2>
            {toast.body ? <p className="mt-2 text-sm font-semibold leading-6 opacity-85">{toast.body}</p> : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error("useToast must be used inside ToastProvider")
  return context
}

function toneClassName(tone: ToastTone) {
  if (tone === "success") return "border-emerald-300/40 bg-emerald-950/90 text-emerald-50"
  if (tone === "error") return "border-red-300/40 bg-red-950/90 text-red-50"
  return "border-cyan-300/40 bg-cyan-950/90 text-cyan-50"
}
