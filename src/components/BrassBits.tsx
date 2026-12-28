import { useId } from 'react'
import { LID_GEO, LID_LAYOUT, LID_PHOTO } from '../assets/lidArt'
import { EngravedArcText, ArcText } from './LidDesign'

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

const INK = '#3E2C10'

export function EngravedLid({
  text,
  sizeText,
  scentId = 'lotus',
  className,
}: {
  text: string
  sizeText?: string
  scentId?: string
  className?: string
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const blurId = `lideng-${uid}`
  const trimmed = text.trim()
  const geo = LID_GEO[scentId] ?? LID_GEO.lotus
  const layout = LID_LAYOUT[scentId] ?? LID_LAYOUT.lotus
  const photo = LID_PHOTO[scentId] ?? LID_PHOTO.lotus
  const R = geo.rx
  const half = Math.min(geo.rx, geo.ry) * 1.004
  const emblemScale = (sizeText ? layout.emblem.scale : layout.emblem.soloScale) * R
  const emblemRadius = (sizeText ? layout.emblem.radius : layout.emblem.soloRadius) * R
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass lid engraved with ${trimmed}` : 'Brass lid with SENCREAM botanical emblem'}
    >
      <svg
        viewBox={`${(geo.cx - half).toFixed(1)} ${(geo.cy - half).toFixed(1)} ${(half * 2).toFixed(1)} ${(half * 2).toFixed(1)}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>
        <image href={photo} x="0" y="0" width="1024" height="1024" />
        <g transform={`translate(${geo.cx} ${geo.cy}) scale(1 ${(geo.ry / geo.rx).toFixed(4)})`}>
          <EngravedArcText
            text="SENCREAM"
            radius={layout.brand.radius * R}
            fontSize={layout.brand.fontSize * R}
            letterSpacing={layout.brand.letterSpacing}
            position="top"
            maxArc={layout.brand.maxArc * R}
            fill={INK}
            opacity={0.8}
            filterId={blurId}
            shadowOffset={[1.4, 2.4]}
          />
          {sizeText ? (
            <ArcText
              text={sizeText}
              radius={layout.size.radius * R}
              fontSize={layout.size.fontSize * R}
              letterSpacing={layout.size.letterSpacing}
              position="bottom"
              fill={INK}
              opacity={0.78}
              filterId={blurId}
            />
          ) : null}
          {trimmed ? (
            <EngravedArcText
              text={trimmed}
              radius={layout.name.radius * R}
              fontSize={layout.name.fontSize * R}
              letterSpacing={layout.name.letterSpacing}
              position="bottom"
              maxArc={layout.name.maxArc * R}
              fill={INK}
              opacity={0.84}
              filterId={blurId}
              shadowOffset={[1.4, 2.4]}
            />
          ) : (
            <g transform={`translate(0 ${emblemRadius})`}>
              <g transform="translate(1.4 2.4)" opacity="0.42" filter={`url(#${blurId})`}>
                <g transform={`translate(${-24 * emblemScale} ${-15.5 * emblemScale}) scale(${emblemScale})`}>
                  <LotusEmblem fill="#F7EBC9" />
                </g>
              </g>
              <g opacity="0.74" filter={`url(#${blurId})`}>
                <g transform={`translate(${-24 * emblemScale} ${-15.5 * emblemScale}) scale(${emblemScale})`}>
                  <LotusEmblem fill={INK} />
                </g>
              </g>
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}
