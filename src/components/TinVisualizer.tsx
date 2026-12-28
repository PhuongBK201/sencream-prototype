import { useId } from 'react'
import type { CSSProperties } from 'react'
import type { Scent, SizeId } from '../data'
import tinBasePhoto from '../assets/tin-base.webp'
import { LID_ART } from '../assets/lidArt'
import { ArcText, EngravedArcText, Medallion, PetalRing } from './LidDesign'
import { LotusEmblem } from './BrassBits'

interface Props {
  scent: Scent
  size: SizeId
  engravingOn: boolean
  engravingText: string
}

// Geometry measured on the 900x900 photo crop (pixel coords = SVG viewBox units).
const CX = 447.5
const CY = 277
const RX = 391
const K = 200 / RX // lid ellipse foreshortening
const GROOVE_CY = 353
const GROOVE_RY = 208
const BAND_TOP = 26
const BAND_BOTTOM = 72
const BAND_Y = GROOVE_CY + BAND_TOP
const BAND_H = BAND_BOTTOM - BAND_TOP

const BODY_CLIP =
  '56,360 57,400 59,430 61,460 63,490 65,520 66,550 66.5,580 67.5,610 69,630 71,655 75,680 82,710 95,735 120,750 200,757 447.5,760 695,757 775,750 800,735 813,710 820,680 824,655 826,630 827.5,610 828.5,580 829,550 830,520 832,490 834,460 836,430 838,400 839,360'

const bandPath = `M 56.5 ${GROOVE_CY + BAND_TOP} A ${RX} ${GROOVE_RY} 0 0 0 838.5 ${GROOVE_CY + BAND_TOP} L 838.5 ${GROOVE_CY + BAND_BOTTOM} A ${RX} ${GROOVE_RY} 0 0 1 56.5 ${GROOVE_CY + BAND_BOTTOM} Z`
const bandTopEdge = `M 56.5 ${GROOVE_CY + BAND_TOP + 1.5} A ${RX} ${GROOVE_RY} 0 0 0 838.5 ${GROOVE_CY + BAND_TOP + 1.5}`
const bandBottomEdge = `M 56.5 ${GROOVE_CY + BAND_BOTTOM - 1.5} A ${RX} ${GROOVE_RY} 0 0 0 838.5 ${GROOVE_CY + BAND_BOTTOM - 1.5}`

const R = RX
const MED_R = 0.55 * R
const RING_RI = 0.586 * R
const RING_RO = 0.728 * R
const RING_COUNT = 36
const TOP_R = 0.87 * R
const SIZE_R = 0.775 * R
const ENG_R = 0.92 * R
const EMBLEM_SCALE = 0.0066 * R

const BAND_TILE_W = 116

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const clipId = `body-${uid}`
  const blurId = `eng-${uid}`
  const patId = `band-${uid}`
  const scale = size === '30' ? 0.9 : 1
  const art = LID_ART[scent.id] ?? LID_ART.lotus
  const trimmed = engravingOn ? engravingText.trim() : ''
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with brass lid${
    trimmed ? `, engraved ${trimmed}` : ''
  }`
  const accentStyle: CSSProperties = { mixBlendMode: 'multiply', transition: 'fill 0.5s' }
  const ink = '#F7EBC9'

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
        <img src={tinBasePhoto} alt="" draggable={false} className="block w-full select-none" />
        <svg viewBox="0 0 900 900" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id={clipId}>
              <polygon points={BODY_CLIP} />
            </clipPath>
            <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.9" />
            </filter>
            {/* gold-cream foliage scroll printed on the scent band around the tin wall */}
            <pattern id={patId} patternUnits="userSpaceOnUse" x="22" y={BAND_Y} width={BAND_TILE_W} height={BAND_H}>
              <g stroke={ink} fill="none" strokeWidth="1.9" strokeLinecap="round" opacity="0.82">
                <path d={`M -6 ${BAND_H * 0.56} C 10 ${BAND_H * 0.2} 26 ${BAND_H * 0.24} 38 ${BAND_H * 0.52} S 62 ${BAND_H * 0.84} 78 ${BAND_H * 0.56} S 102 ${BAND_H * 0.2} 122 ${BAND_H * 0.52}`} />
              </g>
              <g fill={ink} opacity="0.84">
                <path d={`M 22 ${BAND_H * 0.44} C 26 ${BAND_H * 0.2} 38 ${BAND_H * 0.16} 46 ${BAND_H * 0.25} C 40 ${BAND_H * 0.43} 30 ${BAND_H * 0.5} 22 ${BAND_H * 0.44} Z`} />
                <path d={`M 66 ${BAND_H * 0.7} C 72 ${BAND_H * 0.88} 84 ${BAND_H * 0.88} 92 ${BAND_H * 0.74} C 84 ${BAND_H * 0.56} 74 ${BAND_H * 0.56} 66 ${BAND_H * 0.7} Z`} />
                <path d={`M 98 ${BAND_H * 0.4} C 102 ${BAND_H * 0.2} 112 ${BAND_H * 0.18} 118 ${BAND_H * 0.28} C 113 ${BAND_H * 0.44} 105 ${BAND_H * 0.48} 98 ${BAND_H * 0.4} Z`} />
                <circle cx="8" cy={BAND_H * 0.7} r="2.2" />
                <circle cx="54" cy={BAND_H * 0.24} r="1.8" />
                <circle cx="88" cy={BAND_H * 0.44} r="1.8" />
                <circle cx="110" cy={BAND_H * 0.68} r="2" />
              </g>
            </pattern>
          </defs>

          {/* scent accent band printed around the aluminum wall */}
          <g clipPath={`url(#${clipId})`}>
            <path d={bandPath} fill={scent.accent} opacity="0.95" style={accentStyle} />
            <path d={bandPath} fill={`url(#${patId})`} opacity="0.9" />
            <path d={bandTopEdge} fill="none" stroke={ink} strokeOpacity="0.55" strokeWidth="1.3" />
            <path d={bandBottomEdge} fill="none" stroke={ink} strokeOpacity="0.55" strokeWidth="1.3" />
          </g>

          {/* lid top face, foreshortened to match the photo ellipse */}
          <g transform={`translate(${CX} ${CY}) scale(1 ${K})`}>
            <Medallion art={art} r={MED_R} accent={scent.accent} />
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
            />
            <ArcText
              text={`${size} ml`}
              radius={SIZE_R}
              fontSize={0.09 * R}
              letterSpacing={0.18}
              position="top"
              fill="#3E2C10"
              opacity={0.68}
              filterId={blurId}
            />

            {trimmed ? (
              <EngravedArcText
                text={trimmed}
                radius={ENG_R}
                fontSize={0.22 * R}
                letterSpacing={0.1}
                position="bottom"
                maxArc={1.47 * ENG_R}
                fill="#3E2C10"
                opacity={0.82}
                filterId={blurId}
              />
            ) : (
              <g transform={`translate(0 ${0.862 * R})`}>
                <g transform="translate(2 3.5)" opacity="0.45" filter={`url(#${blurId})`}>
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
    </div>
  )
}
