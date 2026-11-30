import type { SVGProps } from 'react'

export const LOGO_LABEL = 'Teacher Maju — English Lessons'

type BaseProps = {
  /** Altura em pixels (a largura acompanha a proporção). */
  size?: number
  className?: string
  /** true quando o nome da marca já aparece em texto ao lado (esconde do leitor de tela). */
  decorative?: boolean
}

export type LogoProps = BaseProps & {
  /** 'horizontal' = compacta, para cabeçalho/rodapé; 'full' = completa, para o hero. */
  variant?: 'horizontal' | 'full'
}

const SERIF = "'Playfair Display Variable', Georgia, 'Times New Roman', serif"
const SANS = "'Montserrat Variable', ui-sans-serif, system-ui, sans-serif"

function a11y(decorative: boolean): SVGProps<SVGSVGElement> {
  return decorative
    ? { 'aria-hidden': true, focusable: false }
    : { role: 'img', 'aria-label': LOGO_LABEL }
}

/** Aviãozinho de papel apontando para a direita, centrado na origem. */
function Plane({ fill, transform }: { fill: string; transform?: string }) {
  return (
    <path
      d="M-11 -7 L12 0 L-11 7 L-6 0 Z M-6 0 L2 0"
      fill={fill}
      stroke={fill}
      strokeWidth="1.2"
      strokeLinejoin="round"
      transform={transform}
    />
  )
}

/** Globo minimalista verde-água com meridianos em creme. */
function Globe({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#2A9D8F" />
      <g fill="none" stroke="#F8F5EF" strokeWidth={r * 0.06} opacity="0.85">
        <ellipse cx={cx} cy={cy} rx={r * 0.42} ry={r} />
        <path d={`M${cx - r} ${cy}H${cx + r}`} />
        <path d={`M${cx - r * 0.88} ${cy - r * 0.45}H${cx + r * 0.88}`} />
        <path d={`M${cx - r * 0.88} ${cy + r * 0.45}H${cx + r * 0.88}`} />
      </g>
    </g>
  )
}

/** Traço ondulado terracota (sublinhado do nome). */
function Wave({ x, y, w }: { x: number; y: number; w: number }) {
  const n = 4
  const step = w / n
  let d = `M${x} ${y}`
  for (let i = 0; i < n; i++) {
    d += ` q${step / 4} ${i % 2 ? 4 : -4} ${step / 2} 0 t${step / 2} 0`
  }
  return (
    <path d={d} fill="none" stroke="#E76F51" strokeWidth="2.4" strokeLinecap="round" />
  )
}

/** Logo principal: globo + rota pontilhada + nome em Playfair itálico + ENGLISH LESSONS. */
export function Logo({
  size = 40,
  className,
  decorative = false,
  variant = 'horizontal',
}: LogoProps) {
  if (variant === 'full') {
    const h = size
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 360 290"
        height={h}
        width={(h * 360) / 290}
        className={className}
        {...a11y(decorative)}
      >
        <Globe cx={190} cy={86} r={56} />
        <path
          d="M40 150 C 70 60, 150 30, 236 44"
          fill="none"
          stroke="#E76F51"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="0.1 9"
        />
        <Plane fill="#0D3B66" transform="translate(246 46) rotate(8) scale(1.7)" />
        <text
          x="180"
          y="196"
          textAnchor="middle"
          fontFamily={SERIF}
          fontStyle="italic"
          fontWeight="600"
          fontSize="66"
          fill="#0D3B66"
          textLength="320"
          lengthAdjust="spacingAndGlyphs"
        >
          Teacher Maju
        </text>
        <Wave x={80} y={214} w={200} />
        <path d="M40 255H100M260 255H320" stroke="#E9C46A" strokeWidth="2" />
        <text
          x="180"
          y="259"
          textAnchor="middle"
          fontFamily={SANS}
          fontWeight="600"
          fontSize="15"
          letterSpacing="5"
          fill="#0D3B66"
        >
          ENGLISH LESSONS
        </text>
      </svg>
    )
  }

  const h = size
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 64"
      height={h}
      width={(h * 250) / 64}
      className={className}
      {...a11y(decorative)}
    >
      <Globe cx={30} cy={32} r={22} />
      <path
        d="M6 54 C 14 40, 30 14, 52 12"
        fill="none"
        stroke="#E76F51"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.1 5"
      />
      <Plane fill="#0D3B66" transform="translate(56 11) rotate(-4) scale(0.8)" />
      <text
        x="76"
        y="36"
        fontFamily={SERIF}
        fontStyle="italic"
        fontWeight="600"
        fontSize="30"
        fill="#0D3B66"
        textLength="168"
        lengthAdjust="spacingAndGlyphs"
      >
        Teacher Maju
      </text>
      <Wave x={78} y={43} w={110} />
      <path d="M78 55H92M222 55H244" stroke="#E9C46A" strokeWidth="1.4" />
      <text
        x="161"
        y="58"
        textAnchor="middle"
        fontFamily={SANS}
        fontWeight="600"
        fontSize="8"
        letterSpacing="2.6"
        fill="#0D3B66"
      >
        ENGLISH LESSONS
      </text>
    </svg>
  )
}

/** Monograma MJ serifado itálico com rota pontilhada terracota e avião. */
export function Monogram({ size = 48, className, decorative = false }: BaseProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={className}
      {...a11y(decorative)}
    >
      <text
        x="46"
        y="62"
        textAnchor="middle"
        fontFamily={SERIF}
        fontStyle="italic"
        fontWeight="700"
        fontSize="54"
        fill="#0D3B66"
      >
        MJ
      </text>
      <path
        d="M10 78 C 30 90, 62 84, 78 52"
        fill="none"
        stroke="#E76F51"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.1 6"
      />
      <Plane fill="#0D3B66" transform="translate(80 42) rotate(-62) scale(0.95)" />
    </svg>
  )
}
