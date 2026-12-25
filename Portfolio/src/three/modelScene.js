import * as THREE from 'three'
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'

/*
  The 3D model, drawn as white line art on a clear background.

  createModelScene(canvas, { modelUrl, still }) loads the model and returns
  a small controller:

    setExplode(t)    1 = parts fully apart, 0 = assembled
    setSpin(a)       extra turn about the vertical axis, in radians
    setPointer(x, y) -1..1 across the window; tilts the model a little
    dispose()        stop and free everything

  still: true (reduced motion) shows the assembled model and never moves.

  How the model is stored (see public/model/, made from the CAD file):
    model.json  a list of groups. Every part in a group moves by the same
                `offset` (in mm) when the model is fully exploded.
    model.bin   the numbers for each group: positions, normals, triangles
                and three sets of edges (major, fine, glass).

  How it is drawn, per group:
    - black faces, so nearer parts hide the lines behind them
    - the same faces swollen slightly and drawn inside out: this leaves a
      thin white rim around every part (its outline)
    - white lines along the sharp edges
    - clear parts (if the model has any) are grey outlines only
*/

const VIEW_DIRECTION = new THREE.Vector3(1, 0.42, 0.3).normalize() // where the camera sits
const FIELD_OF_VIEW = 20
const OUTLINE = 0.22 // rim thickness, mm
const SPIN_START = -0.2 // model rotation before any spin is added, radians

