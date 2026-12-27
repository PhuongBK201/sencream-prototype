import { useId } from 'react'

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

export function FacetContent({ text, gradId }: { text: string; gradId: string }) {
  const trimmed = text.trim()
  const fontSize = trimmed.length <= 6 ? 17 : trimmed.length <= 9 ? 14 : 11.5
  return (
    <>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D3A0" />
          <stop offset="0.35" stopColor="#CBA96A" />
          <stop offset="0.55" stopColor="#B89352" />
          <stop offset="0.78" stopColor="#9A7840" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
      </defs>
      <polygon
        points="30,6 90,6 114,30 114,90 90,114 30,114 6,90 6,30"
        fill={`url(#${gradId})`}
        stroke="#8F6F3A"
        strokeWidth="1.5"
      />
      <polygon
        points="33,12 87,12 108,33 108,87 87,108 33,108 12,87 12,33"
        fill="none"
        stroke="#F2E4C0"
        strokeWidth="0.75"
        opacity="0.55"
      />
      <g stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12">
        <line x1="14" y1="42" x2="106" y2="42" />
        <line x1="10" y1="60" x2="110" y2="60" />
        <line x1="14" y1="78" x2="106" y2="78" />
      </g>
      {trimmed ? (
        <g
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="600"
          textAnchor="middle"
          style={{ letterSpacing: '0.16em' }}
        >
          <text x="60.8" y="65.8" fontSize={fontSize} fill="#F0E2BC" opacity="0.9">
            {trimmed}
          </text>
          <text x="60" y="65" fontSize={fontSize} fill="#5E4720">
            {trimmed}
          </text>
        </g>
      ) : (
        <g transform="translate(36, 44)">
          <LotusEmblem />
        </g>
      )}
    </>
  )
}

export function EngravedFacet({ text, className }: { text: string; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const trimmed = text.trim()
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={trimmed ? `Brass cap engraved with ${trimmed}` : 'Brass cap with SENCREAM lotus emblem'}
    >
      <FacetContent text={text} gradId={`brass-${uid}`} />
    </svg>
  )
}

export function LidFacetContent({
  text,
  gradId,
  accent = '#B89352',
}: {
  text: string
  gradId: string
  accent?: string
}) {
  const trimmed = text.trim()
  const fontSize = trimmed.length <= 6 ? 17 : trimmed.length <= 9 ? 14 : 11.5
  return (
    <>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D3A0" />
          <stop offset="0.35" stopColor="#CBA96A" />
          <stop offset="0.55" stopColor="#B89352" />
          <stop offset="0.78" stopColor="#9A7840" />
          <stop offset="1" stopColor="#D9BC7F" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#${gradId})`} stroke="#8F6F3A" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#F2E4C0" strokeWidth="0.75" opacity="0.55" />
      <circle cx="60" cy="60" r="46" fill="none" stroke={accent} strokeWidth="3" opacity="0.85" />
      <g stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" fill="none">
        <circle cx="60" cy="60" r="40" />
        <circle cx="60" cy="60" r="32" />
      </g>
      {trimmed ? (
        <g
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="600"
          textAnchor="middle"
          style={{ letterSpacing: '0.16em' }}
        >
          <text x="60.8" y="65.8" fontSize={fontSize} fill="#F0E2BC" opacity="0.9">
            {trimmed}
          </text>
          <text x="60" y="65" fontSize={fontSize} fill="#5E4720">
            {trimmed}
          </text>
        </g>
      ) : (
        <g transform="translate(36, 44)">
          <LotusEmblem />
        </g>
      )}
    </>
  )
}

export function EngravedLid({
  text,
  accent,
  className,
}: {
  text: string
  accent?: string
  className?: string
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const trimmed = text.trim()
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={trimmed ? `Brass lid engraved with ${trimmed}` : 'Brass lid with SENCREAM lotus emblem'}
    >
      <LidFacetContent text={text} gradId={`brass-${uid}`} accent={accent} />
    </svg>
  )
}
