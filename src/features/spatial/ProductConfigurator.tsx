import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Button } from '../../components/Button'
import { carSpec, formatInr } from '../../data/products'
import type { CarScene } from './carScene'

const DEFAULT_YAW = Math.PI + 0.64
const DEFAULT_PITCH = 0.28
const MODEL_URL = `${import.meta.env.BASE_URL}models/car.glb`

type LoadState = 'loading' | 'ready' | 'error'

export function ProductConfigurator() {
  const [paintId, setPaintId] = useState(carSpec.paints[0].id)
  const [wheelId, setWheelId] = useState(carSpec.wheels[0].id)
  const [targetExplode, setTargetExplode] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [loadState, setLoadState] = useState<LoadState>('loading')

  const paint = carSpec.paints.find((item) => item.id === paintId) ?? carSpec.paints[0]
  const wheel = carSpec.wheels.find((item) => item.id === wheelId) ?? carSpec.wheels[0]

  const totalPrice = useMemo(
    () => carSpec.basePrice + paint.delta + wheel.delta,
    [paint.delta, wheel.delta],
  )

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<CarScene | null>(null)
  const viewRef = useRef({ yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH })
  const explodeRef = useRef({ value: 0, target: 0, frame: 0 })
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null)

  // three.js and the model load lazily so the rest of the page stays light.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let observer: ResizeObserver | null = null
    const explode = explodeRef.current

    import('./carScene')
      .then(({ createCarScene }) => createCarScene(canvas, MODEL_URL))
      .then((scene) => {
        if (cancelled) {
          scene.dispose()
          return
        }
        sceneRef.current = scene
        scene.setView(viewRef.current.yaw, viewRef.current.pitch)
        scene.setExplode(explode.value)
        observer = new ResizeObserver(() => scene.resize())
        observer.observe(canvas)
        // The paint / trim / explode effects below re-run on this change and apply the current selection.
        setLoadState('ready')
      })
      .catch(() => {
        if (!cancelled) setLoadState('error')
      })

    return () => {
      cancelled = true
      observer?.disconnect()
      cancelAnimationFrame(explode.frame)
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.setPaint(paint.base)
  }, [paint.base, loadState])

  useEffect(() => {
    sceneRef.current?.setTrim(wheel.color)
  }, [wheel.color, loadState])

  // Ease the explode amount toward its target; only renders while it is moving.
  useEffect(() => {
    const st = explodeRef.current
    st.target = targetExplode
    cancelAnimationFrame(st.frame)
    const step = () => {
      const diff = st.target - st.value
      st.value = Math.abs(diff) > 0.002 ? st.value + diff * 0.16 : st.target
      sceneRef.current?.setExplode(st.value)
      if (st.value !== st.target) st.frame = requestAnimationFrame(step)
    }
    st.frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(st.frame)
  }, [targetExplode, loadState])

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      yaw: viewRef.current.yaw,
      pitch: viewRef.current.pitch,
    }
    setDragging(true)
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!dragRef.current) return
    const dx = event.clientX - dragRef.current.x
    const dy = event.clientY - dragRef.current.y
    const view = viewRef.current
    view.yaw = dragRef.current.yaw - dx * 0.009
    view.pitch = Math.max(0.04, Math.min(1.2, dragRef.current.pitch + dy * 0.007))
    sceneRef.current?.setView(view.yaw, view.pitch)
  }

  function onPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    if (dragRef.current) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // Ignore if pointer capture already released
      }
      dragRef.current = null
    }
    setDragging(false)
  }

  const isExploded = targetExplode > 0.05

  return (
    <div className="cfg-frame">
      <div className="cfg-stage">
        <div className="cfg-grid-bg" aria-hidden="true" />
        <div className="hud-chip" style={{ top: 18, left: 18 }}>
          <span className="live-dot" />
          3D PRODUCT TWIN · DRAG TO ORBIT
        </div>

        <div className="cfg-hud-modes" role="group" aria-label="3D view mode">
          <button
            type="button"
            className={!isExploded ? 'cfg-chip cfg-chip-on' : 'cfg-chip'}
            aria-pressed={!isExploded}
            onClick={() => setTargetExplode(0)}
          >
            Assembled
          </button>
          <button
            type="button"
            className={isExploded ? 'cfg-chip cfg-chip-on' : 'cfg-chip'}
            aria-pressed={isExploded}
            onClick={() => setTargetExplode(isExploded ? 0 : 1)}
          >
            Explode view
          </button>
        </div>

        <canvas
          ref={canvasRef}
          className={dragging ? 'cfg-canvas is-dragging' : 'cfg-canvas'}
          aria-label={`Interactive 3D ${carSpec.name} configurator. Drag to orbit.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
        {loadState !== 'ready' ? (
          <p className="cfg-status" role="status">
            {loadState === 'loading' ? 'Loading 3D model…' : '3D preview is unavailable on this device.'}
          </p>
        ) : null}
      </div>

      <aside className="cfg-aside">
        <div className="plot-intro">
          <p className="eyebrow">{carSpec.category}</p>
          <h3 className="serif-title">{carSpec.name}</h3>
          <span className="demo-tag">Demo data</span>
        </div>

        <div className="cfg-group">
          <div className="cfg-label-row">
            <span>Exterior paint</span>
            <strong className="cfg-current">{paint.label}</strong>
          </div>
          <div className="cfg-swatches">
            {carSpec.paints.map((item) => (
              <button
                key={item.id}
                type="button"
                className={paint.id === item.id ? 'cfg-swatch is-on' : 'cfg-swatch'}
                aria-label={`Exterior paint: ${item.label}`}
                aria-pressed={paint.id === item.id}
                onClick={() => setPaintId(item.id)}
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
            <span>Wheels &amp; trim</span>
            <strong className="cfg-current">{wheel.label}</strong>
          </div>
          <div className="cfg-swatches">
            {carSpec.wheels.map((item) => (
              <button
                key={item.id}
                type="button"
                className={wheel.id === item.id ? 'cfg-swatch is-on' : 'cfg-swatch'}
                aria-label={`Wheels & trim: ${item.label}`}
                aria-pressed={wheel.id === item.id}
                onClick={() => setWheelId(item.id)}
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
            <label htmlFor="cfg-explode-range">Explode view</label>
            <strong className="cfg-current">{Math.round(targetExplode * 100)}%</strong>
          </div>
          <input
            id="cfg-explode-range"
            className="cfg-range"
            type="range"
            min="0"
            max="100"
            value={Math.round(targetExplode * 100)}
            onChange={(event) => setTargetExplode(Number(event.target.value) / 100)}
          />
        </div>

        <div className="selected">
          <div className="price-row" style={{ borderTop: 0, paddingTop: 0 }}>
            <span className="quiet">Configured price · indicative</span>
            <span className="sel-price">{formatInr(totalPrice)}</span>
          </div>
        </div>

        <div>
          <Button to="/spatial#contact" size="sm">Request twin build →</Button>
        </div>
      </aside>
    </div>
  )
}
