import { useId } from 'react'
import { RING } from '../assets/lidArt'
import { EngravedArcText } from './LidDesign'

export const ENGRAVED_INK = '#3B290C'
export const ENGRAVED_LIGHT = '#FDEFC6'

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

// Engraving on the bottom arc of the brass ring: the customer's name, or the lotus emblem when empty.
export function RingMark({
  R,
  text,
  filterId,
  shadowOffset,
}: {
  R: number
  text: string
  filterId?: string
  shadowOffset?: [number, number]
}) {
  const trimmed = text.trim()
  if (trimmed) {
    return (
      <EngravedArcText
        text={trimmed}
        radius={RING.nameRadius * R}
        fontSize={RING.nameSize * R}
        letterSpacing={RING.nameSpacing}
        position="bottom"
        maxArc={RING.nameMaxArc * R}
        fill={ENGRAVED_INK}
        opacity={0.96}
        filterId={filterId}
        highlightFill={ENGRAVED_LIGHT}
        highlightOpacity={0.85}
        shadowOffset={shadowOffset ?? [R * 0.007, R * 0.01]}
      />
    )
  }
  const s = RING.emblemScale * R
  return (
    <g transform={`translate(0 ${RING.emblemRadius * R}) scale(${s}) translate(-24 -15.5)`}>
      <g transform={`translate(${(R * 0.007) / s} ${(R * 0.01) / s})`} opacity={0.8}>
        <LotusEmblem fill={ENGRAVED_LIGHT} />
      </g>
      <g opacity={0.96}>
        <LotusEmblem fill={ENGRAVED_INK} />
      </g>
    </g>
  )
}

// Full lid seen from above, in circle coordinates centred on (0, 0): printed label + brass ring + engraving.
export function RingFace({ R, label, text, blur }: { R: number; label: string; text: string; blur?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const brassId = `brass-${uid}`
  const sheenId = `sheen-${uid}`
  const clipId = `clip-${uid}`
  const blurId = `blur-${uid}`
  const inner = RING.inner * R
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <circle r={inner} />
        </clipPath>
        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E2B4" />
          <stop offset="0.18" stopColor="#DDBB7C" />
          <stop offset="0.38" stopColor="#B89455" />
          <stop offset="0.55" stopColor="#ECCF97" />
          <stop offset="0.78" stopColor="#A58146" />
          <stop offset="1" stopColor="#D8B678" />
        </linearGradient>
        <radialGradient id={sheenId} cx="0.3" cy="0.22" r="0.9">
          <stop offset="0" stopColor="#FFF6DC" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#FFF6DC" stopOpacity="0.04" />
          <stop offset="1" stopColor="#4A3512" stopOpacity="0.2" />
        </radialGradient>
        {blur ? (
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        ) : null}
      </defs>
      <circle r={R} fill={`url(#${brassId})`} />
      <circle r={R} fill={`url(#${sheenId})`} />
      <circle r={R * 0.988} fill="none" stroke="#6E5226" strokeWidth={R * 0.012} opacity={0.8} />
      <image href={label} x={-inner} y={-inner} width={inner * 2} height={inner * 2} clipPath={`url(#${clipId})`} />
      <circle r={inner} fill="none" stroke="#3A270C" strokeWidth={R * 0.014} opacity={0.55} />
      <circle r={inner + R * 0.014} fill="none" stroke="#F8E9C4" strokeWidth={R * 0.005} opacity={0.35} />
      <RingMark R={R} text={text} filterId={blur ? blurId : undefined} />
    </g>
  )
}

