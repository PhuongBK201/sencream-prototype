import { PACKAGING_PHOTO, PACKAGING_SIZE, PACK_SPOTS } from '../assets/lidArt'
import { RingMark } from './RingLid'

interface Props {
  engravingOn: boolean
  engravingText: string
  className?: string
}

export default function GiftSetVisual({ engravingOn, engravingText, className }: Props) {
  const trimmed = engravingOn ? engravingText.trim() : ''
  const label = `SENCREAM gift set, four 30 ml hand cream tins in a keepsake box${
    trimmed ? `, brass rings engraved ${trimmed}` : ''
  }`
  return (
    <div className={`mx-auto ${className ?? 'w-full max-w-[420px]'}`} role="img" aria-label={label}>
      <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_48px_-28px_rgba(60,26,18,0.55)]">
        <img src={PACKAGING_PHOTO} alt="" draggable={false} className="block w-full select-none" />
        <svg
          viewBox={`0 0 ${PACKAGING_SIZE} ${PACKAGING_SIZE}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {Object.entries(PACK_SPOTS).map(([key, spot]) => (
            <g key={key} transform={`translate(${spot.cx} ${spot.cy}) scale(1 ${(spot.ry / spot.rx).toFixed(4)})`}>
              <RingMark R={spot.rx} text={trimmed} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}

