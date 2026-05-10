'use client'

import { cn } from '@/lib/utils'
import type { Locale } from '@/lib/i18n'
import { useLocaleState } from '@/components/app-providers'

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocaleState()

  const chip = (code: Locale, label: string) => (
    <button
      type="button"
      onClick={() => setLocale(code)}
      className={cn(
        'px-2 py-1 font-mono text-[10px] border transition-colors',
        locale === code
          ? 'border-accent bg-accent text-accent-foreground'
          : 'border-border text-muted-foreground hover:text-foreground'
      )}
    >
      {label}
    </button>
  )

  return (
    <div className={cn('flex items-center gap-1', className)} role="group" aria-label="Language">
      {chip('en', 'EN')}
      {chip('zh', 'ZH')}
    </div>
  )
}
