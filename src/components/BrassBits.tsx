import { useId } from 'react'
import tinLidPhoto from '../assets/tin-lid.webp'
import { LID_ART } from '../assets/lidArt'
import { EngravedArcText, ArcText, Medallion, PetalRing } from './LidDesign'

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

const C = 367
const R = 367
const MED_R = 0.55 * R
const RING_RI = 0.586 * R
const RING_RO = 0.728 * R
const RING_COUNT = 36
const TOP_R = 0.87 * R
const SIZE_R = 0.775 * R
const ENG_R = 0.92 * R
const EMBLEM_SCALE = 0.0066 * R

export function EngravedLid({
  text,
  sizeText,
  accent = '#B89352',
  scentId = 'lotus',
  className,
}: {
  text: string
  sizeText?: string
  accent?: string
  scentId?: string
  className?: string
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const blurId = `lideng-${uid}`
  const trimmed = text.trim()
  const art = LID_ART[scentId] ?? LID_ART.lotus
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass lid engraved with ${trimmed}` : 'Brass lid with SENCREAM botanical emblem'}
    >
      <img src={tinLidPhoto} alt="" draggable={false} className="block h-full w-full select-none" />
      <svg viewBox="0 0 734 734" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.3" />
          </filter>
        </defs>
        <g transform={`translate(${C} ${C})`}>
          <Medallion art={art} r={MED_R} accent={accent} />
          <PetalRing ri={RING_RI} ro={RING_RO} count={RING_COUNT} filterId={blurId} />
          <EngravedArcText
            text="SENCREAM"
            radius={TOP_R}
            fontSize={0.143 * R}
            letterSpacing={0.3}
            position="top"
            fill="#3E2C10"
            opacity={0.78}
            filterId={blurId}
            shadowOffset={[1.4, 2.4]}
          />
          {sizeText ? (
            <ArcText
              text={sizeText}
              radius={SIZE_R}
              fontSize={0.09 * R}
              letterSpacing={0.18}
              position="top"
              fill="#3E2C10"
              opacity={0.66}
              filterId={blurId}
            />
          ) : null}
          {trimmed ? (
            <EngravedArcText
              text={trimmed}
              radius={ENG_R}
              fontSize={0.25 * R}
              letterSpacing={0.1}
              position="bottom"
              maxArc={1.5 * ENG_R}
              fill="#3E2C10"
              opacity={0.82}
              filterId={blurId}
              shadowOffset={[1.4, 2.4]}
            />
          ) : (
            <g transform={`translate(0 ${0.862 * R})`}>
              <g transform="translate(1.4 2.4)" opacity="0.42" filter={`url(#${blurId})`}>
                <g transform={`translate(${-24 * EMBLEM_SCALE} ${-15.5 * EMBLEM_SCALE}) scale(${EMBLEM_SCALE})`}>
                  <LotusEmblem fill="#F7EBC9" />
                </g>
              </g>
              <g opacity="0.72" filter={`url(#${blurId})`}>
                <g transform={`translate(${-24 * EMBLEM_SCALE} ${-15.5 * EMBLEM_SCALE}) scale(${EMBLEM_SCALE})`}>
                  <LotusEmblem fill="#3E2C10" />
                </g>
              </g>
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}
