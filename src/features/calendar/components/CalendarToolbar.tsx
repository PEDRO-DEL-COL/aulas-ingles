import { useEffect, useState } from 'react'
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  PartyPopper,
  Plus,
  Plane,
  RefreshCw,
  Settings2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

import { CALENDAR_VIEWS, periodTitle, type CalendarView } from '../calendarUi'
import { MONTH_DETAIL_MODES, type MonthDetailMode } from '../monthDetail'

const PERIOD_WORD: Record<CalendarView, string> = {
  mes: 'mês',
  semana: 'semana',
  dia: 'dia',
}

const COMPACT_QUERY = '(max-width: 767px), (max-height: 500px)'

/** Celular (<md) ou paisagem baixa: toolbar compacta com o menu "Mais ações". */
function useCompact(): boolean {
  const [compact, setCompact] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia(COMPACT_QUERY).matches,
  )
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mql = window.matchMedia(COMPACT_QUERY)
    const on = () => setCompact(mql.matches)
    on()
    mql.addEventListener('change', on)
    return () => mql.removeEventListener('change', on)
  }, [])
  return compact
}

const SEGMENT_BASE =
  'inline-flex cursor-pointer items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors peer-checked:bg-card peer-checked:text-primary peer-checked:shadow-xs peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/60'

