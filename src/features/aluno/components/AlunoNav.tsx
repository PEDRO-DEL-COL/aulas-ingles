import { BookOpen, CalendarDays, History, House, Wallet } from 'lucide-react'

import { AreaNav, type AreaNavItem } from '@/components/app/AreaNav'

// Cinco itens; "Perfil" fica no cabeçalho (ícone ao lado do "Sair").
const items: AreaNavItem[] = [
  { to: '/app/aluno', label: 'Início', end: true, icon: House },
  { to: '/app/aluno/agenda', label: 'Agenda', icon: CalendarDays },
  { to: '/app/aluno/historico', label: 'Histórico', shortLabel: 'Aulas', icon: History },
  {
    to: '/app/aluno/materiais',
    label: 'Materiais',
    shortLabel: 'Material',
    icon: BookOpen,
  },
  {
    to: '/app/aluno/financeiro',
    label: 'Financeiro',
    shortLabel: 'Contas',
    icon: Wallet,
  },
]

export function AlunoNav() {
  return <AreaNav items={items} />
}
