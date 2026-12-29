import { useId } from 'react'
import { RING, type RingLayout } from '../assets/lidArt'
import { EngravedArcText } from './LidDesign'

export const ENGRAVED_INK = '#3E2C10'
export const ENGRAVED_LIGHT = '#F7EBC9'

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
  layout = RING,
  blur,
  inkOpacity = 0.96,
  lightOpacity,
  shadowOffset,
}: {
  R: number
  text: string
  layout?: RingLayout
  blur?: number
  inkOpacity?: number
  lightOpacity?: number
  shadowOffset?: [number, number]
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const filterId = blur ? `mark-${uid}` : undefined
  const filter = blur ? (
    <defs>
      <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={blur} />
      </filter>
    </defs>
  ) : null
  const trimmed = text.trim()
  const offset = shadowOffset ?? [R * 0.007, R * 0.01]
  if (trimmed) {
    return (
      <>
        {filter}
        <EngravedArcText
          text={trimmed}
          radius={layout.name.radius * R}
          fontSize={layout.name.fontSize * R}
          letterSpacing={layout.name.letterSpacing}
          position="bottom"
          maxArc={layout.name.maxArc * R}
          fill={ENGRAVED_INK}
          opacity={inkOpacity}
          filterId={filterId}
          highlightFill={ENGRAVED_LIGHT}
          highlightOpacity={lightOpacity ?? 0.85}
          shadowOffset={offset}
        />
      </>
    )
  }
  const s = layout.emblem.scale * R
  return (
    <>
      {filter}
      <g transform={`translate(0 ${layout.emblem.radius * R}) scale(${s}) translate(-24 -15.5)`}>
        <g transform={`translate(${offset[0] / s} ${offset[1] / s})`} opacity={lightOpacity ?? 0.8}>
          <LotusEmblem fill={ENGRAVED_LIGHT} />
        </g>
        <g opacity={inkOpacity} filter={filterId ? `url(#${filterId})` : undefined}>
          <LotusEmblem fill={ENGRAVED_INK} />
        </g>
      </g>
    </>
  )
}

