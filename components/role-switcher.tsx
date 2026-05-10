'use client'

import { MOCK_ACCOUNT_ID, ROLE_LABELS, type Role } from '@/lib/permissions'
import { useRoleState } from '@/components/app-providers'

const ROLES: Role[] = [
  'public_viewer',
  'wallet_user',
  'creator',
  'member_creator',
  'maintainer',
  'admin',
]

export function RoleSwitcher({ className }: { className?: string }) {
  const { role, setRole } = useRoleState()

  return (
    <div className={`flex flex-col gap-1 font-mono text-[10px] ${className ?? ''}`}>
      <label className="text-muted-foreground sr-only">Demo role</label>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="bg-input border border-border px-2 py-1 text-foreground max-w-[140px]"
        aria-label="Mock role switcher"
      >
        {ROLES.map((r) => (
          <option key={r} value={r}>
            {ROLE_LABELS[r]}
          </option>
        ))}
      </select>
      <span className="text-muted-foreground truncate" title={MOCK_ACCOUNT_ID}>
        {MOCK_ACCOUNT_ID}
      </span>
    </div>
  )
}
