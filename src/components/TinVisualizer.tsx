import { useId } from 'react'
import type { CSSProperties } from 'react'
import type { Scent, SizeId } from '../data'
import tinBasePhoto from '../assets/tin-base.webp'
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

const BODY_CLIP =
  '56,360 57,400 59,430 61,460 63,490 65,520 66,550 66.5,580 67.5,610 69,630 71,655 75,680 82,710 95,735 120,750 200,757 447.5,760 695,757 775,750 800,735 813,710 820,680 824,655 826,630 827.5,610 828.5,580 829,550 830,520 832,490 834,460 836,430 838,400 839,360'

const bandPath = `M 56.5 ${GROOVE_CY + BAND_TOP} A ${RX} ${GROOVE_RY} 0 0 0 838.5 ${GROOVE_CY + BAND_TOP} L 838.5 ${GROOVE_CY + BAND_BOTTOM} A ${RX} ${GROOVE_RY} 0 0 1 56.5 ${GROOVE_CY + BAND_BOTTOM} Z`

const LOTUS_SCALE = 8

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const clipId = `body-${uid}`
  const blurId = `eng-${uid}`
  const scale = size === '30' ? 0.9 : 1
  const trimmed = engravingOn ? engravingText.trim() : ''
  const n = trimmed.length
  const coef = 0.62 * n + 0.16 * Math.max(0, n - 1)
  const maxW = 1.2 * RX
  const fs = Math.min(92, maxW / Math.max(coef, 0.62))
  const tl = Math.min(fs * coef, maxW)
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with brass lid${
    trimmed ? `, engraved ${trimmed}` : ''
  }`
  const accentStyle: CSSProperties = { mixBlendMode: 'multiply', transition: 'fill 0.5s, stroke 0.5s' }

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
          </defs>

          {/* scent accent band printed around the aluminum wall */}
          <g clipPath={`url(#${clipId})`}>
            <path d={bandPath} fill={scent.accent} opacity="0.95" style={accentStyle} />
          </g>

          {/* lid top face, foreshortened to match the photo ellipse */}
          <g transform={`translate(${CX} ${CY}) scale(1 ${K})`}>
            <circle r="320" fill="none" stroke={scent.accent} strokeWidth="16" opacity="0.82" style={accentStyle} />

            <g fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" textAnchor="middle">
              <text
                y="-202"
                fontSize="56"
                style={{ letterSpacing: '0.3em' }}
                fill="#F7EBC9"
                opacity="0.45"
                filter={`url(#${blurId})`}
                transform="translate(2 3.5)"
              >
                SENCREAM
              </text>
              <text y="-202" fontSize="56" style={{ letterSpacing: '0.3em' }} fill="#3E2C10" opacity="0.78" filter={`url(#${blurId})`}>
                SENCREAM
              </text>
            </g>

            {n > 0 ? (
              <g fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" textAnchor="middle" style={{ letterSpacing: '0.16em' }}>
                <text
                  x="2"
                  y="37.5"
                  fontSize={fs}
                  textLength={tl}
                  lengthAdjust="spacingAndGlyphs"
                  fill="#F7EBC9"
                  opacity="0.5"
                  filter={`url(#${blurId})`}
                >
                  {trimmed}
                </text>
                <text
                  y="34"
                  fontSize={fs}
                  textLength={tl}
                  lengthAdjust="spacingAndGlyphs"
                  fill="#3E2C10"
                  opacity="0.8"
                  filter={`url(#${blurId})`}
                >
                  {trimmed}
                </text>
              </g>
            ) : (
              <>
                <g transform="translate(2 3.5)" opacity="0.4" filter={`url(#${blurId})`}>
                  <g transform={`translate(${-24 * LOTUS_SCALE} ${-15.5 * LOTUS_SCALE}) scale(${LOTUS_SCALE})`}>
                    <LotusEmblem fill="#F7EBC9" />
                  </g>
                </g>
                <g opacity="0.72" filter={`url(#${blurId})`}>
                  <g transform={`translate(${-24 * LOTUS_SCALE} ${-15.5 * LOTUS_SCALE}) scale(${LOTUS_SCALE})`}>
                    <LotusEmblem fill="#3E2C10" />
                  </g>
                </g>
              </>
            )}

            <text
              y="228"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="700"
              fontSize="38"
              style={{ letterSpacing: '0.22em' }}
              fill="#3E2C10"
              opacity="0.62"
              filter={`url(#${blurId})`}
            >
              {size} ml
            </text>
          </g>
        </svg>
      </div>
    </div>
  )
}
