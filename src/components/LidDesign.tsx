import { useEffect, useMemo, useState } from 'react'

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
