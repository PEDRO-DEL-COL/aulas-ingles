import { Ellipsis, KeyRound, Scale, Tags, UsersRound } from 'lucide-react'

import { AreaNav, type AreaNavItem } from '@/components/app/AreaNav'

const items: AreaNavItem[] = [
  {
    to: '/app/admin/usuarios',
    label: 'Usuários',
    shortLabel: 'Acessos',
    icon: UsersRound,
  },
  { to: '/app/admin/planos', label: 'Planos', icon: Tags },
  { to: '/app/admin/politicas', label: 'Políticas', shortLabel: 'Regras', icon: Scale },
  {
    to: '/app/admin/configuracoes',
    label: 'Pix e contato',
    shortLabel: 'Pix',
    icon: KeyRound,
  },
  { to: '/app/admin/mais', label: 'Mais', icon: Ellipsis },
]

export function AdminNav() {
  return <AreaNav items={items} />
}
