import { Children, cloneElement, isValidElement } from 'react'
import type { CSSProperties, ReactElement, ReactNode } from 'react'

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

/** Split `count` items into the fewest rows of at most `maxCols`, as evenly as possible (7 → 4+3, 5 → 3+2, 6 → 3+3). */
export function evenRows(count: number, maxCols: number): number[] {
  if (count <= 0) return []
  const rows = Math.ceil(count / maxCols)
  const base = Math.floor(count / rows)
  const extra = count % rows
  return Array.from({ length: rows }, (_, index) => (index < extra ? base + 1 : base))
}

type Props = {
  className: string
  /** Most columns allowed on wide screens. */
  maxCols?: number
  children: ReactNode
}

/**
 * Grid whose rows are always full: a short last row is shared out evenly (its tiles grow wider)
 * instead of leaving an empty gap. Responsive rules live in `.even-grid` (system.css).
 */
export function EvenGrid({ className, maxCols = 4, children }: Props) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ style?: CSSProperties }>[]
  const rows = evenRows(items.length, maxCols)
  const cols = rows.reduce((acc, size) => (acc * size) / gcd(acc, size), 1)

  let index = 0
  const placed = rows.flatMap((size) => {
    const span = cols / size
    return Array.from({ length: size }, () => {
      const item = items[index++]
      return cloneElement(item, { style: { ...item.props.style, gridColumn: `span ${span}` } })
    })
  })

  return (
    <div className={`${className} even-grid`} style={{ '--cols': cols } as CSSProperties}>
      {placed}
    </div>
  )
}
