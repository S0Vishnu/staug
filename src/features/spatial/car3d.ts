import type { PaintOption, WheelOption } from '../../data/products'

export type Vec3 = [number, number, number]

type Face = {
  pts: Vec3[]
  fill: string
  stroke?: string
  strokeWidth?: number
  alpha?: number
  kind: 'paint' | 'trim' | 'glass' | 'dark' | 'rubber' | 'headlight' | 'taillight' | 'rotor'
  twoSided?: boolean
}

type ProjectedFace = {
  pts2d: [number, number][]
  depth: number
  color: string
  stroke?: string
  strokeWidth: number
  alpha: number
}

type Callout = {
  from: Vec3
  to: Vec3
  label: string
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
}

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function norm(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const clamped = Math.max(0, Math.min(1, t))
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped)
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped)
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped)
  return `rgb(${r}, ${g}, ${bl})`
}

function addBox(
  faces: Face[],
  cx: number,
  cy: number,
  cz: number,
  hx: number,
  hy: number,
  hz: number,
  kind: Face['kind'],
  fill: string,
  stroke?: string,
) {
  const v: Vec3[] = [
    [cx - hx, cy - hy, cz - hz],
    [cx + hx, cy - hy, cz - hz],
    [cx + hx, cy + hy, cz - hz],
    [cx - hx, cy + hy, cz - hz],
    [cx - hx, cy - hy, cz + hz],
    [cx + hx, cy - hy, cz + hz],
    [cx + hx, cy + hy, cz + hz],
    [cx - hx, cy + hy, cz + hz],
  ]
  const quads = [
    [4, 5, 6, 7], // front +z
    [1, 0, 3, 2], // back -z
    [5, 1, 2, 6], // right +x
    [0, 4, 7, 3], // left -x
    [3, 7, 6, 2], // top +y
    [0, 1, 5, 4], // bottom -y
  ]
  for (const q of quads) {
    faces.push({
      pts: q.map((i) => v[i]),
      fill,
      stroke,
      kind,
      twoSided: true,
    })
  }
}

function translatePts(pts: Vec3[], offset: Vec3): Vec3[] {
  return pts.map(([x, y, z]) => [x + offset[0], y + offset[1], z + offset[2]])
}

function buildLoftedShell(
  faces: Face[],
  stations: { z: number; hw: number; yBot: number; yMid: number; yTop: number; topHw: number }[],
  offset: Vec3,
  paint: PaintOption,
) {
  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i]
    const b = stations[i + 1]

    // Left & right symmetric flanks + top deck
    for (const side of [-1, 1] as const) {
      // Lower skirt to shoulder
      faces.push({
        pts: translatePts(
          [
            [side * a.hw, a.yBot, a.z],
            [side * a.hw, a.yMid, a.z],
            [side * b.hw, b.yMid, b.z],
            [side * b.hw, b.yBot, b.z],
          ],
          offset,
        ),
        fill: paint.base,
        stroke: paint.shadow,
        strokeWidth: 0.6,
        kind: 'paint',
        twoSided: true,
      })
      // Shoulder to deck edge
      faces.push({
        pts: translatePts(
          [
            [side * a.hw, a.yMid, a.z],
            [side * a.topHw, a.yTop, a.z],
            [side * b.topHw, b.yTop, b.z],
            [side * b.hw, b.yMid, b.z],
          ],
          offset,
        ),
        fill: paint.base,
        stroke: paint.highlight,
        strokeWidth: 0.5,
        kind: 'paint',
        twoSided: true,
      })
    }

    // Center top deck
    faces.push({
      pts: translatePts(
        [
          [-a.topHw, a.yTop, a.z],
          [a.topHw, a.yTop, a.z],
          [b.topHw, b.yTop, b.z],
          [-b.topHw, b.yTop, b.z],
        ],
        offset,
      ),
      fill: paint.base,
      stroke: paint.highlight,
      strokeWidth: 0.5,
      kind: 'paint',
      twoSided: true,
    })
  }

  // Front nose cap & rear tail cap
  const front = stations[0]
  const rear = stations[stations.length - 1]
  faces.push({
    pts: translatePts(
      [
        [-front.hw, front.yBot, front.z],
        [front.hw, front.yBot, front.z],
        [front.topHw, front.yTop, front.z],
        [-front.topHw, front.yTop, front.z],
      ],
      offset,
    ),
    fill: paint.base,
    stroke: paint.shadow,
    kind: 'paint',
    twoSided: true,
  })
  faces.push({
    pts: translatePts(
      [
        [-rear.hw, rear.yBot, rear.z],
        [-rear.topHw, rear.yTop, rear.z],
        [rear.topHw, rear.yTop, rear.z],
        [rear.hw, rear.yBot, rear.z],
      ],
      offset,
    ),
    fill: paint.base,
    stroke: paint.shadow,
    kind: 'paint',
    twoSided: true,
  })
}

