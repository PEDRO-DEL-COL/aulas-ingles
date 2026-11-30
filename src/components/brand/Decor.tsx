import type { CSSProperties } from 'react'

type Props = { className?: string; style?: CSSProperties }

/** Formas decorativas: sempre aria-hidden, sem interação. Cores via classes (text-*). */

export function Cloud({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 64"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path d="M30 56a22 22 0 0 1-3-43.800A28 28 0 0 1 80 14a20 20 0 0 1 12 38.500 14 14 0 0 1-4 3.500z" />
    </svg>
  )
}

/** @deprecated estrelas saíram da identidade; mantido só por telas antigas. */
export function Star({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 32 32"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path d="M16 2c1.200 7.500 4.500 11.800 14 14-9.500 2.200-12.800 6.500-14 14C14.800 22.500 11.500 18.200 2 16c9.500-2.200 12.800-6.500 14-14z" />
    </svg>
  )
}

export function Blob({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 200"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path
        d="M44 -54C56 -40 64 -20 61 -2C58 16 44 32 28 46C12 60 -6 72 -26 68C-46 64 -68 44 -72 22C-76 0 -62 -24 -46 -42C-30 -60 -12 -72 6 -72C24 -72 32 -68 44 -54Z"
        transform="translate(100 100) scale(1.350)"
      />
    </svg>
  )
}

/** Onda suave para separar seções. `className` define a cor (text-*) da área abaixo da curva. */
export function Wave({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={className}
      fill="currentColor"
    >
      <path d="M0 40C180 80 360 80 540 48C720 16 900 0 1080 24C1260 48 1350 56 1440 40V80H0Z" />
    </svg>
  )
}

const PLANE_D = 'M-11 -7 L12 0 L-11 7 L-6 0 Z'

/** Aviãozinho de papel (silhueta), apontando para a direita. */
export function PlaneIcon({ className, style }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-13 -9 26 18"
      className={className}
      style={style}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      <path d={PLANE_D} />
    </svg>
  )
}

/** Globo + rota pontilhada animada + avião, para o hero. Uma única composição. */
export function HeroRoute({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 420 360" className={className}>
      <g className="float-slow">
        <circle cx="240" cy="190" r="120" fill="#2A9D8F" />
        <g fill="none" stroke="#F8F5EF" strokeWidth="3" opacity="0.8">
          <ellipse cx="240" cy="190" rx="50" ry="120" />
          <path d="M120 190H360M133 140H347M133 240H347" />
        </g>
      </g>
      <path
        className="route-dash"
        d="M14 336 C 70 160, 200 40, 350 52"
        fill="none"
        stroke="#E76F51"
        strokeWidth="4"
      />
      <g transform="translate(366 56) rotate(4) scale(2.2)">
        <path
          d={PLANE_D}
          fill="#0D3B66"
          stroke="#0D3B66"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

/** Rota curva pontilhada com avião no fim, para fundos escuros (CTA final). */
export function RouteArc({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 400 120" className={className}>
      <path
        className="route-dash"
        d="M6 110 C 90 20, 250 10, 372 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <g transform="translate(384 43) rotate(14) scale(1.6)">
        <path
          d={PLANE_D}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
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
