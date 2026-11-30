import type { SVGProps } from 'react'

import { Globe } from './Globe'
import { PLANE_D } from './paths'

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
  /** 'light' = para fundos escuros: texto creme, acentos dourado e terracota. */
  tone?: 'default' | 'light'
}

const SERIF = "'Playfair Display Variable', Georgia, 'Times New Roman', serif"
const SANS = "'Montserrat Variable', ui-sans-serif, system-ui, sans-serif"

const PALETTE = {
  default: { ink: '#0D3B66', route: '#E76F51', rule: '#E9C46A', wave: '#E76F51' },
  light: { ink: '#F8F5EF', route: '#E9C46A', rule: '#E9C46A', wave: '#E76F51' },
} as const

function a11y(decorative: boolean): SVGProps<SVGSVGElement> {
  return decorative
    ? { 'aria-hidden': true, focusable: false }
    : { role: 'img', 'aria-label': LOGO_LABEL }
}

/** Silhueta de avião apontando para a direita, centrada na origem (comprimento 24). */
function Plane({ fill, transform }: { fill: string; transform?: string }) {
  return <path d={PLANE_D} fill={fill} transform={transform} />
}

/** Traço ondulado terracota (sublinhado do nome). */
function Wave({ x, y, w, color }: { x: number; y: number; w: number; color: string }) {
  const n = 4
  const step = w / n
  let d = `M${x} ${y}`
  for (let i = 0; i < n; i++) {
    d += ` q${step / 4} ${i % 2 ? 4 : -4} ${step / 2} 0 t${step / 2} 0`
  }
  return <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
}

/** Logo principal: globo + rota pontilhada + nome em Playfair itálico + ENGLISH LESSONS. */
export function Logo({
  size = 40,
  className,
  decorative = false,
  variant = 'horizontal',
  tone = 'default',
}: LogoProps) {
  const c = PALETTE[tone]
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
        <Globe cx={190} cy={86} r={56} tone={tone} />
        <path
          d="M140 128 C 200 140, 236 62, 290 28"
          fill="none"
          stroke={c.route}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="0.1 9"
        />
        <Plane fill={c.ink} transform="translate(292 27) rotate(-32) scale(1.6)" />
        <text
          x="180"
          y="196"
          textAnchor="middle"
          fontFamily={SERIF}
          fontStyle="italic"
          fontWeight="600"
          fontSize="66"
          fill={c.ink}
          textLength="320"
          lengthAdjust="spacingAndGlyphs"
        >
          Teacher Maju
        </text>
        <Wave x={80} y={214} w={200} color={c.wave} />
        <path d="M40 255H100M260 255H320" stroke={c.rule} strokeWidth="2" />
        <text
          x="180"
          y="260"
          textAnchor="middle"
          fontFamily={SANS}
          fontWeight="600"
          fontSize="16"
          letterSpacing="5"
          fill={c.ink}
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
      <Globe cx={30} cy={32} r={22} tone={tone} detail={false} />
      <path
        d="M16 50 C 30 52, 36 18, 60 10"
        fill="none"
        stroke={c.route}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.1 5"
      />
      <Plane fill={c.ink} transform="translate(62 9) rotate(-18) scale(0.78)" />
      <text
        x="76"
        y="35"
        fontFamily={SERIF}
        fontStyle="italic"
        fontWeight="600"
        fontSize="30"
        fill={c.ink}
        textLength="168"
        lengthAdjust="spacingAndGlyphs"
      >
        Teacher Maju
      </text>
      <Wave x={78} y={41} w={110} color={c.wave} />
      <path d="M76 56H82M242 56H248" stroke={c.rule} strokeWidth="1.4" />
      <text
        x="162"
        y="60"
        textAnchor="middle"
        fontFamily={SANS}
        fontWeight="600"
        fontSize="12.5"
        letterSpacing="1.9"
        fill={c.ink}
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
        x="36"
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
        d="M8 82 C 30 94, 68 86, 84 40"
        fill="none"
        stroke="#E76F51"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.1 6"
      />
      <Plane fill="#0D3B66" transform="translate(85 36) rotate(-70) scale(1.05)" />
    </svg>
  )
}