function buildWheel(
  faces: Face[],
  cx: number,
  cy: number,
  cz: number,
  side: -1 | 1,
  explode: number,
  wheel: WheelOption,
) {
  const tireOffset: Vec3 = [side * explode * 0.65, -explode * 0.06, 0]
  const rimOffset: Vec3 = [side * explode * 1.12, -explode * 0.06, 0]
  const rotorOffset: Vec3 = [side * explode * 0.32, -explode * 0.06, 0]

  const segs = 16
  const rOuter = 0.35
  const rInner = 0.25
  const halfW = 0.14

  // Tire tread & sidewalls
  for (let i = 0; i < segs; i++) {
    const t0 = (i / segs) * Math.PI * 2
    const t1 = ((i + 1) / segs) * Math.PI * 2
    const y0 = cy + Math.cos(t0) * rOuter
    const z0 = cz + Math.sin(t0) * rOuter
    const y1 = cy + Math.cos(t1) * rOuter
    const z1 = cz + Math.sin(t1) * rOuter

    const iy0 = cy + Math.cos(t0) * rInner
    const iz0 = cz + Math.sin(t0) * rInner
    const iy1 = cy + Math.cos(t1) * rInner
    const iz1 = cz + Math.sin(t1) * rInner

    // Tread band
    faces.push({
      pts: translatePts(
        [
          [cx - halfW, y0, z0],
          [cx + halfW, y0, z0],
          [cx + halfW, y1, z1],
          [cx - halfW, y1, z1],
        ],
        tireOffset,
      ),
      fill: '#141519',
      stroke: '#22242b',
      strokeWidth: 0.4,
      kind: 'rubber',
      twoSided: true,
    })

    // Outer & inner sidewalls
    for (const wx of [cx - halfW, cx + halfW]) {
      faces.push({
        pts: translatePts(
          [
            [wx, y0, z0],
            [wx, y1, z1],
            [wx, iy1, iz1],
            [wx, iy0, iz0],
          ],
          tireOffset,
        ),
        fill: '#18191e',
        kind: 'rubber',
        twoSided: true,
      })
    }
  }

  // Brake rotor disc + gold/trim caliper
  const rotorX = cx + side * 0.02
  for (let i = 0; i < 12; i++) {
    const t0 = (i / 12) * Math.PI * 2
    const t1 = ((i + 1) / 12) * Math.PI * 2
    faces.push({
      pts: translatePts(
        [
          [rotorX, cy, cz],
          [rotorX, cy + Math.cos(t0) * 0.21, cz + Math.sin(t0) * 0.21],
          [rotorX, cy + Math.cos(t1) * 0.21, cz + Math.sin(t1) * 0.21],
        ],
        rotorOffset,
      ),
      fill: '#4a4e58',
      stroke: '#2a2c32',
      strokeWidth: 0.4,
      kind: 'rotor',
      twoSided: true,
    })
  }
  addBox(faces, rotorX + rotorOffset[0], cy + 0.14 + rotorOffset[1], cz + 0.08 + rotorOffset[2], 0.04, 0.06, 0.06, 'trim', wheel.color, wheel.sheen)

  // Alloy rim ring + 8 sculpted spokes
  const rimX = cx + side * (halfW + 0.01)
  for (let i = 0; i < segs; i++) {
    const t0 = (i / segs) * Math.PI * 2
    const t1 = ((i + 1) / segs) * Math.PI * 2
    faces.push({
      pts: translatePts(
        [
          [rimX, cy + Math.cos(t0) * rInner, cz + Math.sin(t0) * rInner],
          [rimX, cy + Math.cos(t1) * rInner, cz + Math.sin(t1) * rInner],
          [rimX, cy + Math.cos(t1) * (rInner - 0.04), cz + Math.sin(t1) * (rInner - 0.04)],
          [rimX, cy + Math.cos(t0) * (rInner - 0.04), cz + Math.sin(t0) * (rInner - 0.04)],
        ],
        rimOffset,
      ),
      fill: wheel.color,
      stroke: wheel.sheen,
      strokeWidth: 0.6,
      kind: 'trim',
      twoSided: true,
    })
  }

  // 8 alloy spokes
  for (let s = 0; s < 8; s++) {
    const ang = (s / 8) * Math.PI * 2
    const perp = ang + Math.PI / 2
    const w = 0.022
    const rHub = 0.055
    const rTip = rInner - 0.03
    faces.push({
      pts: translatePts(
        [
          [rimX, cy + Math.cos(ang) * rHub + Math.cos(perp) * w, cz + Math.sin(ang) * rHub + Math.sin(perp) * w],
          [rimX, cy + Math.cos(ang) * rTip + Math.cos(perp) * (w * 0.7), cz + Math.sin(ang) * rTip + Math.sin(perp) * (w * 0.7)],
          [rimX, cy + Math.cos(ang) * rTip - Math.cos(perp) * (w * 0.7), cz + Math.sin(ang) * rTip - Math.sin(perp) * (w * 0.7)],
          [rimX, cy + Math.cos(ang) * rHub - Math.cos(perp) * w, cz + Math.sin(ang) * rHub - Math.sin(perp) * w],
        ],
        rimOffset,
      ),
      fill: wheel.color,
      stroke: wheel.sheen,
      strokeWidth: 0.5,
      kind: 'trim',
      twoSided: true,
    })
  }
}

