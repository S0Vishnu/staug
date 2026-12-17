import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

export type CarScene = {
  /** Paint colour for the body shell (hex). */
  setPaint: (hex: string) => void
  /** Colour for wheel rims / trim (hex). */
  setTrim: (hex: string) => void
  /** Orbit camera. yaw/pitch in radians. */
  setView: (yaw: number, pitch: number) => void
  /** 0 = assembled, 1 = fully exploded. */
  setExplode: (amount: number) => void
  resize: () => void
  dispose: () => void
}

// Material names inside the optimised public/models/car.glb.
const PAINT_MATERIAL = 'Material.012'
const TRIM_MATERIAL = 'Material.011'
const TYRE_MATERIAL = 'Material.025'
const FLAT_SHADED: string[] = []
const GLASS = ['Material.004', 'Material.008']
const TARGET_LENGTH = 4.6

type Part = {
  mesh: Mesh
  home: Vector3
  offset: Vector3
}

function shadowTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(0,0,0,0.75)')
    g.addColorStop(0.55, 'rgba(0,0,0,0.35)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

export async function createCarScene(canvas: HTMLCanvasElement, modelUrl: string): Promise<CarScene> {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTexture
  scene.environmentIntensity = 0.55

  scene.add(new AmbientLight(0xffffff, 0.25))
  const key = new DirectionalLight(0xffe9c2, 1.8)
  key.position.set(4, 6, 3)
  scene.add(key)
  const rim = new DirectionalLight(0xc9a54c, 1.4)
  rim.position.set(-5, 3, -4)
  scene.add(rim)

  const camera = new PerspectiveCamera(30, 1, 0.1, 100)

  const loader = new GLTFLoader()
  loader.setMeshoptDecoder(MeshoptDecoder)
  const gltf = await loader.loadAsync(modelUrl)

  // Normalise: centre the car, scale to a fixed length, flatten the hierarchy so parts can be offset freely.
  const car = new Group()
  const model = gltf.scene
  model.updateMatrixWorld(true)
  const rawBox = new Box3().setFromObject(model)
  const rawSize = rawBox.getSize(new Vector3())
  const scale = TARGET_LENGTH / Math.max(rawSize.x, rawSize.z)
  const rawCenter = rawBox.getCenter(new Vector3())

  const meshes: Mesh[] = []
  model.traverse((o: Object3D) => {
    if ((o as Mesh).isMesh) meshes.push(o as Mesh)
  })
  for (const mesh of meshes) car.attach(mesh)
  car.scale.setScalar(scale)
  car.position.set(-rawCenter.x * scale, -rawBox.min.y * scale, -rawCenter.z * scale)
  scene.add(car)
  car.updateMatrixWorld(true)

  // Materials: find paint / trim, cheapen the rest.
  const paintMats = new Set<MeshStandardMaterial>()
  const trimMats = new Set<MeshStandardMaterial>()
  for (const mesh of meshes) {
    const mat = mesh.material as MeshStandardMaterial
    mesh.frustumCulled = false
    if (mat.name === PAINT_MATERIAL) {
      paintMats.add(mat)
      mat.roughness = Math.min(mat.roughness, 0.3)
      mat.metalness = Math.min(mat.metalness, 0.35)
    }
    if (mat.name === TRIM_MATERIAL) trimMats.add(mat)
    if (FLAT_SHADED.includes(mat.name)) {
      mat.flatShading = true
      mat.needsUpdate = true
    }
    if (GLASS.includes(mat.name)) {
      mat.transparent = true
      mat.depthWrite = false
      mat.side = DoubleSide
      mesh.renderOrder = 2
    }
  }

  // Floor: soft contact shadow + thin gold ring.
  const carBox = new Box3().setFromObject(car)
  const carSize = carBox.getSize(new Vector3())
  const carCenter = carBox.getCenter(new Vector3())
  const floor = new Group()
  const shadow = new Mesh(
    new PlaneGeometry(carSize.x * 1.9, carSize.z * 1.5),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.004
  floor.add(shadow)
  const ring = new Mesh(
    new RingGeometry(carSize.z * 0.66, carSize.z * 0.665, 96),
    new MeshBasicMaterial({ color: 0xc9a54c, transparent: true, opacity: 0.35, side: DoubleSide, depthWrite: false }),
  )
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.006
  floor.add(ring)
  floor.position.set(carCenter.x, 0, carCenter.z)
  scene.add(floor)

  // Explode: every part drifts away from the car centre; wheels slide out sideways as a unit.
  const parts: Part[] = meshes.map((mesh) => {
    const box = new Box3().setFromObject(mesh)
    const c = box.getCenter(new Vector3())
    const rel = c.clone().sub(carCenter)
    const mat = mesh.material as MeshStandardMaterial
    const isWheel = mat.name === TYRE_MATERIAL || mat.name === TRIM_MATERIAL
    const offset = new Vector3()
    if (isWheel) {
      offset.set(Math.sign(rel.x) * 1.25, 0.05, Math.sign(rel.z) * 0.35)
    } else {
      offset.set(rel.x * 1.1, 0.25 + Math.max(rel.y - carSize.y * 0.25, 0) * 1.9 + rel.y * 0.4, rel.z * 1.35)
      if (Math.abs(rel.x) < 0.12) offset.x += (mesh.id % 2 ? 1 : -1) * 0.05
    }
    return { mesh, home: mesh.position.clone(), offset }
  })

  const sphereRadius = carSize.length() / 2
  let yaw = Math.PI + 0.64
  let pitch = 0.28
  let explode = 0
  const target = new Vector3(carCenter.x, carSize.y * 0.45, carCenter.z)

  const render = () => {
    const vfov = (camera.fov * Math.PI) / 180
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect)
    const fit = sphereRadius / Math.sin(Math.min(vfov, hfov) / 2)
    const dist = fit * (0.86 + explode * 0.3)
    const cp = Math.cos(pitch)
    camera.position.set(
      target.x + Math.sin(yaw) * cp * dist,
      target.y + Math.sin(pitch) * dist,
      target.z + Math.cos(yaw) * cp * dist,
    )
    camera.lookAt(target)
    renderer.render(scene, camera)
  }

  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false)
    camera.aspect = Math.max(1, rect.width) / Math.max(1, rect.height)
    camera.updateProjectionMatrix()
    render()
  }

  resize()

  return {
    setPaint(hex) {
      for (const mat of paintMats) mat.color.set(new Color(hex))
      render()
    },
    setTrim(hex) {
      for (const mat of trimMats) mat.color.set(new Color(hex))
      render()
    },
    setView(nextYaw, nextPitch) {
      yaw = nextYaw
      pitch = nextPitch
      render()
    },
    setExplode(amount) {
      explode = amount
      // Offsets are in world units; parts live in the scaled car group, so divide by its scale.
      for (const part of parts) part.mesh.position.copy(part.home).addScaledVector(part.offset, amount / scale)
      render()
    },
    resize,
    dispose() {
      for (const mesh of meshes) {
        mesh.geometry.dispose()
        const mat = mesh.material as MeshStandardMaterial
        for (const value of Object.values(mat)) {
          if (value && typeof value === 'object' && 'isTexture' in value) (value as { dispose: () => void }).dispose()
        }
        mat.dispose()
      }
      shadow.geometry.dispose()
      ring.geometry.dispose()
      envTexture.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
