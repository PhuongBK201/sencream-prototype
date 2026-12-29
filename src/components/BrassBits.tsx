import { LID_GEO, LID_LAYOUT, LID_PHOTO } from '../assets/lidArt'
import { RingMark } from './RingLid'

export function EngravedLid({
  text,
  scentId = 'lotus',
  className,
}: {
  text: string
  scentId?: string
  className?: string
}) {
  const trimmed = text.trim()
  const geo = LID_GEO[scentId] ?? LID_GEO.lotus
  const layout = LID_LAYOUT[scentId] ?? LID_LAYOUT.lotus
  const photo = LID_PHOTO[scentId] ?? LID_PHOTO.lotus
  const half = Math.min(geo.rx, geo.ry) * 1.015
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass ring engraved with ${trimmed}` : 'Brass ring with lotus emblem'}
    >
      <svg
        viewBox={`${(geo.cx - half).toFixed(1)} ${(geo.cy - half).toFixed(1)} ${(half * 2).toFixed(1)} ${(half * 2).toFixed(1)}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <image href={photo} x="0" y="0" width="1024" height="1024" />
        <g transform={`translate(${geo.cx} ${geo.cy}) scale(1 ${(geo.ry / geo.rx).toFixed(4)})`}>
          <RingMark
            R={geo.rx}
            text={trimmed}
            layout={layout}
            blur={1.1}
            inkOpacity={0.84}
            lightOpacity={0.45}
            shadowOffset={[1.4, 2.4]}
          />
        </g>
      </svg>
    </div>
  )
}

