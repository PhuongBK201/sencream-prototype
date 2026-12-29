import labelLotus from './label-lotus.webp'
import labelCoffee from './label-coffee.webp'
import labelRice from './label-rice.webp'
import labelCacao from './label-cacao.webp'
import tinLotus from './tin-lotus.webp'
import tinCoffee from './tin-coffee.webp'
import tinRice from './tin-rice.webp'
import tinCacao from './tin-cacao.webp'
import lidLotus from './lid-lotus.webp'
import lidCoffee from './lid-coffee.webp'
import lidRice from './lid-rice.webp'
import lidCacao from './lid-cacao.webp'
import packaging from './packaging.webp'

export interface TinSpot {
  cx: number
  cy: number
  rx: number
  ry: number
}

export const LABEL: Record<string, string> = {
  lotus: labelLotus,
  coffee: labelCoffee,
  rice: labelRice,
  cacao: labelCacao,
}

export const PACKAGING_PHOTO = packaging
export const PACKAGING_SIZE = 1254

// Tin centres and outer radii measured on the 1254 px packaging photo.
export const PACK_SPOTS: Record<string, TinSpot> = {
  coffee: { cx: 232.5, cy: 837.5, rx: 136.5, ry: 140.5 },
  lotus: { cx: 504, cy: 836.5, rx: 131, ry: 139.5 },
  cacao: { cx: 772, cy: 836, rx: 130, ry: 139 },
  rice: { cx: 1037.5, cy: 835.5, rx: 129.5, ry: 139 },
}

// Engraving placement on a lid, as fractions of the outer radius R.
export interface RingLayout {
  name: { radius: number; fontSize: number; letterSpacing: number; maxArc: number }
  emblem: { radius: number; scale: number }
}

// Brass-ring proportions on the packaging photo (plain ring band is narrow there).
export const RING: RingLayout = {
  name: { radius: 0.956, fontSize: 0.094, letterSpacing: 0.085, maxArc: 1.42 },
  emblem: { radius: 0.942, scale: 0.0044 },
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

// All four renders are edits of one tin, so they share the same geometry.
// Lid top-face ellipse on the 1024x1024 tin render (the bottom edge of the face sits above
// the silhouette, on the lid's outer ridge).
export const TIN_GEO: TinSpot = { cx: 515.2, cy: 416.1, rx: 360, ry: 271.9 }

// Engraving fitted to the middle of the render's narrow brass ring band.
export const TIN_LAYOUT: RingLayout = {
  name: { radius: 0.965, fontSize: 0.12, letterSpacing: 0.09, maxArc: 1.0 },
  emblem: { radius: 0.925, scale: 0.0036 },
}

// Top-down lid renders: the face circle is centred at (512, 512) with radius 360.
export const LID_GEO: TinSpot = { cx: 512.1, cy: 512.4, rx: 360, ry: 360 }

export const LID_LAYOUT: RingLayout = {
  name: { radius: 0.924, fontSize: 0.135, letterSpacing: 0.09, maxArc: 1.05 },
  emblem: { radius: 0.88, scale: 0.003 },
}

