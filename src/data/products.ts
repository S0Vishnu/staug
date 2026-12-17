export type PaintOption = {
  id: string
  label: string
  base: string
  highlight: string
  shadow: string
  delta: number
}

export type WheelOption = {
  id: string
  label: string
  color: string
  sheen: string
  delta: number
}

export const carSpec = {
  category: 'Automotive Twin',
  name: 'Grand Tourer Coupe',
  basePrice: 4850000,
  paints: [
    {
      id: 'obsidian',
      label: 'Obsidian Black',
      base: '#1c1d21',
      highlight: '#494c57',
      shadow: '#0c0d10',
      delta: 0,
    },
    {
      id: 'gold',
      label: 'Champagne Gold',
      base: '#a38136',
      highlight: '#f1dfa6',
      shadow: '#543f14',
      delta: 140000,
    },
    {
      id: 'ivory',
      label: 'Ivory Pearl',
      base: '#d8d0c0',
      highlight: '#fffdf8',
      shadow: '#8f8778',
      delta: 90000,
    },
    {
      id: 'cobalt',
      label: 'Midnight Slate',
      base: '#233142',
      highlight: '#4b6584',
      shadow: '#101822',
      delta: 110000,
    },
  ] satisfies PaintOption[],
  wheels: [
    { id: 'gold', label: 'Brushed Gold', color: '#c9a54c', sheen: '#f1dfa6', delta: 85000 },
    { id: 'silver', label: 'Satin Alloy', color: '#aeb4bc', sheen: '#f0f3f7', delta: 0 },
    { id: 'stealth', label: 'Matte Black', color: '#222327', sheen: '#52555e', delta: 45000 },
  ] satisfies WheelOption[],
}

export function formatInr(amount: number) {
  return `₹${(amount / 100000).toFixed(2)} L`
}
