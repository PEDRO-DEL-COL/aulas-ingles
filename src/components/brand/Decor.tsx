import type { CSSProperties } from 'react'

import { Globe } from './Globe'
import { PLANE_D } from './paths'

type Props = { className?: string; style?: CSSProperties }

/** Formas decorativas: sempre aria-hidden, sem interação. Cores via classes (text-*). */

/** Silhueta de avião, apontando para a direita. */
export function PlaneIcon({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-13 -10 26 20"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path d={PLANE_D} />
    </svg>
  )
}

/** Globo + rota pontilhada animada + avião alinhado à tangente do fim da rota, para o hero. */
export function HeroRoute({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 420 360" className={className}>
      <g className="float-slow">
        <Globe cx={190} cy={200} r={120} />
      </g>
      <path
        className="route-dash"
        d="M120 300 C 200 330, 270 150, 362 70"
        fill="none"
        stroke="#E76F51"
        strokeWidth="4"
      />
      <path
        d={PLANE_D}
        fill="#0D3B66"
        transform="translate(364 68) rotate(-41) scale(2.3)"
      />
    </svg>
  )
}

/** Rota curva pontilhada com avião no fim, para fundos escuros (CTA final). */
export function RouteArc({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 400 120" className={className}>
      <path
        className="route-dash"
        d="M6 110 C 90 20, 240 8, 350 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d={PLANE_D}
        fill="currentColor"
        transform="translate(356 39) rotate(16) scale(1.7)"
      />
    </svg>
  )
}

/** Avião com rota pontilhada, discreto, para telas "Em breve". */
export function TravelHint({ className }: Props) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 40" className={className}>
      <path
        d="M4 34 C 30 34, 56 8, 100 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.1 6"
      />
      <path
        d={PLANE_D}
        fill="currentColor"
        transform="translate(106 12) rotate(-2) scale(0.9)"
      />
    </svg>
  )
}

/** Carimbo postal circular (decorativo). */
export function Postmark({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 80 80"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="40" cy="40" r="30" />
      <circle cx="40" cy="40" r="22" strokeDasharray="2 4" strokeLinecap="round" />
      <path d="M2 30q8-6 16 0t16 0t16 0t16 0M2 44q8-6 16 0t16 0t16 0t16 0" />
    </svg>
  )
}

/** Selo postal: quadradinho de borda tracejada com avião. Decorativo. */
export function Stamp({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-12 place-items-center rounded-[3px] border-2 border-dashed border-gold bg-gold-soft text-primary ${className ?? ''}`}
    >
      <PlaneIcon className="size-6 -rotate-12" />
    </span>
  )
}
