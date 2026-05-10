'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { Locale } from '@/lib/i18n'
import type { Role } from '@/lib/permissions'

const ROLES: Role[] = [
  'public_viewer',
  'wallet_user',
  'creator',
  'member_creator',
  'maintainer',
  'admin',
]

type LocaleCtx = {
  locale: Locale
  setLocale: (l: Locale) => void
}

type RoleCtx = {
  role: Role
  setRole: (r: Role) => void
}

const LocaleContext = createContext<LocaleCtx | null>(null)
const RoleContext = createContext<RoleCtx | null>(null)

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')
  const [role, setRoleState] = useState<Role>('creator')

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('ca_locale', l)
      } catch {
        /* ignore */
      }
    }
  }, [])

  const setRole = useCallback((r: Role) => {
    setRoleState(r)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('ca_role', r)
      } catch {
        /* ignore */
      }
    }
  }, [])

  useEffect(() => {
    try {
      const l = window.localStorage.getItem('ca_locale')
      if (l === 'zh' || l === 'en') setLocaleState(l)
      const r = window.localStorage.getItem('ca_role')
      if (r && ROLES.includes(r as Role)) setRoleState(r as Role)
    } catch {
      /* ignore */
    }
  }, [])

  const localeValue = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  const roleValue = useMemo(() => ({ role, setRole }), [role, setRole])

  return (
    <LocaleContext.Provider value={localeValue}>
      <RoleContext.Provider value={roleValue}>{children}</RoleContext.Provider>
    </LocaleContext.Provider>
  )
}

export function useLocaleState() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocaleState requires AppProviders')
  return ctx
}

export function useRoleState() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRoleState requires AppProviders')
  return ctx
}
