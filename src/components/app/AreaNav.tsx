import type { ComponentType } from 'react'
import { NavLink } from 'react-router'

import { cn } from '@/lib/utils'

export type AreaNavItem = {
  to: string
  label: string
  /** Rótulo curto só da barra inferior do celular (cabe em 320px sem truncar). */
  shortLabel?: string
  end?: boolean
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
}

/**
 * Navegação de uma área logada: barra fixa embaixo no celular, horizontal sob o
 * cabeçalho a partir de md e em paisagem baixa (`short:`).
 */
export function AreaNav({ items }: { items: readonly AreaNavItem[] }) {
  return (
    <ul className="flex items-stretch justify-between gap-1 md:justify-start md:gap-2 short:justify-start short:gap-2">
      {items.map(({ to, label, shortLabel, end, icon: Icon }) => (
        <li key={to} className="min-w-0 flex-1 md:flex-none short:flex-none">
          <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 md:flex-row md:gap-2 md:px-3 md:text-sm short:flex-row short:gap-2 short:px-3 short:text-sm',
                isActive && 'bg-lavender text-primary',
              )
            }
          >
            <Icon aria-hidden={true} className="size-5 shrink-0" />
            <span className="md:hidden short:hidden">{shortLabel ?? label}</span>
            <span className="hidden md:inline short:inline">{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}
