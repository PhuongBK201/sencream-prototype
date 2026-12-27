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
    accent: '#7C9482',
  },
  {
    id: 'coffee',
    name: 'Coconut Egg Coffee',
    viet: 'Cà Phê Trứng Dừa',
    story: 'The warm, velvety hum of a quiet Saigon morning café in a hidden alley.',
    notes: { top: 'Roasted Robusta', heart: 'Toasted Coconut Cream', base: 'Warm Vanilla Bean' },
    accent: '#8C6239',
  },
  {
    id: 'rice',
    name: 'Roasted Rice Milk',
    viet: 'Sữa Gạo Rang',
    story: 'Comforting golden harvests of the Mekong Delta — soft, powdery, and luminous.',
    notes: { top: 'Toasted Paddy Rice', heart: 'Creamy Oat & Rice Milk', base: 'Gentle Musk' },
    accent: '#C9B38C',
  },
  {
    id: 'cacao',
    name: 'Mekong Cacao',
    viet: 'Ca Cao Mê Kông',
    story: 'Sun-ripened single-origin Vietnamese cacao blended with bright orchard spice.',
    notes: { top: 'Bitter Orange Peel', heart: 'Dark Mekong Cacao', base: 'Smoked Tonka' },
    accent: '#6B4236',
  },
]

export type SizeId = '30' | '50'

export interface SizeSpec {
  ml: number
  label: string
  vnd: number
  tagline: string
  badge?: string
}

export const SIZES: Record<SizeId, SizeSpec> = {
  '30': { ml: 30, label: 'Travel Pocket', vnd: 220000, tagline: 'Fits any mini clutch' },
  '50': { ml: 50, label: 'Signature Tube', vnd: 320000, tagline: 'Carry-on approved', badge: 'Most Popular' },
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
