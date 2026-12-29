import type { Scent } from '../data'
import { TIN_GEO, TIN_LAYOUT, TIN_PHOTO } from '../assets/lidArt'
import { RingMark } from './RingLid'

export type TinSize = '30' | '50'

interface Props {
  scent: Scent
  size: TinSize
  engravingOn: boolean
  engravingText: string
}

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const trimmed = engravingOn ? engravingText.trim() : ''
  const geo = TIN_GEO[scent.id] ?? TIN_GEO.lotus
  const layout = TIN_LAYOUT[scent.id] ?? TIN_LAYOUT.lotus
  const photo = TIN_PHOTO[scent.id] ?? TIN_PHOTO.lotus
  const scale = size === '30' ? 0.9 : 1
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with a brass ring${
    trimmed ? `, engraved ${trimmed}` : ''
  }`

  return (
    <div className="mx-auto w-full max-w-[420px]" role="img" aria-label={label}>
      <div
        className="relative overflow-hidden rounded-2xl shadow-[0_24px_48px_-28px_rgba(60,26,18,0.55)]"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img src={photo} alt="" draggable={false} className="block w-full select-none" />
        <svg viewBox="0 0 1024 1024" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {/* brass lid face, foreshortened to match the render's ellipse */}
          <g transform={`translate(${geo.cx} ${geo.cy}) scale(1 ${(geo.ry / geo.rx).toFixed(4)})`}>
            <RingMark
              R={geo.rx}
              text={trimmed}
              layout={layout}
              blur={0.9}
              inkOpacity={0.84}
              lightOpacity={0.45}
              shadowOffset={[1.4, 2.4]}
            />
          </g>
        </svg>
      </div>
    </div>
  )
}

