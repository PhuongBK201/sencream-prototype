import { LABEL } from '../assets/lidArt'
import { RingFace } from './RingLid'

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
  const label = LABEL[scentId] ?? LABEL.lotus
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className ?? ''}`}
      role="img"
      aria-label={trimmed ? `Brass ring engraved with ${trimmed}` : 'Brass ring with lotus emblem'}
    >
      <svg viewBox="-104 -104 208 208" className="block h-full w-full" aria-hidden="true">
        <RingFace R={100} label={label} text={trimmed} blur={0.35} />
      </svg>
    </div>
  )
}

