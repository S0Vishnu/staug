import { useMemo, useState } from 'react'
import { Button } from '../../components/Button'
import {
  formatInr,
  products,
  type MaterialOption,
  type ProductId,
  type ProductSpec,
  type TrimOption,
  type VariantOption,
  type ViewMode,
} from '../../data/products'

const viewModes: { id: ViewMode; label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'exploded', label: 'Exploded' },
  { id: 'dimensions', label: 'Dimensions' },
]

type SelectionState = Record<
  ProductId,
  {
    material: string
    trim: string
    variant: string
  }
>

const defaultSelections: SelectionState = {
  door: { material: 'walnut', trim: 'brass', variant: 'grd' },
  island: { material: 'walnut', trim: 'calacatta', variant: 'entertainer' },
  luminaire: { material: 'gold', trim: 'brass', variant: '2200' },
}

export function ProductConfigurator() {
  const [productId, setProductId] = useState<ProductId>('door')
  const [selections, setSelections] = useState<SelectionState>(defaultSelections)
  const [viewMode, setViewMode] = useState<ViewMode>('studio')

  const product = products.find((item) => item.id === productId) ?? products[0]
  const sel = selections[product.id]

  const material = product.materials.find((m) => m.id === sel.material) ?? product.materials[0]
  const trim = product.trims.find((t) => t.id === sel.trim) ?? product.trims[0]
  const variant = product.variants.find((v) => v.id === sel.variant) ?? product.variants[0]

  const totalPrice = useMemo(
    () => product.basePrice + material.delta + trim.delta + variant.delta,
    [product.basePrice, material.delta, trim.delta, variant.delta],
  )

  const specCode = `${product.code}-${material.code}-${trim.code}-${variant.code}`

  function updateField(field: keyof SelectionState[ProductId], value: string) {
    setSelections((prev) => ({
      ...prev,
      [product.id]: {
        ...prev[product.id],
        [field]: value,
      },
    }))
  }

  function resetCurrent() {
    setSelections((prev) => ({
      ...prev,
      [product.id]: defaultSelections[product.id],
    }))
    setViewMode('studio')
  }

  return (
    <div className="stack stack-lg">
      <div className="steps-nav" role="tablist" aria-label="Product twin models">
        {products.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            className={productId === item.id ? 'step step-on' : 'step'}
            aria-selected={productId === item.id}
            onClick={() => setProductId(item.id)}
          >
            <span style={{ opacity: 0.7 }}>0{index + 1}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="cfg-frame">
        <div className="cfg-stage">
          <div className="cfg-grid-bg" aria-hidden="true" />
          <div className="hud-chip" style={{ top: 18, left: 18 }}>
            <span className="live-dot" />
            PRODUCT TWIN
          </div>

          <div className="cfg-hud-modes" role="group" aria-label="Inspection mode">
            {viewModes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={viewMode === mode.id ? 'cfg-chip cfg-chip-on' : 'cfg-chip'}
                aria-pressed={viewMode === mode.id}
                onClick={() => setViewMode(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="cfg-viewport">
            <ProductSvg
              product={product}
              material={material}
              trim={trim}
              variant={variant}
              viewMode={viewMode}
            />
          </div>
        </div>

        <aside className="cfg-aside">
          <div className="plot-intro">
            <p className="eyebrow">{product.category}</p>
            <h3 className="serif-title">{product.name}</h3>
            <span className="demo-tag">Demo data</span>
          </div>

          <div className="cfg-group">
            <div className="cfg-label-row">
              <span>{product.materialLabel}</span>
              <strong className="cfg-current">{material.label}</strong>
            </div>
            <div className="cfg-swatches">
              {product.materials.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={material.id === item.id ? 'cfg-swatch is-on' : 'cfg-swatch'}
                  aria-label={`${product.materialLabel}: ${item.label}`}
                  aria-pressed={material.id === item.id}
                  onClick={() => updateField('material', item.id)}
                  title={item.label}
                >
                  <span
                    className="cfg-swatch-fill"
                    style={{ background: `linear-gradient(135deg, ${item.highlight}, ${item.base})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="cfg-group">
            <div className="cfg-label-row">
              <span>{product.trimLabel}</span>
              <strong className="cfg-current">{trim.label}</strong>
            </div>
            <div className="cfg-swatches">
              {product.trims.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={trim.id === item.id ? 'cfg-swatch is-on' : 'cfg-swatch'}
                  aria-label={`${product.trimLabel}: ${item.label}`}
                  aria-pressed={trim.id === item.id}
                  onClick={() => updateField('trim', item.id)}
                  title={item.label}
                >
                  <span
                    className="cfg-swatch-fill"
                    style={{ background: `linear-gradient(135deg, ${item.sheen}, ${item.color})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="cfg-group">
            <div className="cfg-label-row">
              <span>Size</span>
            </div>
            <div className="cfg-options">
              {product.variants.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={variant.id === item.id ? 'cfg-opt is-on' : 'cfg-opt'}
                  aria-pressed={variant.id === item.id}
                  onClick={() => updateField('variant', item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="selected">
            <div className="sel-top">
              <div>
                <p className="fine">Configured spec</p>
                <p className="sel-name" style={{ fontSize: 19 }}>{specCode}</p>
              </div>
              <button type="button" className="cfg-reset" onClick={resetCurrent}>
                Reset
              </button>
            </div>
            <dl className="facts">
              <div><dt>Dimensions</dt><dd>{variant.dims}</dd></div>
              <div><dt>Lead time</dt><dd>{product.leadTime}</dd></div>
            </dl>
            <div className="price-row">
              <span className="quiet">Indicative price</span>
              <span className="sel-price">{formatInr(totalPrice)}</span>
            </div>
          </div>

          <div>
            <Button to="/spatial#contact" size="sm">Request twin build →</Button>
          </div>
        </aside>
      </div>
    </div>
  )
}

type SvgProps = {
  product: ProductSpec
  material: MaterialOption
  trim: TrimOption
  variant: VariantOption
  viewMode: ViewMode
}

function ProductSvg({ product, material, trim, variant, viewMode }: SvgProps) {
  const exploded = viewMode === 'exploded'
  const showDims = viewMode === 'dimensions'

  if (product.id === 'door') {
    const scaleIndex = product.variants.findIndex((v) => v.id === variant.id)
    const doorWidth = scaleIndex === 0 ? 170 : scaleIndex === 1 ? 202 : 234
    const doorHeight = scaleIndex === 0 ? 316 : scaleIndex === 1 ? 344 : 368
    const x = 320 - doorWidth / 2
    const y = 246 - doorHeight / 2

    const frameOffset = exploded ? -32 : 0
    const handleOffset = exploded ? 48 : 0

    return (
      <svg className="cfg-svg" viewBox="0 0 640 480" role="img" aria-label={`${product.name} in ${material.label} with ${trim.label} hardware`}>
        <defs>
          <linearGradient id="doorBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={material.highlight} />
            <stop offset="55%" stopColor={material.base} />
            <stop offset="100%" stopColor={material.grain} />
          </linearGradient>
          <linearGradient id="doorTrimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={trim.sheen} />
            <stop offset="100%" stopColor={trim.color} />
          </linearGradient>
          <radialGradient id="studioGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="rgba(216,184,101,0.16)" />
            <stop offset="100%" stopColor="rgba(11,11,12,0)" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="640" height="480" fill="url(#studioGlow)" />
        <ellipse cx="320" cy={y + doorHeight + 22} rx={doorWidth * 0.85} ry="13" fill="rgba(0,0,0,0.65)" />
        <line x1="70" y1={y + doorHeight + 20} x2="570" y2={y + doorHeight + 20} stroke="rgba(244,239,228,0.12)" strokeWidth="1" />

        <g transform={`translate(${frameOffset}, ${exploded ? -10 : 0})`} className="cfg-layer">
          <rect
            x={x - 16}
            y={y - 16}
            width={doorWidth + 32}
            height={doorHeight + 24}
            fill="none"
            stroke="url(#doorTrimGrad)"
            strokeWidth="8"
          />
          <rect
            x={x - 10}
            y={y - 10}
            width={doorWidth + 20}
            height={doorHeight + 12}
            fill="#0c0b0e"
            stroke="rgba(244,239,228,0.16)"
            strokeWidth="1"
          />
        </g>

        <g className="cfg-layer">
          <rect
            x={x}
            y={y}
            width={doorWidth}
            height={doorHeight}
            fill="url(#doorBodyGrad)"
            stroke="rgba(244,239,228,0.22)"
            strokeWidth="1.2"
          />
          {Array.from({ length: 7 }, (_, i) => {
            const gx = x + ((i + 1) * doorWidth) / 8
            return (
              <line
                key={i}
                x1={gx}
                y1={y + 6}
                x2={gx}
                y2={y + doorHeight - 6}
                stroke={material.grain}
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            )
          })}
          <rect x={x + doorWidth * 0.32} y={y + 2} width="2.5" height={doorHeight - 4} fill="url(#doorTrimGrad)" />
          <polygon
            points={`${x + doorWidth},${y} ${x + doorWidth + 10},${y + 6} ${x + doorWidth + 10},${y + doorHeight + 6} ${x + doorWidth},${y + doorHeight}`}
            fill={material.grain}
            stroke="rgba(244,239,228,0.14)"
            strokeWidth="0.8"
          />
        </g>

        <g transform={`translate(${handleOffset}, ${exploded ? 8 : 0})`} className="cfg-layer">
          <rect
            x={x + doorWidth - 30}
            y={y + doorHeight * 0.22}
            width="8"
            height={doorHeight * 0.56}
            rx="2"
            fill="url(#doorTrimGrad)"
          />
          <rect x={x + doorWidth - 34} y={y + doorHeight * 0.28} width="6" height="3" fill={trim.sheen} />
          <rect x={x + doorWidth - 34} y={y + doorHeight * 0.72} width="6" height="3" fill={trim.sheen} />
          <rect x={x + 22} y={y - 6} width="12" height="6" fill="url(#doorTrimGrad)" />
          <rect x={x + 22} y={y + doorHeight} width="12" height="6" fill="url(#doorTrimGrad)" />
        </g>

        {exploded && (
          <g className="cfg-callouts">
            <line x1={x - 18 + frameOffset} y1={y + 34} x2="92" y2={y + 34} stroke="#c9a54c" strokeDasharray="3 3" />
            <text x="86" y={y + 30} textAnchor="end">PORTAL FRAME</text>
            <line x1={x + doorWidth + handleOffset - 22} y1={y + doorHeight * 0.45} x2="544" y2={y + doorHeight * 0.45} stroke="#c9a54c" strokeDasharray="3 3" />
            <text x="550" y={y + doorHeight * 0.45 + 4} textAnchor="start">HARDWARE</text>
          </g>
        )}

        {showDims && (
          <g className="cfg-dims">
            <line x1={x} y1={y - 26} x2={x + doorWidth} y2={y - 26} stroke="#ddb644" strokeWidth="1.2" />
            <line x1={x} y1={y - 32} x2={x} y2={y - 20} stroke="#ddb644" strokeWidth="1.2" />
            <line x1={x + doorWidth} y1={y - 32} x2={x + doorWidth} y2={y - 20} stroke="#ddb644" strokeWidth="1.2" />
            <text x="320" y={y - 34} textAnchor="middle">{variant.label.toUpperCase()} WIDTH</text>
            <text x="320" y={y + doorHeight + 44} textAnchor="middle">{variant.dims.toUpperCase()} · {variant.specValue.toUpperCase()}</text>
          </g>
        )}
      </svg>
    )
  }

  if (product.id === 'island') {
    const scaleIndex = product.variants.findIndex((v) => v.id === variant.id)
    const width = scaleIndex === 0 ? 310 : scaleIndex === 1 ? 370 : 426
    const bays = scaleIndex === 0 ? 3 : scaleIndex === 1 ? 4 : 5
    const x = 320 - width / 2
    const y = 178
    const height = 148

    const topLift = exploded ? -42 : 0
    const plinthDrop = exploded ? 24 : 0

    return (
      <svg className="cfg-svg" viewBox="0 0 640 480" role="img" aria-label={`${product.name} in ${material.label} with ${trim.label} worktop`}>
        <defs>
          <linearGradient id="islandBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={material.highlight} />
            <stop offset="60%" stopColor={material.base} />
            <stop offset="100%" stopColor={material.grain} />
          </linearGradient>
          <linearGradient id="worktopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={trim.sheen} />
            <stop offset="50%" stopColor={trim.color} />
            <stop offset="100%" stopColor={trim.sheen} />
          </linearGradient>
        </defs>

        <ellipse cx="320" cy={y + height + 34} rx={width * 0.58} ry="15" fill="rgba(0,0,0,0.65)" />
        <ellipse cx="320" cy={y + height + 18 + plinthDrop} rx={width * 0.48} ry="9" fill="rgba(221,182,68,0.28)" />

        <g transform={`translate(0, ${plinthDrop})`} className="cfg-layer">
          <rect
            x={x + 18}
            y={y + height - 14}
            width={width - 36}
            height="18"
            fill="#101012"
            stroke="#ddb644"
            strokeWidth="1.2"
          />
        </g>

        <g className="cfg-layer">
          <rect
            x={x + 8}
            y={y + 20}
            width={width - 16}
            height={height - 32}
            fill="url(#islandBodyGrad)"
            stroke="rgba(244,239,228,0.22)"
            strokeWidth="1.2"
          />
          {Array.from({ length: bays }, (_, idx) => {
            const bayW = (width - 16) / bays
            const bx = x + 8 + idx * bayW
            return (
              <g key={idx}>
                <rect x={bx + 4} y={y + 26} width={bayW - 8} height={height - 44} fill="none" stroke={material.grain} strokeWidth="1.4" />
                <line x1={bx + bayW * 0.35} y1={y + 34} x2={bx + bayW * 0.65} y2={y + 34} stroke={trim.sheen} strokeWidth="2" opacity="0.7" />
              </g>
            )
          })}
          <polygon
            points={`${x + width - 8},${y + 20} ${x + width + 18},${y + 8} ${x + width + 18},${y + height - 24} ${x + width - 8},${y + height - 12}`}
            fill={material.grain}
            stroke="rgba(244,239,228,0.14)"
          />
        </g>

        <g transform={`translate(0, ${topLift})`} className="cfg-layer">
          <polygon
            points={`${x - 6},${y + 6} ${x + 22},${y - 12} ${x + width + 26},${y - 12} ${x + width + 6},${y + 6}`}
            fill="url(#worktopGrad)"
            stroke="rgba(244,239,228,0.28)"
            strokeWidth="1"
          />
          <rect x={x - 6} y={y + 6} width={width + 12} height="16" fill="url(#worktopGrad)" stroke="rgba(244,239,228,0.25)" strokeWidth="1" />
          <rect x={x + 42} y={y - 6} width="92" height="8" rx="1" fill="#141418" stroke="#c9a54c" strokeWidth="0.9" />
        </g>

        {exploded && (
          <g className="cfg-callouts">
            <line x1="320" y1={y + topLift - 14} x2="320" y2={y + topLift - 36} stroke="#c9a54c" strokeDasharray="3 3" />
            <text x="320" y={y + topLift - 42} textAnchor="middle">MONOLITH WORKTOP</text>
            <line x1="320" y1={y + height + plinthDrop + 6} x2="320" y2={y + height + plinthDrop + 32} stroke="#c9a54c" strokeDasharray="3 3" />
            <text x="320" y={y + height + plinthDrop + 46} textAnchor="middle">RECESSED PLINTH</text>
          </g>
        )}

        {showDims && (
          <g className="cfg-dims">
            <line x1={x} y1={y - 30} x2={x + width} y2={y - 30} stroke="#ddb644" strokeWidth="1.2" />
            <line x1={x} y1={y - 36} x2={x} y2={y - 24} stroke="#ddb644" strokeWidth="1.2" />
            <line x1={x + width} y1={y - 36} x2={x + width} y2={y - 24} stroke="#ddb644" strokeWidth="1.2" />
            <text x="320" y={y - 40} textAnchor="middle">{variant.label.toUpperCase()} SPAN · {bays} BAYS</text>
            <text x="320" y={y + height + 54} textAnchor="middle">{variant.dims.toUpperCase()}</text>
          </g>
        )}
      </svg>
    )
  }

  const scaleIndex = product.variants.findIndex((v) => v.id === variant.id)
  const span = scaleIndex === 0 ? 280 : scaleIndex === 1 ? 370 : 456
  const drops = scaleIndex === 2 ? 3 : 2
  const x = 320 - span / 2
  const barY = 224

  const canopyLift = exploded ? -28 : 0
  const rodOffset = exploded ? -12 : 0
  const lensDrop = exploded ? 34 : 0

  return (
    <svg className="cfg-svg" viewBox="0 0 640 480" role="img" aria-label={`${product.name} in ${material.label} with ${trim.label} canopy`}>
      <defs>
        <linearGradient id="lumBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={material.highlight} />
          <stop offset="50%" stopColor={material.base} />
          <stop offset="100%" stopColor={material.grain} />
        </linearGradient>
        <linearGradient id="lumTrimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={trim.color} />
          <stop offset="50%" stopColor={trim.sheen} />
          <stop offset="100%" stopColor={trim.color} />
        </linearGradient>
        <radialGradient id="lumBeam" cx="50%" cy="15%" r="65%">
          <stop offset="0%" stopColor="rgba(221,170,68,0.42)" />
          <stop offset="100%" stopColor="rgba(11,11,12,0)" />
        </radialGradient>
      </defs>

      <polygon
        points={`${x + 12},${barY + 26 + lensDrop} ${x + span - 12},${barY + 26 + lensDrop} ${x + span + 70},416 ${x - 70},416`}
        fill="url(#lumBeam)"
      />

      <g transform={`translate(0, ${canopyLift})`} className="cfg-layer">
        <line x1="80" y1="88" x2="560" y2="88" stroke="rgba(244,239,228,0.16)" strokeWidth="1" />
        <rect x={320 - span * 0.28} y="88" width={span * 0.56} height="14" rx="2" fill="url(#lumTrimGrad)" />
      </g>

      <g transform={`translate(0, ${rodOffset})`} className="cfg-layer">
        {Array.from({ length: drops }, (_, idx) => {
          const rx = drops === 2
            ? idx === 0
              ? x + span * 0.22
              : x + span * 0.78
            : x + span * (0.18 + idx * 0.32)
          return (
            <line
              key={idx}
              x1={rx}
              y1={102 + canopyLift * 0.4}
              x2={rx}
              y2={barY}
              stroke={trim.sheen}
              strokeWidth="2"
            />
          )
        })}
      </g>

      <g className="cfg-layer">
        <rect x={x} y={barY} width={span} height="24" rx="4" fill="url(#lumBodyGrad)" stroke="rgba(244,239,228,0.25)" strokeWidth="1" />
        <rect x={x} y={barY} width="14" height="24" rx="2" fill="url(#lumTrimGrad)" />
        <rect x={x + span - 14} y={barY} width="14" height="24" rx="2" fill="url(#lumTrimGrad)" />
      </g>

      <g transform={`translate(0, ${lensDrop})`} className="cfg-layer">
        <rect x={x + 14} y={barY + 23} width={span - 28} height="8" rx="2" fill="#f6d17a" />
      </g>

      {exploded && (
        <g className="cfg-callouts">
          <line x1="320" y1={88 + canopyLift} x2="320" y2={58 + canopyLift} stroke="#c9a54c" strokeDasharray="3 3" />
          <text x="320" y={52 + canopyLift} textAnchor="middle">CEILING CANOPY</text>
          <line x1="320" y1={barY + 33 + lensDrop} x2="320" y2={barY + 62 + lensDrop} stroke="#c9a54c" strokeDasharray="3 3" />
          <text x="320" y={barY + 76 + lensDrop} textAnchor="middle">OPTICAL DIFFUSER</text>
        </g>
      )}

      {showDims && (
        <g className="cfg-dims">
          <line x1={x} y1={barY - 26} x2={x + span} y2={barY - 26} stroke="#ddb644" strokeWidth="1.2" />
          <line x1={x} y1={barY - 32} x2={x} y2={barY - 20} stroke="#ddb644" strokeWidth="1.2" />
          <line x1={x + span} y1={barY - 32} x2={x + span} y2={barY - 20} stroke="#ddb644" strokeWidth="1.2" />
          <text x="320" y={barY - 34} textAnchor="middle">{variant.label.toUpperCase()} SPAN</text>
          <text x="320" y={406} textAnchor="middle">{variant.specValue.toUpperCase()}</text>
        </g>
      )}
    </svg>
  )
}