export function renderCar3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  yaw: number,
  pitch: number,
  explode: number,
  paint: PaintOption,
  wheel: WheelOption,
) {
  ctx.clearRect(0, 0, width, height)

  // Subtle floor shadow under the vehicle
  const cx = width * 0.5
  const cy = height * 0.56
  const focal = Math.min(width, height) * 1.18
  const camDist = 6.9

  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)
  const cosP = Math.cos(pitch)
  const sinP = Math.sin(pitch)

  const project = ([x, y, z]: Vec3): { sx: number; sy: number; vz: number; cam: Vec3 } => {
    // Center car vertically around y = 0.55
    const yy = y - 0.55
    const rx = x * cosY + z * sinY
    const rz = -x * sinY + z * cosY
    const ry = yy * cosP - rz * sinP
    const fz = yy * sinP + rz * cosP
    const vz = camDist - fz
    const scale = focal / Math.max(0.8, vz)
    return {
      sx: cx + rx * scale,
      sy: cy - ry * scale,
      vz,
      cam: [rx, ry, fz],
    }
  }

  // Draw subtle 3D floor grid ring
  ctx.save()
  ctx.strokeStyle = 'rgba(201, 165, 76, 0.16)'
  ctx.lineWidth = 1
  for (const r of [1.75, 2.35]) {
    ctx.beginPath()
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2
      const p = project([Math.cos(a) * r, 0.01, Math.sin(a) * r])
      if (i === 0) ctx.moveTo(p.sx, p.sy)
      else ctx.lineTo(p.sx, p.sy)
    }
    ctx.stroke()
  }
  ctx.restore()

  const faces: Face[] = []

  // Offsets for explode view
  const chassisOff: Vec3 = [0, -explode * 0.52, 0]
  const bodyOff: Vec3 = [0, explode * 0.06, 0]
  const hoodOff: Vec3 = [0, explode * 0.54, explode * 0.28]
  const canopyOff: Vec3 = [0, explode * 0.82, -explode * 0.04]
  const leftDoorOff: Vec3 = [-explode * 0.78, explode * 0.06, 0]
  const rightDoorOff: Vec3 = [explode * 0.78, explode * 0.06, 0]

  // 1. Chassis & Floorpan + Splitter + Diffuser + Axles
  addBox(faces, chassisOff[0], 0.24 + chassisOff[1], chassisOff[2], 0.74, 0.05, 1.88, 'dark', '#14151a', '#2d2f38')
  // Front & rear axle shafts
  addBox(faces, chassisOff[0], 0.35 + chassisOff[1], 1.24 + chassisOff[2], 0.86, 0.03, 0.04, 'trim', wheel.color, wheel.sheen)
  addBox(faces, chassisOff[0], 0.35 + chassisOff[1], -1.24 + chassisOff[2], 0.86, 0.03, 0.04, 'trim', wheel.color, wheel.sheen)
  // Front splitter & rear diffuser in trim
  addBox(faces, chassisOff[0], 0.21 + chassisOff[1], 1.96 + chassisOff[2], 0.76, 0.025, 0.14, 'trim', wheel.color, wheel.sheen)
  addBox(faces, chassisOff[0], 0.22 + chassisOff[1], -1.96 + chassisOff[2], 0.78, 0.035, 0.14, 'trim', wheel.color, wheel.sheen)

  // Internal powertrain / EV battery core (revealed when hood & canopy lift!)
  addBox(faces, 0, 0.42 + chassisOff[1] * 0.4, 1.15, 0.44, 0.12, 0.42, 'dark', '#1c1d22', wheel.color)
  addBox(faces, 0, 0.38 + chassisOff[1] * 0.4, 0.0, 0.52, 0.08, 0.72, 'trim', wheel.color, wheel.sheen)

  // 2. Sculpted Main Body Shell
  const bodyStations = [
    { z: 2.04, hw: 0.76, yBot: 0.24, yMid: 0.42, yTop: 0.5, topHw: 0.62 },
    { z: 1.65, hw: 0.86, yBot: 0.24, yMid: 0.56, yTop: 0.64, topHw: 0.7 },
    { z: 0.85, hw: 0.88, yBot: 0.24, yMid: 0.64, yTop: 0.76, topHw: 0.74 },
    { z: -0.65, hw: 0.9, yBot: 0.24, yMid: 0.68, yTop: 0.82, topHw: 0.76 },
    { z: -1.55, hw: 0.92, yBot: 0.26, yMid: 0.72, yTop: 0.84, topHw: 0.74 },
    { z: -2.02, hw: 0.82, yBot: 0.3, yMid: 0.64, yTop: 0.76, topHw: 0.66 },
  ]
  buildLoftedShell(faces, bodyStations, bodyOff, paint)

  // Front LED headlights & rear tail bar on body
  for (const side of [-1, 1] as const) {
    faces.push({
      pts: translatePts(
        [
          [side * 0.44, 0.48, 2.05],
          [side * 0.74, 0.46, 1.98],
          [side * 0.72, 0.51, 1.96],
          [side * 0.44, 0.52, 2.04],
        ],
        bodyOff,
      ),
      fill: '#f9e5a6',
      stroke: '#ffffff',
      kind: 'headlight',
      twoSided: true,
    })
  }
  faces.push({
    pts: translatePts(
      [
        [-0.74, 0.64, -2.03],
        [0.74, 0.64, -2.03],
        [0.72, 0.69, -2.02],
        [-0.72, 0.69, -2.02],
      ],
      bodyOff,
    ),
    fill: '#e35547',
    stroke: '#ff8a7a',
    kind: 'taillight',
    twoSided: true,
  })

  // 3. Dedicated Front Hood / Bonnet Panel (lifts in explode mode)
  faces.push({
    pts: translatePts(
      [
        [-0.58, 0.54, 1.96],
        [0.58, 0.54, 1.96],
        [0.64, 0.78, 0.78],
        [-0.64, 0.78, 0.78],
      ],
      hoodOff,
    ),
    fill: paint.highlight,
    stroke: wheel.color,
    strokeWidth: 0.9,
    kind: 'paint',
    twoSided: true,
  })

  // 4. Left & Right Door Panels (flare outward in explode mode)
  for (const [side, dOff] of [
    [-1, leftDoorOff],
    [1, rightDoorOff],
  ] as const) {
    const x = side * 0.91
    faces.push({
      pts: translatePts(
        [
          [x, 0.28, 0.68],
          [x, 0.74, 0.66],
          [x, 0.78, -0.58],
          [x, 0.28, -0.6],
        ],
        dOff,
      ),
      fill: paint.base,
      stroke: paint.highlight,
      strokeWidth: 0.8,
      kind: 'paint',
      twoSided: true,
    })
    // Door rocker accent + flush handle
    faces.push({
      pts: translatePts(
        [
          [x + side * 0.015, 0.28, 0.64],
          [x + side * 0.015, 0.33, 0.64],
          [x + side * 0.015, 0.33, -0.56],
          [x + side * 0.015, 0.28, -0.56],
        ],
        dOff,
      ),
      fill: wheel.color,
      stroke: wheel.sheen,
      kind: 'trim',
      twoSided: true,
    })
    faces.push({
      pts: translatePts(
        [
          [x + side * 0.02, 0.65, -0.22],
          [x + side * 0.02, 0.68, -0.22],
          [x + side * 0.02, 0.68, -0.44],
          [x + side * 0.02, 0.65, -0.44],
        ],
        dOff,
      ),
      fill: wheel.sheen,
      kind: 'trim',
      twoSided: true,
    })
  }

  // 5. Glasshouse Canopy & Roof Spine
  const canopyStations = [
    { z: 0.84, hw: 0.72, yBot: 0.76, yMid: 0.82, yTop: 0.82, topHw: 0.68 },
    { z: 0.25, hw: 0.66, yBot: 0.8, yMid: 1.12, yTop: 1.14, topHw: 0.56 },
    { z: -0.62, hw: 0.68, yBot: 0.82, yMid: 1.13, yTop: 1.15, topHw: 0.56 },
    { z: -1.58, hw: 0.72, yBot: 0.84, yMid: 0.88, yTop: 0.88, topHw: 0.62 },
  ]
  for (let i = 0; i < canopyStations.length - 1; i++) {
    const a = canopyStations[i]
    const b = canopyStations[i + 1]
    // Side glass
    for (const side of [-1, 1] as const) {
      faces.push({
        pts: translatePts(
          [
            [side * a.hw, a.yBot, a.z],
            [side * a.topHw, a.yTop, a.z],
            [side * b.topHw, b.yTop, b.z],
            [side * b.hw, b.yBot, b.z],
          ],
          canopyOff,
        ),
        fill: '#181c24',
        stroke: wheel.color,
        strokeWidth: 0.9,
        alpha: 0.88,
        kind: 'glass',
        twoSided: true,
      })
    }
    // Roof / windshield / rear glass
    const isRoof = i === 1
    faces.push({
      pts: translatePts(
        [
          [-a.topHw, a.yTop, a.z],
          [a.topHw, a.yTop, a.z],
          [b.topHw, b.yTop, b.z],
          [-b.topHw, b.yTop, b.z],
        ],
        canopyOff,
      ),
      fill: isRoof ? paint.base : '#151922',
      stroke: wheel.color,
      strokeWidth: 0.9,
      alpha: isRoof ? 1 : 0.88,
      kind: isRoof ? 'paint' : 'glass',
      twoSided: true,
    })
  }

  // 6. Four 3D Wheels (Front & Rear, Left & Right)
  buildWheel(faces, -0.86, 0.35, 1.24, -1, explode, wheel)
  buildWheel(faces, 0.86, 0.35, 1.24, 1, explode, wheel)
  buildWheel(faces, -0.86, 0.35, -1.24, -1, explode, wheel)
  buildWheel(faces, 0.86, 0.35, -1.24, 1, explode, wheel)

  // Lighting & depth sort
  const lightKey = norm([-0.45, 0.85, 0.55])
  const lightRim = norm([0.65, 0.45, -0.6])

  const paintBaseRgb = hexToRgb(paint.base)
  const paintHiRgb = hexToRgb(paint.highlight)
  const paintShRgb = hexToRgb(paint.shadow)
  const trimRgb = hexToRgb(wheel.color)
  const trimSheenRgb = hexToRgb(wheel.sheen)

  const projected: ProjectedFace[] = []

  for (const face of faces) {
    const pPts = face.pts.map(project)
    const nWorld = norm(cross(sub(face.pts[1], face.pts[0]), sub(face.pts[2], face.pts[0])))

    // Transform normal for two-sided check
    const e1 = sub(pPts[1].cam, pPts[0].cam)
    const e2 = sub(pPts[2].cam, pPts[0].cam)
    const nCam = cross(e1, e2)
    const nLen = Math.hypot(nCam[0], nCam[1], nCam[2])
    if (nLen < 1e-6) continue

    const depth = pPts.reduce((acc, p) => acc + p.vz, 0) / pPts.length
    const nEff: Vec3 = nCam[2] < 0 && face.twoSided ? [-nWorld[0], -nWorld[1], -nWorld[2]] : nWorld

    const key = Math.max(0, dot(nEff, lightKey))
    const rim = Math.max(0, dot(nEff, lightRim)) * 0.45
    const shade = Math.min(1, 0.22 + key * 0.72 + rim)

    let color = face.fill
    if (face.kind === 'paint') {
      color = shade < 0.5
        ? mixRgb(paintShRgb, paintBaseRgb, shade * 2)
        : mixRgb(paintBaseRgb, paintHiRgb, (shade - 0.5) * 2)
    } else if (face.kind === 'trim') {
      color = mixRgb(trimRgb, trimSheenRgb, Math.min(1, shade * 0.95))
    } else if (face.kind === 'glass') {
      const glassDark = hexToRgb('#0e121a')
      const glassHi = hexToRgb('#354054')
      color = mixRgb(glassDark, glassHi, shade * 0.8)
    } else if (face.kind === 'dark') {
      color = mixRgb([14, 15, 18], [40, 42, 48], shade)
    } else if (face.kind === 'rubber') {
      color = mixRgb([14, 15, 18], [32, 34, 40], shade)
    } else if (face.kind === 'rotor') {
      color = mixRgb([36, 38, 44], [108, 112, 122], shade)
    }

    projected.push({
      pts2d: pPts.map((p) => [p.sx, p.sy]),
      depth,
      color,
      stroke: face.stroke,
      strokeWidth: face.strokeWidth ?? 0.6,
      alpha: face.alpha ?? 1,
    })
  }

  projected.sort((a, b) => b.depth - a.depth)

  for (const item of projected) {
    ctx.save()
    ctx.globalAlpha = item.alpha
    ctx.beginPath()
    item.pts2d.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    ctx.fillStyle = item.color
    ctx.fill()
    if (item.stroke) {
      ctx.strokeStyle = item.stroke
      ctx.lineWidth = item.strokeWidth
      ctx.stroke()
    }
    ctx.restore()
  }

  // Exploded guide lines & callout labels
  if (explode > 0.18) {
    const callouts: Callout[] = [
      { from: [0, 0.95, 0], to: [0, 0.95 + canopyOff[1], 0], label: 'CANOPY' },
      { from: [0, 0.65, 1.35], to: [0, 0.65 + hoodOff[1], 1.35 + hoodOff[2]], label: 'HOOD' },
      { from: [0, 0.24, 0], to: [0, 0.24 + chassisOff[1], 0], label: 'CHASSIS' },
      { from: [0.91, 0.52, 0], to: [0.91 + rightDoorOff[0], 0.52 + rightDoorOff[1], 0], label: 'DOOR SHELL' },
      { from: [0.86, 0.35, 1.24], to: [0.86 + explode * 1.12, 0.35 - explode * 0.06, 1.24], label: 'ALLOY RIM' },
    ]

    ctx.save()
    ctx.globalAlpha = Math.min(1, (explode - 0.18) / 0.35)
    ctx.font = '700 10px "Space Grotesk", Manrope, sans-serif'
    ctx.textBaseline = 'middle'

    for (const item of callouts) {
      const a = project(item.from)
      const b = project(item.to)
      ctx.strokeStyle = 'rgba(221, 182, 68, 0.68)'
      ctx.lineWidth = 1
      ctx.setLineDash([3, 3])
      ctx.beginPath()
      ctx.moveTo(a.sx, a.sy)
      ctx.lineTo(b.sx, b.sy)
      ctx.stroke()

      ctx.setLineDash([])
      ctx.fillStyle = '#ddb644'
      ctx.beginPath()
      ctx.arc(b.sx, b.sy, 2.5, 0, Math.PI * 2)
      ctx.fill()

      const alignRight = b.sx < cx
      ctx.textAlign = alignRight ? 'right' : 'left'
      ctx.fillStyle = '#f1dfa6'
      ctx.fillText(item.label, b.sx + (alignRight ? -8 : 8), b.sy)
    }
    ctx.restore()
  }
}
