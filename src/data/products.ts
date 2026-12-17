export type ProductId = 'door' | 'island' | 'luminaire'

export type ViewMode = 'studio' | 'exploded' | 'dimensions'

export type MaterialOption = {
  id: string
  code: string
  label: string
  base: string
  highlight: string
  grain: string
  delta: number
}

export type TrimOption = {
  id: string
  code: string
  label: string
  color: string
  sheen: string
  delta: number
}

export type VariantOption = {
  id: string
  code: string
  label: string
  dims: string
  specValue: string
  delta: number
}

export type ProductSpec = {
  id: ProductId
  code: string
  name: string
  category: string
  basePrice: number
  leadTime: string
  materialLabel: string
  trimLabel: string
  materials: MaterialOption[]
  trims: TrimOption[]
  variants: VariantOption[]
}

export const products: ProductSpec[] = [
  {
    id: 'door',
    code: 'PD',
    name: 'Architectural Pivot Door',
    category: 'Joinery Twin',
    basePrice: 245000,
    leadTime: '4–5 weeks',
    materialLabel: 'Finish',
    trimLabel: 'Hardware',
    materials: [
      { id: 'walnut', code: 'WAL', label: 'Smoked Walnut', base: '#4b3324', highlight: '#7d573e', grain: '#2d1c12', delta: 0 },
      { id: 'travertine', code: 'TRV', label: 'Travertine', base: '#b4a58d', highlight: '#d9ccb6', grain: '#8d7f6a', delta: 38000 },
      { id: 'charcoal', code: 'CHR', label: 'Charcoal', base: '#232428', highlight: '#454851', grain: '#141518', delta: 18000 },
      { id: 'ivory', code: 'IVR', label: 'Ivory Lacquer', base: '#dcd4c4', highlight: '#f4efe4', grain: '#b7ae9c', delta: 12000 },
    ],
    trims: [
      { id: 'brass', code: 'BRS', label: 'Brushed Brass', color: '#c9a54c', sheen: '#f1dfa6', delta: 0 },
      { id: 'obsidian', code: 'OBS', label: 'Matte Obsidian', color: '#1b1b1e', sheen: '#494952', delta: 0 },
      { id: 'nickel', code: 'NCK', label: 'Satin Nickel', color: '#aeb4bc', sheen: '#e7eaee', delta: 8000 },
    ],
    variants: [
      { id: 'std', code: '120', label: '1200 mm', dims: '1200 × 2400 mm', specValue: '105° concealed pivot', delta: 0 },
      { id: 'grd', code: '150', label: '1500 mm', dims: '1500 × 2700 mm', specValue: 'Hydraulic soft-close', delta: 48000 },
      { id: 'mnm', code: '180', label: '1800 mm', dims: '1800 × 3000 mm', specValue: 'Heavy-duty hydraulic', delta: 95000 },
    ],
  },
  {
    id: 'island',
    code: 'KI',
    name: 'Monolith Kitchen Island',
    category: 'Interior Fitment Twin',
    basePrice: 580000,
    leadTime: '6–8 weeks',
    materialLabel: 'Cabinetry',
    trimLabel: 'Worktop',
    materials: [
      { id: 'walnut', code: 'WAL', label: 'Smoked Walnut', base: '#4b3324', highlight: '#7d573e', grain: '#2d1c12', delta: 0 },
      { id: 'oak', code: 'OAK', label: 'Greige Oak', base: '#877764', highlight: '#b5a490', grain: '#5e5143', delta: 0 },
      { id: 'charcoal', code: 'CHR', label: 'Charcoal', base: '#232428', highlight: '#454851', grain: '#141518', delta: 24000 },
      { id: 'sage', code: 'SGE', label: 'Sage', base: '#475448', highlight: '#6d7e6f', grain: '#2b342c', delta: 16000 },
    ],
    trims: [
      { id: 'calacatta', code: 'CAL', label: 'Calacatta Gold', color: '#e6dfd1', sheen: '#c9a54c', delta: 0 },
      { id: 'marquina', code: 'NER', label: 'Nero Marquina', color: '#1b1a1d', sheen: '#d8b865', delta: 35000 },
      { id: 'bronze', code: 'BRZ', label: 'Brushed Bronze', color: '#9c7d48', sheen: '#e7cf93', delta: 42000 },
    ],
    variants: [
      { id: 'compact', code: '240', label: '2400 mm', dims: '2400 × 1000 mm', specValue: '3 modular bays', delta: 0 },
      { id: 'entertainer', code: '300', label: '3000 mm', dims: '3000 × 1100 mm', specValue: '4 modular bays', delta: 110000 },
      { id: 'gallery', code: '360', label: '3600 mm', dims: '3600 × 1200 mm', specValue: '5 modular bays', delta: 195000 },
    ],
  },
  {
    id: 'luminaire',
    code: 'LL',
    name: 'Atelier Linear Luminaire',
    category: 'Lighting Twin',
    basePrice: 135000,
    leadTime: '3 weeks',
    materialLabel: 'Body',
    trimLabel: 'Hardware',
    materials: [
      { id: 'gold', code: 'GLD', label: 'Champagne Gold', base: '#c9a54c', highlight: '#f1dfa6', grain: '#8a6c25', delta: 0 },
      { id: 'obsidian', code: 'OBS', label: 'Matte Obsidian', base: '#1e1f23', highlight: '#494b54', grain: '#101114', delta: 0 },
      { id: 'bronze', code: 'BRZ', label: 'Aged Bronze', base: '#6d5336', highlight: '#a88459', grain: '#3e2d1b', delta: 12000 },
      { id: 'alabaster', code: 'ALB', label: 'Raw Alabaster', base: '#e5ddcb', highlight: '#fffdf8', grain: '#bfb39a', delta: 28000 },
    ],
    trims: [
      { id: 'brass', code: 'BRS', label: 'Brushed Brass', color: '#c9a54c', sheen: '#f1dfa6', delta: 0 },
      { id: 'steel', code: 'STL', label: 'Blackened Steel', color: '#26262a', sheen: '#595962', delta: 0 },
      { id: 'nickel', code: 'NCK', label: 'Satin Nickel', color: '#b4bac2', sheen: '#e9ecef', delta: 6000 },
    ],
    variants: [
      { id: '1500', code: '150', label: '1500 mm', dims: '1500 × 85 mm', specValue: '36 W · 2700K', delta: 0 },
      { id: '2200', code: '220', label: '2200 mm', dims: '2200 × 85 mm', specValue: '54 W · 2700K', delta: 34000 },
      { id: '3000', code: '300', label: '3000 mm', dims: '3000 × 95 mm', specValue: '72 W · 3000K', delta: 68000 },
    ],
  },
]

export function formatInr(amount: number) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`
  }
  return `₹${amount.toLocaleString('en-IN')}`
}
