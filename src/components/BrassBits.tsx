import { useId } from 'react'
import tinLidPhoto from '../assets/tin-lid.webp'

export function LotusEmblem({ fill = '#6E5527' }: { fill?: string }) {
  return (
    <g fill={fill}>
      <path d="M24 3c-2.6 4.8-2.6 10.4 0 15.2 2.6-4.8 2.6-10.4 0-15.2Z" />
      <path d="M9 9.5c1.1 5 4.1 8.9 8.6 10.4C16.1 15.3 12.9 11.6 9 9.5Z" opacity="0.85" />
      <path d="M39 9.5c-3.9 2.1-7.1 5.8-8.6 10.4 4.5-1.5 7.5-5.4 8.6-10.4Z" opacity="0.85" />
      <path d="M12 21.5c3.6 2.6 8 4 12 4s8.4-1.4 12-4c-3.6 4.6-8 6.8-12 6.8s-8.4-2.2-12-6.8Z" opacity="0.7" />
    </g>
  )
}

const C = 367 // center of the 734x734 top-down lid crop
const R = 367
const LOTUS_SCALE = 7.4

export function EngravedLid({
  text,
  accent = '#B89352',
  className,
}: {
  text: string
  accent?: string
  className?: string
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const blurId = `lideng-${uid}`
  const trimmed = text.trim()
  const n = trimmed.length
  const coef = 0.62 * n + 0.16 * Math.max(0, n - 1)
  const maxW = 1.15 * R
  const fs = Math.min(96, maxW / Math.max(coef, 0.62))
  const tl = Math.min(fs * coef, maxW)
  const baseline = C + fs * 0.34
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass lid engraved with ${trimmed}` : 'Brass lid with SENCREAM lotus emblem'}
    >
      <img src={tinLidPhoto} alt="" draggable={false} className="block h-full w-full select-none" />
      <svg viewBox="0 0 734 734" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <circle
          cx={C}
          cy={C}
          r="290"
          fill="none"
          stroke={accent}
          strokeWidth="14"
          opacity="0.85"
          style={{ mixBlendMode: 'multiply', transition: 'stroke 0.5s' }}
        />
        {n > 0 ? (
          <g fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" textAnchor="middle" style={{ letterSpacing: '0.16em' }}>
            <text
              x={C + 2}
              y={baseline + 3}
              fontSize={fs}
              textLength={tl}
              lengthAdjust="spacingAndGlyphs"
              fill="#F7EBC9"
              opacity="0.5"
              filter={`url(#${blurId})`}
            >
              {trimmed}
            </text>
            <text
              x={C}
              y={baseline}
              fontSize={fs}
              textLength={tl}
              lengthAdjust="spacingAndGlyphs"
              fill="#3E2C10"
              opacity="0.8"
              filter={`url(#${blurId})`}
            >
              {trimmed}
            </text>
          </g>
        ) : (
          <>
            <g transform={`translate(${C + 2} ${C + 3.5})`} opacity="0.4" filter={`url(#${blurId})`}>
              <g transform={`translate(${-24 * LOTUS_SCALE} ${-15.5 * LOTUS_SCALE}) scale(${LOTUS_SCALE})`}>
                <LotusEmblem fill="#F7EBC9" />
              </g>
            </g>
            <g transform={`translate(${C} ${C})`} opacity="0.72" filter={`url(#${blurId})`}>
              <g transform={`translate(${-24 * LOTUS_SCALE} ${-15.5 * LOTUS_SCALE}) scale(${LOTUS_SCALE})`}>
                <LotusEmblem fill="#3E2C10" />
              </g>
            </g>
          </>
        )}
      </svg>
    </div>
  )
}
