import { useEffect, useId, useMemo, useState } from 'react'

const SERIF = "'Cormorant Garamond', Georgia, serif"

let measureCtx: CanvasRenderingContext2D | null | undefined
function getMeasureCtx() {
  if (measureCtx === undefined) {
    measureCtx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null
  }
  return measureCtx
}

function useFontsReady() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    document.fonts?.ready.then(() => {
      if (alive) setTick((t) => t + 1)
    })
    return () => {
      alive = false
    }
  }, [])
  return tick
}

interface Glyph {
  ch: string
  x: number
  y: number
  rot: number
  fs: number
}

// Places each glyph along a circular arc in the lid's own (foreshortened) coordinates.
function layoutArc(
  text: string,
  radius: number,
  fontSize: number,
  letterSpacing: number,
  position: 'top' | 'bottom',
  maxArc?: number,
): Glyph[] {
  const chars = Array.from(text)
  if (!chars.length) return []
  const ctx = getMeasureCtx()
  const spacing = letterSpacing * fontSize
  const widths = chars.map((ch) => {
    if (ctx) {
      ctx.font = `600 ${fontSize}px ${SERIF}`
      return ctx.measureText(ch).width
    }
    return ch === ' ' ? fontSize * 0.28 : fontSize * 0.62
  })
  const total = widths.reduce((sum, w, i) => sum + w + (i < chars.length - 1 ? spacing : 0), 0)
  const scale = maxArc ? Math.min(1, maxArc / total) : 1
  const fs = fontSize * scale
  let cursor = (-total * scale) / 2
  const out: Glyph[] = []
  chars.forEach((ch, i) => {
    const adv = (widths[i] + (i < chars.length - 1 ? spacing : 0)) * scale
    const a = (cursor + adv / 2) / radius
    if (ch.trim()) {
      const x = radius * Math.sin(a)
      const y = position === 'top' ? -radius * Math.cos(a) : radius * Math.cos(a)
      const rot = (position === 'top' ? a : -a) * (180 / Math.PI)
      out.push({ ch, x, y, rot, fs })
    }
    cursor += adv
  })
  return out
}

export interface ArcTextProps {
  text: string
  radius: number
  fontSize: number
  letterSpacing?: number
  position: 'top' | 'bottom'
  maxArc?: number
  fill: string
  opacity?: number
  filterId?: string
}

export function ArcText({
  text,
  radius,
  fontSize,
  letterSpacing = 0.16,
  position,
  maxArc,
  fill,
  opacity = 1,
  filterId,
}: ArcTextProps) {
  const tick = useFontsReady()
  const glyphs = useMemo(
    () => layoutArc(text, radius, fontSize, letterSpacing, position, maxArc),
    [text, radius, fontSize, letterSpacing, position, maxArc, tick],
  )
  if (!glyphs.length) return null
  return (
    <g fontFamily={SERIF} fontWeight="600" fill={fill} opacity={opacity} filter={filterId ? `url(#${filterId})` : undefined}>
      {glyphs.map((g, i) => (
        <text
          key={i}
          transform={`translate(${g.x.toFixed(2)} ${g.y.toFixed(2)}) rotate(${g.rot.toFixed(2)})`}
          fontSize={g.fs.toFixed(1)}
          textAnchor="middle"
        >
          {g.ch}
        </text>
      ))}
    </g>
  )
}

export function EngravedArcText({
  highlightFill = '#F7EBC9',
  highlightOpacity = 0.45,
  shadowOffset = [2, 3.5],
  ...rest
}: ArcTextProps & { highlightFill?: string; highlightOpacity?: number; shadowOffset?: [number, number] }) {
  return (
    <>
      <g transform={`translate(${shadowOffset[0]} ${shadowOffset[1]})`} opacity={highlightOpacity}>
        <ArcText {...rest} fill={highlightFill} opacity={1} />
      </g>
      <ArcText {...rest} />
    </>
  )
}

interface PetalRingProps {
  ri: number
  ro: number
  count: number
  filterId?: string
}

export function PetalRing({ ri, ro, count, filterId }: PetalRingProps) {
  const mid = (ri + ro) / 2
  const len = ro - ri
  const stepDeg = 360 / count
  const steps = Array.from({ length: count }, (_, i) => i * stepDeg)
  const hw = ((2 * Math.PI * mid) / count) * 0.34
  const petal = `M 0 ${-ro} C ${hw} ${-ro + len * 0.34} ${hw} ${-ri - len * 0.3} 0 ${-ri} C ${-hw} ${-ri - len * 0.3} ${-hw} ${-ro + len * 0.34} 0 ${-ro} Z`
  const dot = Math.max(1.6, hw * 0.26)
  const lineW = Math.max(1.6, len * 0.045)
  const layer = (fill: string, opacity: number, blend: boolean) => (
    <g
      fill={fill}
      opacity={opacity}
      style={blend ? { mixBlendMode: 'multiply' } : undefined}
      filter={filterId ? `url(#${filterId})` : undefined}
    >
      <circle r={ri - len * 0.1} fill="none" stroke={fill} strokeWidth={lineW} />
      <circle r={ro + len * 0.12} fill="none" stroke={fill} strokeWidth={lineW} />
      {steps.map((a) => (
        <path key={a} d={petal} transform={`rotate(${a})`} />
      ))}
      {steps.map((a) => (
        <circle key={a} cx="0" cy={-mid} r={dot} transform={`rotate(${a + stepDeg / 2})`} />
      ))}
    </g>
  )
  return (
    <g>
      <g transform={`translate(${len * 0.022} ${len * 0.036})`}>{layer('#F7EBC9', 0.46, false)}</g>
      {layer('#3E2C10', 0.56, true)}
    </g>
  )
}

interface MedallionProps {
  art: string
  r: number
  accent: string
}

export function Medallion({ art, r, accent }: MedallionProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const clipId = `med-${uid}`
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <circle r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <image href={art} x={-r} y={-r} width={r * 2} height={r * 2} preserveAspectRatio="xMidYMid slice" />
      </g>
      <circle r={r} fill="none" stroke="#241706" strokeOpacity="0.4" strokeWidth={r * 0.022} />
      <circle
        r={r + r * 0.034}
        fill="none"
        stroke={accent}
        strokeWidth={r * 0.036}
        opacity="0.9"
        style={{ mixBlendMode: 'multiply', transition: 'stroke 0.5s' }}
      />
    </g>
  )
}
