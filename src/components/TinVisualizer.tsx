import { useId } from 'react'
import type { Scent } from '../data'
import { LABEL } from '../assets/lidArt'
import { RingFace } from './RingLid'

export type TinSize = '30' | '50'

interface Props {
  scent: Scent
  size: TinSize
  engravingOn: boolean
  engravingText: string
}

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const shadowId = `tin-shadow-${uid}`
  const bodyId = `tin-body-${uid}`
  const shadeId = `tin-shade-${uid}`
  const rimId = `tin-rim-${uid}`
  const trimmed = engravingOn ? engravingText.trim() : ''
  const scale = size === '30' ? 0.9 : 1
  const R = 180
  const cx = 190
  const topC = 122
  const ry = 86
  const rimT = 11
  const botC = topC + 124
  const bodyPath = `M ${cx - R} ${topC + rimT} L ${cx - R} ${botC} A ${R} ${ry} 0 0 0 ${cx + R} ${botC} L ${cx + R} ${topC + rimT} Z`
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with a brass ring${
    trimmed ? `, engraved ${trimmed}` : ''
  }`

  return (
    <div className="mx-auto w-full max-w-[420px]" role="img" aria-label={label}>
      <div
        className="relative"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '50% 87%',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <svg viewBox="0 0 380 368" className="block w-full" aria-hidden="true">
          <defs>
            <filter id={shadowId} x="-30%" y="-80%" width="160%" height="260%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
            <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7E5E2C" />
              <stop offset="0.1" stopColor="#B08C4C" />
              <stop offset="0.28" stopColor="#F3DAA2" />
              <stop offset="0.42" stopColor="#D8B777" />
              <stop offset="0.66" stopColor="#A17D41" />
              <stop offset="0.86" stopColor="#7A592A" />
              <stop offset="1" stopColor="#A58448" />
            </linearGradient>
            <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c1c08" stopOpacity="0.4" />
              <stop offset="0.12" stopColor="#2c1c08" stopOpacity="0" />
              <stop offset="0.72" stopColor="#2c1c08" stopOpacity="0" />
              <stop offset="1" stopColor="#2c1c08" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E6D2A6" />
              <stop offset="0.35" stopColor="#B99A66" />
              <stop offset="0.65" stopColor="#DFC89B" />
              <stop offset="1" stopColor="#A98B58" />
            </linearGradient>
          </defs>

          <ellipse cx={cx} cy={botC + ry - 10} rx={R - 4} ry={22} fill="#3b1c12" opacity={0.28} filter={`url(#${shadowId})`} />
          <path d={bodyPath} fill={`url(#${bodyId})`} />
          <path d={bodyPath} fill={`url(#${shadeId})`} />
          <ellipse cx={cx} cy={topC + rimT} rx={R + 4} ry={ry + 2} fill={`url(#${rimId})`} />

          {/* lid top face, foreshortened to match the cylinder */}
          <g transform={`translate(${cx} ${topC}) scale(1 ${(ry / R).toFixed(4)})`}>
            <RingFace R={R} label={LABEL[scent.id] ?? LABEL.lotus} text={trimmed} />
          </g>
        </svg>
      </div>
    </div>
  )
}

