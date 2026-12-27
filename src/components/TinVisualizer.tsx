import { useId } from 'react'
import type { Scent, SizeId } from '../data'
import { LidFacetContent, LotusEmblem } from './BrassBits'

interface Props {
  scent: Scent
  size: SizeId
  engravingOn: boolean
  engravingText: string
}

export default function TinVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const aluId = `alu-${uid}`
  const lidId = `lid-${uid}`
  const rimId = `rim-${uid}`
  const lensClipId = `lens-${uid}`
  const scale = size === '30' ? 0.9 : 1
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tin with brass lid${
    engravingOn && engravingText.trim() ? `, engraved ${engravingText.trim()}` : ''
  }`

  return (
    <svg viewBox="0 0 340 360" className="mx-auto w-full max-w-105" role="img" aria-label={label}>
      <defs>
        <linearGradient id={aluId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CFCDC8" />
          <stop offset="0.22" stopColor="#F4F2ED" />
          <stop offset="0.5" stopColor="#E6E4DF" />
          <stop offset="0.8" stopColor="#D5D3CE" />
          <stop offset="1" stopColor="#C2C0BB" />
        </linearGradient>
        <linearGradient id={lidId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D3A0" />
          <stop offset="0.4" stopColor="#CBA96A" />
          <stop offset="0.65" stopColor="#B89352" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8F6F3A" />
          <stop offset="0.3" stopColor="#D9BC7F" />
          <stop offset="0.6" stopColor="#9A7840" />
          <stop offset="1" stopColor="#CBA96A" />
        </linearGradient>
        <clipPath id={lensClipId}>
          <circle cx="262" cy="100" r="61" />
        </clipPath>
      </defs>

      <ellipse cx="150" cy="314" rx="102" ry="12" fill="#1E3A2F" opacity="0.08" />

      <g
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '150px 312px',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* shallow tin body wall */}
        <path
          d="M55,210 A95,38 0 0 0 245,210 L245,270 A95,38 0 0 1 55,270 Z"
          fill={`url(#${aluId})`}
          stroke="#B3B1AC"
          strokeWidth="0.75"
        />
        <path d="M55,270 A95,38 0 0 0 245,270" fill="none" stroke="#A9A7A2" strokeWidth="1" opacity="0.8" />
        <line x1="72" y1="228" x2="72" y2="286" stroke="#FFFFFF" strokeWidth="2" opacity="0.35" />
        <line x1="228" y1="228" x2="228" y2="286" stroke="#8E8C87" strokeWidth="1" opacity="0.25" />

        {/* scent accent band + wordmark on the wall */}
        <path
          d="M55,224 A95,38 0 0 0 245,224 L245,240 A95,38 0 0 1 55,240 Z"
          style={{ fill: scent.accent, transition: 'fill 0.5s' }}
        />
        <text x="150" y="290" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="12" fill="#1E3A2F" style={{ letterSpacing: '0.22em' }}>
          SENCREAM
        </text>
        <text x="150" y="302" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="7" fill="#5A655E" style={{ letterSpacing: '0.14em' }}>
          {scent.name} · {size} ml
        </text>

        {/* lid rim thickness */}
        <path d="M55,210 A95,38 0 0 0 245,210 L245,217 A95,38 0 0 1 55,217 Z" fill={`url(#${rimId})`} stroke="#8F6F3A" strokeWidth="0.6" />

        {/* lid top face in perspective */}
        <g transform="translate(150 210) scale(1 0.4)">
          <circle r="95" fill={`url(#${lidId})`} stroke="#8F6F3A" strokeWidth="1.5" />
          <circle r="88" fill="none" stroke="#F2E4C0" strokeWidth="1" opacity="0.5" />
          <circle r="80" fill="none" style={{ stroke: scent.accent, transition: 'stroke 0.5s' }} strokeWidth="5" opacity="0.85" />
          <circle r="66" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.12" />
          <text y="-46" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="14" fill="#5E4720" opacity="0.85" style={{ letterSpacing: '0.3em' }}>
            SENCREAM
          </text>
          {engravingOn && engravingText.trim() ? (
            <g fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" textAnchor="middle" style={{ letterSpacing: '0.16em' }}>
              <text x="1" y="9" fontSize="26" fill="#F0E2BC" opacity="0.9">
                {engravingText.trim()}
              </text>
              <text x="0" y="8" fontSize="26" fill="#5E4720">
                {engravingText.trim()}
              </text>
            </g>
          ) : (
            <g transform="translate(-36 -26) scale(1.5)">
              <LotusEmblem />
            </g>
          )}
          <text y="56" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="12" fill="#5E4720" opacity="0.85" style={{ letterSpacing: '0.1em' }}>
            {size} ml
          </text>
        </g>
      </g>

      {/* callout lens: top-down view of the brass lid */}
      <line x1="245" y1="205" x2="262" y2="164" stroke="#B89352" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="262" cy="100" r="66" fill="none" stroke="#E4DDD0" strokeWidth="1" />
      <circle cx="262" cy="100" r="62" fill="#FBF9F5" stroke="#B89352" strokeWidth="1.5" />
      <g clipPath={`url(#${lensClipId})`}>
        <svg x="202" y="40" width="120" height="120" viewBox="0 0 120 120">
          <LidFacetContent text={engravingOn ? engravingText : ''} gradId={`lensbrass-${uid}`} accent={scent.accent} />
        </svg>
      </g>
      <text x="262" y="182" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="8" fill="#5A655E" style={{ letterSpacing: '0.18em' }}>
        {engravingOn ? 'YOUR ENGRAVING' : 'LOTUS EMBLEM'}
      </text>
    </svg>
  )
}