export function CalendarToolbar({
  view,
  date,
  refreshing,
  onView,
  onToday,
  onShift,
  onDate,
  onPattern,
  onHolidays,
  onVacation,
  onGenerate,
  onNewLesson,
  monthDetail,
  onMonthDetail,
}: {
  /** Controle Minimalista/Detalhada: só aparece na visão Mês. */
  monthDetail?: MonthDetailMode
  onMonthDetail?: (mode: MonthDetailMode) => void
  view: CalendarView
  date: string
  refreshing: boolean
  onView: (v: CalendarView) => void
  onToday: () => void
  onShift: (dir: 1 | -1) => void
  onDate: (key: string) => void
  onPattern: () => void
  onHolidays: () => void
  onVacation: () => void
  onGenerate: () => void
  onNewLesson: () => void
}) {
  const compact = useCompact()
  const [moreOpen, setMoreOpen] = useState(false)
  const choose = (fn: () => void) => () => {
    setMoreOpen(false)
    fn()
  }
  const segH = compact ? 'h-10' : 'h-8'
  const arrow = compact ? 'size-10' : 'size-9'
  const showDetail = view === 'mes' && monthDetail && onMonthDetail

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto min-w-0 text-xl font-bold first-letter:uppercase sm:text-2xl">
          <span className="sr-only">Calendário: </span>
          {periodTitle(view, date)}
          {refreshing ? (
            <RefreshCw
              aria-hidden="true"
              className="ml-2 inline size-4 animate-spin text-muted-foreground"
            />
          ) : null}
          {refreshing ? <span className="sr-only">Atualizando…</span> : null}
        </h1>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            className={compact ? 'h-10 px-4' : undefined}
            onClick={onToday}
          >
            Hoje
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={arrow}
            aria-label={`Anterior (${PERIOD_WORD[view]})`}
            onClick={() => onShift(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={arrow}
            aria-label={`Próximo (${PERIOD_WORD[view]})`}
            onClick={() => onShift(1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <fieldset className="inline-flex rounded-lg border bg-muted/50 p-0.5">
          <legend className="sr-only">Visão do calendário</legend>
          {CALENDAR_VIEWS.map((v) => (
            <label key={v.value} className="relative">
              <input
                type="radio"
                name="visao"
                value={v.value}
                checked={view === v.value}
                onChange={() => onView(v.value)}
                className="peer sr-only"
              />
              <span className={cn(SEGMENT_BASE, segH)}>{v.label}</span>
            </label>
          ))}
        </fieldset>
        {!compact && showDetail ? (
          <fieldset
            role="radiogroup"
            className="inline-flex rounded-lg border bg-muted/50 p-0.5"
          >
            <legend className="sr-only">Detalhe do mês</legend>
            {MONTH_DETAIL_MODES.map((m) => (
              <label key={m.value} className="relative">
                <input
                  type="radio"
                  name="detalhe-mes"
                  value={m.value}
                  checked={monthDetail === m.value}
                  onChange={() => onMonthDetail(m.value)}
                  className="peer sr-only"
                />
                <span className={cn(SEGMENT_BASE, segH)}>{m.label}</span>
              </label>
            ))}
          </fieldset>
        ) : null}
        {!compact ? (
          <label className="flex items-center gap-1.5 text-sm">
            <span className="sr-only sm:not-sr-only sm:text-muted-foreground">
              Ir para
            </span>
            <input
              type="date"
              value={date}
              aria-label="Ir para a data"
              onChange={(e) => {
                if (e.target.value) onDate(e.target.value)
              }}
              className="h-9 rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </label>
        ) : (
          <div className="ml-auto flex items-center gap-2">
            <Button className="h-10" size="sm" onClick={onNewLesson}>
              <Plus aria-hidden="true" />
              Nova aula
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-10"
              aria-haspopup="dialog"
              onClick={() => setMoreOpen(true)}
            >
              <Settings2 aria-hidden="true" />
              Mais ações
            </Button>
          </div>
        )}
      </div>

      {!compact ? (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={onNewLesson}>
            <Plus aria-hidden="true" />
            Nova aula
          </Button>
          <Button variant="secondary" size="sm" onClick={onPattern}>
            <CalendarClock aria-hidden="true" />
            Horário padrão
          </Button>
          <Button variant="secondary" size="sm" onClick={onHolidays}>
            <PartyPopper aria-hidden="true" />
            Feriados
          </Button>
          <Button variant="secondary" size="sm" onClick={onVacation}>
            <Plane aria-hidden="true" />
            Férias
          </Button>
          <Button variant="secondary" size="sm" onClick={onGenerate}>
            <RefreshCw aria-hidden="true" />
            Gerar aulas
          </Button>
        </div>
      ) : (
        <Dialog open={moreOpen} onClose={() => setMoreOpen(false)} title="Mais ações">
          <div className="flex flex-col gap-2">
            <Button
              variant="secondary"
              className="h-11 justify-start"
              onClick={choose(onPattern)}
            >
              <CalendarClock aria-hidden="true" />
              Horário padrão
            </Button>
            <Button
              variant="secondary"
              className="h-11 justify-start"
              onClick={choose(onHolidays)}
            >
              <PartyPopper aria-hidden="true" />
              Feriados
            </Button>
            <Button
              variant="secondary"
              className="h-11 justify-start"
              onClick={choose(onVacation)}
            >
              <Plane aria-hidden="true" />
              Férias
            </Button>
            <Button
              variant="secondary"
              className="h-11 justify-start"
              onClick={choose(onGenerate)}
            >
              <RefreshCw aria-hidden="true" />
              Gerar aulas
            </Button>
            <label className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Ir para</span>
              <input
                type="date"
                value={date}
                aria-label="Ir para a data"
                onChange={(e) => {
                  if (e.target.value) {
                    setMoreOpen(false)
                    onDate(e.target.value)
                  }
                }}
                className="h-11 rounded-md border border-input bg-background px-2 text-sm"
              />
            </label>
            {showDetail ? (
              <fieldset role="radiogroup" className="flex flex-col gap-2">
                <legend className="sr-only">Detalhe do mês</legend>
                <span aria-hidden="true" className="text-sm text-muted-foreground">
                  Detalhe do mês
                </span>
                <div className="grid w-full grid-cols-2 rounded-lg border bg-muted/50 p-0.5">
                  {MONTH_DETAIL_MODES.map((m) => (
                    <label key={m.value} className="relative min-w-0">
                      <input
                        type="radio"
                        name="detalhe-mes-menu"
                        value={m.value}
                        checked={monthDetail === m.value}
                        onChange={() => onMonthDetail(m.value)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          SEGMENT_BASE,
                          'h-10 w-full justify-center px-2 text-center',
                        )}
                      >
                        {m.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <Button variant="outline" className="h-11" onClick={() => setMoreOpen(false)}>
              Fechar
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  )
}