export async function createModelScene(canvas, { modelUrl, still = false }) {
  const [manifest, buffer] = await Promise.all([
    fetch(`${modelUrl}/model.json`).then((r) => r.json()),
    fetch(`${modelUrl}/model.bin`).then((r) => r.arrayBuffer()),
  ])

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 100, 20000)

  // ---- materials (shared by every group) ----
  const faceMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.DoubleSide,
    polygonOffset: true, // push faces back a hair so edge lines sit on top
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
  })
  const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide })
  outlineMaterial.onBeforeCompile = (shader) => {
    // Move every vertex outward along its normal before drawing.
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `vec3 transformed = position + normalize(normal) * ${(OUTLINE * manifest.scale).toFixed(2)};`,
    )
  }
  const majorLines = new LineMaterial({ color: 0xffffff, linewidth: 1.25 })
  const glassLines = new LineMaterial({ color: 0x8c8c8c, linewidth: 1.2 })
  const fineLines = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })

  // ---- build the groups ----
  // pivot spins; inside it the model is shifted so its centre is the origin.
  const pivot = new THREE.Group()
  const model = new THREE.Group()
  pivot.add(model)
  scene.add(pivot)

  const read = (Type, [start, count]) => new Type(buffer, start, count)
  const holders = []
  const geometries = []

  for (const group of manifest.groups) {
    const Index = group.wide ? Uint32Array : Uint16Array
    const position = new THREE.BufferAttribute(read(Int16Array, group.pos), 3)
    const holder = new THREE.Group()
    holder.userData.offset = new THREE.Vector3(...group.offset)
    // Positions are stored as whole numbers of 1/scale mm.
    const part = new THREE.Group()
    part.scale.setScalar(1 / manifest.scale)
    holder.add(part)

    if (group.tri[1] > 0) {
      const solid = new THREE.BufferGeometry()
      solid.setAttribute('position', position)
      solid.setAttribute('normal', new THREE.BufferAttribute(read(Int8Array, group.nrm), 3, true))
      solid.setIndex(new THREE.BufferAttribute(read(Index, group.tri), 1))
      part.add(new THREE.Mesh(solid, faceMaterial), new THREE.Mesh(solid, outlineMaterial))
      geometries.push(solid)
    }
    if (group.fine[1] > 0) {
      const thin = new THREE.BufferGeometry()
      thin.setAttribute('position', position)
      thin.setIndex(new THREE.BufferAttribute(read(Index, group.fine), 1))
      part.add(new THREE.LineSegments(thin, fineLines))
      geometries.push(thin)
    }
    for (const [key, material] of [['major', majorLines], ['glass', glassLines]]) {
      if (group[key][1] === 0) continue
      // Wide lines need each segment's two end points written out in full.
      const pairs = read(Index, group[key])
      const ends = new Float32Array(pairs.length * 3)
      for (let i = 0; i < pairs.length; i++) {
        ends[i * 3] = position.getX(pairs[i])
        ends[i * 3 + 1] = position.getY(pairs[i])
        ends[i * 3 + 2] = position.getZ(pairs[i])
      }
      const wide = new LineSegmentsGeometry()
      wide.setPositions(ends)
      part.add(new LineSegments2(wide, material))
      geometries.push(wide)
    }

    for (const child of part.children) child.frustumCulled = false
    model.add(holder)
    holders.push(holder)
  }

  // ---- framing: how far back the camera must be, assembled and exploded ----
  const box = (b) => new THREE.Box3(new THREE.Vector3(...b[0]), new THREE.Vector3(...b[1]))
  const assembled = box(manifest.bounds)
  const exploded = box(manifest.boundsExploded)
  const centreA = assembled.getCenter(new THREE.Vector3())
  const centreE = exploded.getCenter(new THREE.Vector3())
  const radiusA = assembled.getSize(new THREE.Vector3()).length() / 2
  const radiusE = exploded.getSize(new THREE.Vector3()).length() / 2
  const centre = new THREE.Vector3()

  // ---- state ----
  let target = still ? 0 : 1 // explode amount we are heading for
  let explode = target // explode amount on screen now (eases toward target)
  let spin = 0
  const pointer = { x: 0, y: 0 }
  const tilt = { x: 0, y: 0 }
  let frame = 0
  let disposed = false

  function resize() {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    const size = renderer.getDrawingBufferSize(new THREE.Vector2())
    majorLines.resolution.copy(size)
    glassLines.resolution.copy(size)
  }

  function draw(time) {
    // Parts: each group slides along its own offset.
    for (const holder of holders) holder.position.copy(holder.userData.offset).multiplyScalar(explode)

    // Keep the model centred and fully in view as it grows and shrinks.
    centre.lerpVectors(centreA, centreE, explode)
    model.position.copy(centre).negate()
    const radius = THREE.MathUtils.lerp(radiusA, radiusE, explode)
    const narrow = Math.max(1, 1.25 / camera.aspect) // step back on tall, narrow screens
    // Exploded: fill the stage. Assembled: leave air around the solid shape.
    const air = THREE.MathUtils.lerp(1.5, 0.9, explode)
    const distance = (radius / Math.sin(THREE.MathUtils.degToRad(FIELD_OF_VIEW / 2))) * air * narrow
    camera.position.copy(VIEW_DIRECTION).multiplyScalar(distance)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()

    const drift = still ? 0 : Math.sin(time / 2600) * 0.035
    pivot.rotation.y = SPIN_START + spin + tilt.x * 0.16 + drift
    pivot.rotation.x = tilt.y * 0.06
    renderer.render(scene, camera)
  }

  function loop(time) {
    if (disposed) return
    explode += (target - explode) * 0.1 // ease toward the scroll position
    tilt.x += (pointer.x - tilt.x) * 0.06
    tilt.y += (pointer.y - tilt.y) * 0.06
    draw(time)
    frame = requestAnimationFrame(loop)
  }

  const observer = new ResizeObserver(() => {
    resize()
    if (still) draw(0)
  })
  observer.observe(canvas)
  resize()
  if (still) draw(0)
  else frame = requestAnimationFrame(loop)

  return {
    setExplode(t) {
      if (!still) target = t
    },
    setSpin(a) {
      if (!still) spin = a
    },
    setPointer(x, y) {
      if (still) return
      pointer.x = x
      pointer.y = y
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      for (const geometry of geometries) geometry.dispose()
      for (const material of [faceMaterial, outlineMaterial, majorLines, glassLines, fineLines]) material.dispose()
      renderer.dispose()
    },
  }
}
