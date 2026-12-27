import { useId } from 'react'
import type { Scent, SizeId } from '../data'
import { FacetContent, LotusEmblem } from './BrassBits'

interface Props {
  scent: Scent
  size: SizeId
  engravingOn: boolean
  engravingText: string
}

function wrapName(name: string): [string, string] {
  const words = name.split(' ')
  if (words.length <= 2) return [name, '']
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
}

export default function TubeVisualizer({ scent, size, engravingOn, engravingText }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const aluId = `alu-${uid}`
  const capId = `cap-${uid}`
  const lensClipId = `lens-${uid}`
  const [line1, line2] = wrapName(scent.name)
  const scale = size === '30' ? 0.9 : 1
  const label = `SENCREAM ${scent.name} hand cream, ${size} ml aluminum tube with brass cap${
    engravingOn && engravingText.trim() ? `, engraved ${engravingText.trim()}` : ''
  }`

  return (
    <svg viewBox="0 0 340 500" className="mx-auto w-full max-w-105" role="img" aria-label={label}>
      <defs>
        <linearGradient id={aluId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CFCDC8" />
          <stop offset="0.22" stopColor="#F4F2ED" />
          <stop offset="0.5" stopColor="#E6E4DF" />
          <stop offset="0.8" stopColor="#D5D3CE" />
          <stop offset="1" stopColor="#C2C0BB" />
        </linearGradient>
        <linearGradient id={capId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9A7840" />
          <stop offset="0.25" stopColor="#E3C88F" />
          <stop offset="0.5" stopColor="#B89352" />
          <stop offset="0.78" stopColor="#8F6F3A" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
        <clipPath id={lensClipId}>
          <circle cx="262" cy="100" r="61" />
        </clipPath>
        <clipPath id={`label-${uid}`}>
          <rect x="112" y="210" width="76" height="180" rx="6" />
        </clipPath>
      </defs>

      <ellipse cx="150" cy="470" rx="72" ry="10" fill="#1E3A2F" opacity="0.08" />

      <g
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '150px 468px',
          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <rect x="104" y="440" width="92" height="16" rx="3" fill={`url(#${aluId})`} stroke="#B3B1AC" strokeWidth="0.75" />
        <g stroke="#A9A7A2" strokeWidth="0.75" opacity="0.7">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={112 + i * 8} y1="443" x2={112 + i * 8} y2="453" />
          ))}
        </g>

        <rect x="104" y="172" width="92" height="270" rx="16" fill={`url(#${aluId})`} stroke="#B3B1AC" strokeWidth="0.75" />
        <line x1="124" y1="184" x2="124" y2="432" stroke="#FFFFFF" strokeWidth="2" opacity="0.35" />
        <line x1="182" y1="184" x2="182" y2="432" stroke="#8E8C87" strokeWidth="1" opacity="0.25" />

        <path d="M110 176 C112 152 134 142 150 142 C166 142 188 152 190 176 Z" fill={`url(#${aluId})`} stroke="#B3B1AC" strokeWidth="0.75" />
        <rect x="136" y="130" width="28" height="18" rx="3" fill="#CFCDC8" stroke="#B3B1AC" strokeWidth="0.75" />

        <polygon
          points="122,64 178,64 190,76 190,124 178,136 122,136 110,124 110,76"
          fill={`url(#${capId})`}
          stroke="#8F6F3A"
          strokeWidth="1"
        />
        <g stroke="#8F6F3A" strokeWidth="0.75" opacity="0.45">
          <line x1="128" y1="66" x2="128" y2="134" />
          <line x1="150" y1="64" x2="150" y2="136" />
          <line x1="172" y1="66" x2="172" y2="134" />
        </g>
        <line x1="116" y1="72" x2="184" y2="72" stroke="#F2E4C0" strokeWidth="1" opacity="0.6" />

        <rect x="112" y="210" width="76" height="180" rx="6" fill="#FBF9F5" stroke="#E4DDD0" strokeWidth="1" />
        <g clipPath={`url(#label-${uid})`}>
          <rect x="112" y="210" width="76" height="8" style={{ fill: scent.accent, transition: 'fill 0.5s' }} />
          <rect x="112" y="382" width="76" height="8" style={{ fill: scent.accent, transition: 'fill 0.5s' }} opacity="0.7" />
        </g>
        <text x="150" y="242" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="13" fill="#1E3A2F" style={{ letterSpacing: '0.22em' }}>
          SENCREAM
        </text>
        <line x1="124" y1="252" x2="176" y2="252" stroke="#B89352" strokeWidth="0.75" opacity="0.7" />
        <text x="150" y="272" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="11.5" fill="#1E3A2F">
          {line1}
        </text>
        {line2 && (
          <text x="150" y="286" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="11.5" fill="#1E3A2F">
            {line2}
          </text>
        )}
        <text x="150" y={line2 ? 302 : 292} textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontSize="8" fill="#5A655E">
          {scent.viet}
        </text>
        <g transform={`translate(138, ${line2 ? 310 : 300}) scale(0.5)`} opacity="0.9">
          <LotusEmblem fill="#B89352" />
        </g>
        <text x="150" y="352" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="12" fill="#1E3A2F" style={{ letterSpacing: '0.1em' }}>
          {size} ml
        </text>
        <text x="150" y="366" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="6.5" fill="#5A655E" style={{ letterSpacing: '0.3em' }}>
          HAND CREAM
        </text>
      </g>

      <line x1="190" y1="100" x2="201" y2="100" stroke="#B89352" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="262" cy="100" r="66" fill="none" stroke="#E4DDD0" strokeWidth="1" />
      <circle cx="262" cy="100" r="62" fill="#FBF9F5" stroke="#B89352" strokeWidth="1.5" />
      <g clipPath={`url(#${lensClipId})`}>
        <svg x="202" y="40" width="120" height="120" viewBox="0 0 120 120">
          <FacetContent text={engravingOn ? engravingText : ''} gradId={`lensbrass-${uid}`} />
        </svg>
      </g>
      <text x="262" y="182" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="8" fill="#5A655E" style={{ letterSpacing: '0.18em' }}>
        {engravingOn ? 'YOUR ENGRAVING' : 'LOTUS EMBLEM'}
      </text>
    </svg>
  )
}
