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
  const photo = LID_PHOTO[scentId] ?? LID_PHOTO.lotus
  const half = Math.min(LID_GEO.rx, LID_GEO.ry) * 1.015
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass ring engraved with ${trimmed}` : 'Brass ring with lotus emblem'}
    >
      <svg
        viewBox={`${(LID_GEO.cx - half).toFixed(1)} ${(LID_GEO.cy - half).toFixed(1)} ${(half * 2).toFixed(1)} ${(half * 2).toFixed(1)}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <image href={photo} x="0" y="0" width="1024" height="1024" />
        <g transform={`translate(${LID_GEO.cx} ${LID_GEO.cy}) scale(1 ${(LID_GEO.ry / LID_GEO.rx).toFixed(4)})`}>
          <RingMark
            R={LID_GEO.rx}
            text={trimmed}
            layout={LID_LAYOUT}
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

