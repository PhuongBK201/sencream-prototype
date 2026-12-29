export interface Scent {
  id: string
  name: string
  viet: string
  story: string
  notes: { top: string; heart: string; base: string }
  accent: string
}

export const SCENTS: Scent[] = [
  {
    id: 'lotus',
    name: 'Imperial Lotus Tea',
    viet: 'Trà Sen Hoàng Cung',
    story: 'Misty dawn over West Lake lotus ponds, steeped with delicate green tea.',
    notes: { top: 'Dewy Lotus Petal', heart: 'Imperial Green Tea', base: 'Soft White Cedar' },
    accent: '#D46A80',
  },
  {
    id: 'coffee',
    name: 'Coconut Egg Coffee',
    viet: 'Cà Phê Trứng Dừa',
    story: 'The warm, velvety hum of a quiet Saigon morning café in a hidden alley.',
    notes: { top: 'Roasted Robusta', heart: 'Toasted Coconut Cream', base: 'Warm Vanilla Bean' },
    accent: '#B8722D',
  },
  {
    id: 'rice',
    name: 'Vietnamese Rice',
    viet: 'Gạo Việt',
    story: 'Comforting golden harvests of the Mekong Delta — soft, powdery, and luminous.',
    notes: { top: 'Toasted Paddy Rice', heart: 'Creamy Oat & Rice Milk', base: 'Gentle Musk' },
    accent: '#D9A441',
  },
  {
    id: 'cacao',
    name: 'Mekong Salted Cacao',
    viet: 'Ca Cao Muối Mê Kông',
    story: 'Sun-ripened single-origin Vietnamese cacao finished with a bright pinch of sea salt.',
    notes: { top: 'Bitter Orange Peel', heart: 'Dark Mekong Cacao', base: 'Smoked Tonka' },
    accent: '#A32A1E',
  },
]

export type ProductId = '30' | '50' | 'gift'

export interface ProductSpec {
  name: string
  sub: string
  vnd: number
  tagline: string
  badge?: string
}

export const PRODUCTS: Record<ProductId, ProductSpec> = {
  '30': { name: '30 ml', sub: 'Travel Pocket', vnd: 220000, tagline: 'Fits any mini clutch' },
  '50': { name: '50 ml', sub: 'Signature Tin', vnd: 320000, tagline: 'Carry-on approved', badge: 'Most Popular' },
  gift: { name: 'Gift Set', sub: '4 × 30 ml · Keepsake Box', vnd: 950000, tagline: 'All four scents in one box', badge: 'Gift-Ready' },
}

export const ENGRAVING_VND = 50000
export const ENGRAVING_MAX = 12
export const ENGRAVING_PRESETS = ['SAIGON', '2027', 'WITH LOVE']

export const toUsd = (vnd: number) => Math.round(vnd / 24500)
export const fmtVnd = (vnd: number) => `${vnd.toLocaleString('en-US')} VND`

export const BUYER_REGIONS = [
  'Europe',
  'United States & Canada',
  'Japan',
  'Australia & NZ',
  'Vietnam (Local / Expat)',
  'Other',
]

export const PURCHASE_PURPOSES = ['Gift for someone', 'For myself', 'Both']

export const DISCOVERY_CHANNELS = [
  'Walking past in District 1',
  'Google Maps / Travel Blog',
  'Hotel Concierge',
  'Instagram / TikTok',
]

