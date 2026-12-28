import { useId } from 'react'
import type { Scent, SizeId } from '../data'
import { TIN_GEO, TIN_LAYOUT, TIN_PHOTO } from '../assets/lidArt'
import { ArcText, EngravedArcText } from './LidDesign'
import { LotusEmblem } from './BrassBits'

interface Props {
  scent: Scent
  size: SizeId
  engravingOn: boolean
  engravingText: string
}

const INK = '#3E2C10'

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const blurId = `eng-${uid}`
  const scale = size === '30' ? 0.9 : 1
  const geo = TIN_GEO[scent.id] ?? TIN_GEO.lotus
  const layout = TIN_LAYOUT[scent.id] ?? TIN_LAYOUT.lotus
  const photo = TIN_PHOTO[scent.id] ?? TIN_PHOTO.lotus
  const R = geo.rx
  const trimmed = engravingOn ? engravingText.trim() : ''
  const sizeText = `${size} ml`
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with brass lid${
    trimmed ? `, engraved ${trimmed}` : ''
  }`
  const emblemScale = layout.emblem.scale * R

  return (
    <div className="mx-auto w-full max-w-[420px]" role="img" aria-label={label}>
      <div
        className="relative"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '49.7% 84.4%',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img src={photo} alt="" draggable={false} className="block w-full select-none" />
        <svg viewBox="0 0 1024 1024" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.9" />
            </filter>
          </defs>

          {/* lid top face, foreshortened to match the render's ellipse */}
          <g transform={`translate(${geo.cx} ${geo.cy}) scale(1 ${(geo.ry / geo.rx).toFixed(4)})`}>
            <EngravedArcText
              text="SENCREAM"
              radius={layout.brand.radius * R}
              fontSize={layout.brand.fontSize * R}
              letterSpacing={layout.brand.letterSpacing}
              position="top"
              fill={INK}
              opacity={0.8}
              filterId={blurId}
              shadowOffset={[1.4, 2.4]}
            />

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
              <g transform={`translate(0 ${layout.emblem.radius * R})`}>
                <g transform="translate(1.8 3)" opacity="0.45" filter={`url(#${blurId})`}>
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
          </g>
        </svg>
      </div>
    </div>
  )
}
