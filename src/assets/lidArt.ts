import tinLotus from './tin-lotus.webp'
import tinCoffee from './tin-coffee.webp'
import tinRice from './tin-rice.webp'
import tinCacao from './tin-cacao.webp'
import lidLotus from './lid-lotus.webp'
import lidCoffee from './lid-coffee.webp'
import lidRice from './lid-rice.webp'
import lidCacao from './lid-cacao.webp'

export interface Ellipse {
  cx: number
  cy: number
  rx: number
  ry: number
}

export const TIN_PHOTO: Record<string, string> = {
  lotus: tinLotus,
  coffee: tinCoffee,
  rice: tinRice,
  cacao: tinCacao,
}

export const LID_PHOTO: Record<string, string> = {
  lotus: lidLotus,
  coffee: lidCoffee,
  rice: lidRice,
  cacao: lidCacao,
}

// Lid-rim ellipse measured on each 1024x1024 render (px = SVG viewBox units).
export const TIN_GEO: Record<string, Ellipse> = {
  lotus: { cx: 509.5, cy: 372.3, rx: 391.5, ry: 204.4 },
  coffee: { cx: 511, cy: 379.8, rx: 389, ry: 222.4 },
  rice: { cx: 508.5, cy: 372.5, rx: 391.5, ry: 216.5 },
  cacao: { cx: 509.5, cy: 384.3, rx: 388.5, ry: 227.3 },
}

export interface TinLayout {
  brand: { radius: number; fontSize: number; letterSpacing: number }
  name: { radius: number; fontSize: number; letterSpacing: number; maxArc: number }
  size: { radius: number; fontSize: number; letterSpacing: number }
  emblem: { radius: number; scale: number }
}

// Fitted to each render's plain lip channel and garland gaps (fractions of rx).
export const TIN_LAYOUT: Record<string, TinLayout> = {
  lotus: {
    brand: { radius: 0.775, fontSize: 0.115, letterSpacing: 0.26 },
    name: { radius: 0.89, fontSize: 0.125, letterSpacing: 0.1, maxArc: 0.73 },
    size: { radius: 0.953, fontSize: 0.072, letterSpacing: 0.18 },
    emblem: { radius: 0.855, scale: 0.0038 },
  },
  coffee: {
    brand: { radius: 0.82, fontSize: 0.098, letterSpacing: 0.12 },
    name: { radius: 0.88, fontSize: 0.105, letterSpacing: 0.1, maxArc: 0.74 },
    size: { radius: 0.928, fontSize: 0.06, letterSpacing: 0.16 },
    emblem: { radius: 0.837, scale: 0.0036 },
  },
  rice: {
    brand: { radius: 0.845, fontSize: 0.1, letterSpacing: 0.1 },
    name: { radius: 0.855, fontSize: 0.115, letterSpacing: 0.1, maxArc: 0.8 },
    size: { radius: 0.9, fontSize: 0.06, letterSpacing: 0.16 },
    emblem: { radius: 0.804, scale: 0.0042 },
  },
  cacao: {
    brand: { radius: 0.825, fontSize: 0.1, letterSpacing: 0.1 },
    name: { radius: 0.797, fontSize: 0.12, letterSpacing: 0.1, maxArc: 0.7 },
    size: { radius: 0.863, fontSize: 0.062, letterSpacing: 0.16 },
    emblem: { radius: 0.762, scale: 0.004 },
  },
}

export const LID_GEO: Record<string, Ellipse> = {
  lotus: { cx: 512, cy: 478.3, rx: 365, ry: 361.6 },
  coffee: { cx: 509, cy: 477, rx: 372, ry: 368.8 },
  rice: { cx: 509.5, cy: 480, rx: 368.5, ry: 366 },
  cacao: { cx: 511, cy: 480.8, rx: 366, ry: 366.4 },
}

export interface LidLayout {
  brand: { radius: number; fontSize: number; letterSpacing: number; maxArc: number }
  name: { radius: number; fontSize: number; letterSpacing: number; maxArc: number }
  size: { radius: number; fontSize: number; letterSpacing: number }
  emblem: { radius: number; scale: number; soloRadius: number; soloScale: number }
}

// Fitted to each lid render's plain ring channel and the gap between its garlands (fractions of rx).
export const LID_LAYOUT: Record<string, LidLayout> = {
  lotus: {
    brand: { radius: 0.75, fontSize: 0.113, letterSpacing: 0.24, maxArc: 0.82 },
    name: { radius: 0.805, fontSize: 0.12, letterSpacing: 0.1, maxArc: 0.758 },
    size: { radius: 0.868, fontSize: 0.072, letterSpacing: 0.18 },
    emblem: { radius: 0.755, scale: 0.0042, soloRadius: 0.7735, soloScale: 0.0065 },
  },
  coffee: {
    brand: { radius: 0.84, fontSize: 0.092, letterSpacing: 0.1, maxArc: 0.6 },
    name: { radius: 0.835, fontSize: 0.095, letterSpacing: 0.08, maxArc: 0.58 },
    size: { radius: 0.895, fontSize: 0.055, letterSpacing: 0.16 },
    emblem: { radius: 0.806, scale: 0.0038, soloRadius: 0.838, soloScale: 0.006 },
  },
  rice: {
    brand: { radius: 0.775, fontSize: 0.095, letterSpacing: 0.08, maxArc: 0.6 },
    name: { radius: 0.79, fontSize: 0.1, letterSpacing: 0.08, maxArc: 0.63 },
    size: { radius: 0.85, fontSize: 0.06, letterSpacing: 0.16 },
    emblem: { radius: 0.756, scale: 0.0038, soloRadius: 0.783, soloScale: 0.0058 },
  },
  cacao: {
    brand: { radius: 0.865, fontSize: 0.05, letterSpacing: 0.08, maxArc: 0.275 },
    name: { radius: 0.835, fontSize: 0.056, letterSpacing: 0.08, maxArc: 0.285 },
    size: { radius: 0.885, fontSize: 0.06, letterSpacing: 0.16 },
    emblem: { radius: 0.802, scale: 0.003, soloRadius: 0.836, soloScale: 0.0055 },
  },
}
