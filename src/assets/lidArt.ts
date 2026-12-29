import labelLotus from './label-lotus.webp'
import labelCoffee from './label-coffee.webp'
import labelRice from './label-rice.webp'
import labelCacao from './label-cacao.webp'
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

// Brass-ring proportions shared by every lid view (fractions of the outer radius R).
export const RING = {
  inner: 0.875,
  nameRadius: 0.956,
  nameSize: 0.094,
  nameSpacing: 0.085,
  nameMaxArc: 1.42,
  emblemRadius: 0.942,
  emblemScale: 0.0044,
}

