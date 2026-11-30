import { useId } from 'react'

const R = 44

/** Continentes simplificados (Américas, Europa, África, Ásia), em coordenadas centradas no globo (raio 44). */
const CONTINENTS = [
  'M-36 -22L-22 -32L-6 -30L-2 -20L-10 -12L-14 -2L-20 2L-24 -8L-34 -12Z',
  'M-18 6L-6 4L0 14L-6 28L-12 38L-16 24L-20 14Z',
  'M6 -30L18 -34L26 -28L20 -18L10 -16Z',
  'M4 -10L20 -12L30 -2L24 14L18 30L10 18L4 4Z',
  'M26 -26L40 -22L42 -6L32 -8Z',
]

export type GlobeTone = 'default' | 'light'

/** Globo minimalista: oceano claro, continentes em verde-água, meridianos discretos e contorno fino. */
export function Globe({
  cx,
  cy,
  r,
  tone = 'default',
  detail = true,
}: {
  cx: number
  cy: number
  r: number
  tone?: GlobeTone
  /** false em tamanhos pequenos: sem meridianos. */
  detail?: boolean
}) {
  const clipId = useId()
  const light = tone === 'light'
  const land = light ? '#5CC2B5' : '#2A9D8F'
  const ocean = light ? '#F8F5EF' : '#D3ECE8'
  const oceanOpacity = light ? 0.16 : 1
  const line = light ? '#F8F5EF' : '#0D3B66'
  const s = r / R
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <clipPath id={clipId}>
        <circle r={R} />
      </clipPath>
      <circle r={R} fill={ocean} fillOpacity={oceanOpacity} />
      <g clipPath={`url(#${clipId})`}>
        {detail ? (
          <g
            fill="none"
            stroke={light ? '#F8F5EF' : '#FFFFFF'}
            strokeWidth="1.2"
            opacity="0.7"
          >
            <ellipse rx="20" ry={R} />
            <ellipse rx="38" ry={R} />
            <path d={`M-${R} 0H${R}`} />
          </g>
        ) : null}
        <g fill={land} stroke={land} strokeWidth="3" strokeLinejoin="round">
          {CONTINENTS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <circle r={R} fill="none" stroke={line} strokeWidth={r < 30 ? 2.2 : 1.6} />
    </g>
  )
}
