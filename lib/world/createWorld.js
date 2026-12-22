import {
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  DoubleSide,
  FloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LineSegments,
  Mesh,
  NearestFilter,
  PerspectiveCamera,
  PlaneGeometry,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import {
  CHAOS, HELIX, RIVER, WALL, NETWORK, CLUSTERS, FLOOR, LIGHT,
  CLUSTER_GAP, FORMATION_COUNT, LIT_SHARE, RIVER_LENGTH,
  buildFormations, lightCentre, linkNearest, structureCentre,
} from './formations'
import {
  glowFragment, glowVertex, linkFragment, linkVertex, pageFragment, pageVertex,
} from './shaders'

const lerp = (a, b, t) => a + (b - a) * t
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => t * t * (3 - 2 * t)

// Camera and light settings a key frame falls back to
const REST = { x: 0, camY: 0, z: 14, lookY: 0, bright: 0.3, scan: -40, lit: 0, stream: 0, near: 10, far: 34 }

/*
 * The storyboard. Each entry pins a formation and camera to a scroll position,
 * measured from the real sections, so copy and picture cannot drift apart when
 * text lengths change.
 */
function storyboard(vh, portrait) {
  const box = (id) => {
    const el = document.getElementById(id)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { top: r.top + window.scrollY, height: r.height }
  }
  const about = box('about')
  const career = box('timeline')
  const work = box('work')
  const detail = box('work-detail')
  const skills = box('expertise')
  const services = box('services')
  const contact = box('contact')
  if (!about || !career || !work || !detail || !skills || !services || !contact) return null

  const workRun = detail.top - work.top - vh
  const skillRun = skills.height - vh
  const wide = portrait ? 0 : 1
  const netZ = portrait ? 15 : 14.5
  const key = (y, f, extra) => ({ ...REST, y, f, ...extra })

  return [
    key(0, CHAOS, { z: 15, bright: 0.26 }),
    key(about.top - vh * 0.55, CHAOS, { z: 3, bright: 0.2 }),
    key(about.top + vh * 0.1, HELIX, { z: 12, bright: 0.02, near: 6, far: 22 }),
    key(career.top - vh * 0.6, HELIX, { z: 10, bright: 0.02, near: 6, far: 22 }),
    key(career.top, RIVER, { camY: 0.6, lookY: -1.2, bright: 0.3, far: 28 }),
    key(career.top + career.height - vh, RIVER, { camY: 0.6, lookY: -1.2, stream: RIVER_LENGTH, bright: 0.3, far: 28 }),
    key(work.top + workRun * 0.04, WALL, { z: 15, bright: 0.16, lit: 1, scan: -15, far: 40 }),
    key(work.top + workRun * 0.24, WALL, { z: 12, bright: 0.16, lit: 1, scan: -15, far: 40 }),
    key(work.top + workRun * 0.56, WALL, { z: 9.5, bright: 0.07, lit: 1, scan: 15, far: 40 }),
    key(work.top + workRun * 0.64, WALL, { z: 9.5, bright: 0.07, lit: 1, scan: 40, far: 40 }),
    key(work.top + workRun * 0.88, NETWORK, { z: netZ, bright: 0.3, lit: 1, scan: 90 }),
    key(detail.top + detail.height - vh * 0.9, NETWORK, { z: netZ + 2, camY: -1, bright: 0.2, lit: 1, scan: 90 }),
    key(skills.top, CLUSTERS, { z: netZ, camY: wide * 1.4, bright: 0.3, lit: 1, scan: 90 }),
    key(skills.top + skillRun * 0.24, CLUSTERS, { z: netZ, camY: wide * 1.4, bright: 0.3, lit: 1, scan: 90 }),
    key(skills.top + skillRun * 0.42, CLUSTERS, { x: CLUSTER_GAP, z: netZ, camY: wide * 1.8, bright: 0.3, lit: 1, scan: 90 }),
    key(skills.top + skillRun * 0.6, CLUSTERS, { x: CLUSTER_GAP, z: netZ, camY: wide * 1.8, bright: 0.3, lit: 1, scan: 90 }),
    key(skills.top + skillRun * 0.78, CLUSTERS, { x: CLUSTER_GAP * 2, z: netZ, camY: wide * 2, bright: 0.3, lit: 1, scan: 90 }),
    key(skills.top + skillRun, CLUSTERS, { x: CLUSTER_GAP * 2, z: netZ, camY: wide * 2, bright: 0.3, lit: 1, scan: 90 }),
    key(services.top - vh * 0.1, FLOOR, { camY: 0.5, lookY: -1.4, bright: 0.03, far: 30 }),
    key(contact.top - vh * 0.7, FLOOR, { camY: -1, lookY: -1.8, z: 8, bright: 0.03, far: 30 }),
    key(contact.top + vh * 0.05, LIGHT, { z: 13, bright: 0.32, lit: 1, scan: 90 }),
    key(contact.top + contact.height, LIGHT, { z: 11.5, bright: 0.32, lit: 1, scan: 90 }),
  ]
}

export function createWorld(canvas, { still = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)

  const small = window.innerWidth < 760
  const count = small ? 1100 : 2600
  let ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75)

  const scene = new Scene()
  const camera = new PerspectiveCamera(45, 1, 0.9, 90)

  // ─── Pages ───────────────────────────────────────────────────────
  const sheet = new PlaneGeometry(0.72, 1, 3, 6)
  const pages = new InstancedBufferGeometry()
  pages.index = sheet.index
  pages.setAttribute('position', sheet.attributes.position)
  pages.setAttribute('uv', sheet.attributes.uv)
  pages.setAttribute('aId', new InstancedBufferAttribute(Float32Array.from({ length: count }, (_, i) => i), 1))
  pages.instanceCount = count

  const uniforms = {
    uPos: { value: null }, uRot: { value: null },
    uFrom: { value: 0 }, uTo: { value: 0 }, uMix: { value: 0 },
    uTime: { value: 0 }, uStream: { value: 0 }, uSpin: { value: 0 },
    uScan: { value: -40 }, uLit: { value: 0 }, uBright: { value: 0.3 },
    uFogNear: { value: 10 }, uFogFar: { value: 34 },
    uPointer: { value: new Vector2(9, 9) }, uPointerOn: { value: 0 }, uAspect: { value: 1 },
    uCentre: { value: new Vector3() }, uGap: { value: CLUSTER_GAP },
  }
  const pageMaterial = new ShaderMaterial({
    uniforms,
    vertexShader: pageVertex.replace('LIT_SHARE', LIT_SHARE.toFixed(4)),
    fragmentShader: pageFragment,
    side: DoubleSide,
  })
  const pageMesh = new Mesh(pages, pageMaterial)
  pageMesh.frustumCulled = false
  scene.add(pageMesh)

  // ─── Links between marked pages ──────────────────────────────────
  const makeLinks = () => {
    const material = new ShaderMaterial({
      uniforms: { uOpacity: { value: 0 }, uTime: uniforms.uTime, uSpin: uniforms.uSpin },
      vertexShader: linkVertex,
      fragmentShader: linkFragment,
      transparent: true,
      depthWrite: false,
    })
    const mesh = new LineSegments(new BufferGeometry(), material)
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  }
  const networkLinks = makeLinks()
  const clusterLinks = makeLinks()

  const fillLinks = (mesh, groups) => {
    const points = []
    const centres = []
    const along = []
    const seeds = []
    groups.forEach(({ links, centre }) => {
      for (let i = 0; i < links.length; i += 6) {
        points.push(...links.slice(i, i + 6))
        centres.push(...centre, ...centre)
        along.push(0, 1)
        const s = (i * 0.6180339) % 1
        seeds.push(s, s)
      }
    })
    mesh.geometry.dispose()
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
    g.setAttribute('aCentre', new BufferAttribute(new Float32Array(centres), 3))
    g.setAttribute('aAlong', new BufferAttribute(new Float32Array(along), 1))
    g.setAttribute('aSeed', new BufferAttribute(new Float32Array(seeds), 1))
    mesh.geometry = g
  }

  // ─── The light at the end ────────────────────────────────────────
  const glow = new Mesh(
    new PlaneGeometry(26, 26),
    new ShaderMaterial({
      uniforms: { uOpacity: { value: 0 } },
      vertexShader: glowVertex,
      fragmentShader: glowFragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    })
  )
  scene.add(glow)

  // ─── Layout that depends on screen shape ─────────────────────────
  let portrait = null
  const arrange = (isPortrait) => {
    if (portrait === isPortrait) return
    portrait = isPortrait
    const { pos, rot, random, hubs } = buildFormations(count, portrait)
    const texture = (data) => {
      const t = new DataTexture(data, count, FORMATION_COUNT, RGBAFormat, FloatType)
      t.minFilter = t.magFilter = NearestFilter
      t.needsUpdate = true
      return t
    }
    uniforms.uPos.value?.dispose()
    uniforms.uRot.value?.dispose()
    uniforms.uPos.value = texture(pos)
    uniforms.uRot.value = texture(rot)
    pages.setAttribute('aRandom', new InstancedBufferAttribute(random, 4))

    const centre = structureCentre(portrait)
    uniforms.uCentre.value.set(...centre)
    fillLinks(networkLinks, [{ links: linkNearest(hubs.network), centre }])
    fillLinks(
      clusterLinks,
      hubs.clusters.map((pts, k) => ({
        links: linkNearest(pts, k === 1 ? 4 : 3),
        centre: [centre[0] + k * CLUSTER_GAP, centre[1], centre[2]],
      }))
    )
    const light = lightCentre(portrait)
    glow.position.set(light[0], light[1], light[2] - 1)
  }

  let keys = null
  let width = 0
  let height = 0
  const measure = () => {
    keys = storyboard(window.innerHeight, portrait)
  }
  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    if (w !== width || h !== height) {
      width = w
      height = h
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      uniforms.uAspect.value = w / h
      arrange(w / h < 0.9)
    }
    measure()
  }

  const stateAt = (y) => {
    if (!keys) return { ...REST, f: 0 }
    let i = keys.findIndex((k) => k.y > y)
    if (i === -1) return keys[keys.length - 1]
    if (i === 0) return keys[0]
    const a = keys[i - 1]
    const b = keys[i]
    const t = clamp01((y - a.y) / Math.max(1, b.y - a.y))
    const s = ease(t)
    const out = {}
    for (const p in a) out[p] = lerp(a[p], b[p], p === 'stream' || p === 'scan' || p === 'f' ? t : s)
    return out
  }

  // ─── Pointer ─────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0, on: 0, sx: 0, sy: 0 }
  const onPointer = (e) => {
    if (e.pointerType === 'touch') return
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = 1 - (e.clientY / window.innerHeight) * 2
    pointer.on = 1
  }
  const onLeave = () => { pointer.on = 0 }

  // ─── Frame ───────────────────────────────────────────────────────
  let scroll = window.scrollY
  let time = 0
  let last = 0
  let raf = 0
  let slow = 0

  const draw = (dt) => {
    const damp = still ? 1 : 1 - Math.exp(-dt * 9)
    scroll = lerp(scroll, window.scrollY, damp)
    pointer.sx = lerp(pointer.sx, pointer.x, damp * 0.6)
    pointer.sy = lerp(pointer.sy, pointer.y, damp * 0.6)
    time += dt

    const s = stateAt(scroll)
    const from = Math.min(FORMATION_COUNT - 1, Math.floor(s.f))
    uniforms.uFrom.value = from
    uniforms.uTo.value = Math.min(FORMATION_COUNT - 1, from + 1)
    uniforms.uMix.value = s.f - from
    uniforms.uTime.value = time
    uniforms.uSpin.value = time * 0.09
    uniforms.uStream.value = s.stream
    uniforms.uScan.value = s.scan
    uniforms.uLit.value = s.lit
    uniforms.uBright.value = s.bright
    uniforms.uFogNear.value = s.near
    uniforms.uFogFar.value = s.far
    uniforms.uPointer.value.set(pointer.sx, pointer.sy)
    // The pointer finds pages while they are still unsorted
    const seek = pointer.on * clamp01(1 - s.f * 3)
    uniforms.uPointerOn.value = lerp(uniforms.uPointerOn.value, seek, damp)

    const settled = (n) => ease(clamp01((1 - Math.abs(s.f - n) - 0.72) / 0.28))
    networkLinks.material.uniforms.uOpacity.value = settled(NETWORK)
    clusterLinks.material.uniforms.uOpacity.value = settled(CLUSTERS)
    networkLinks.visible = settled(NETWORK) > 0.01
    clusterLinks.visible = settled(CLUSTERS) > 0.01
    glow.material.uniforms.uOpacity.value = settled(LIGHT) * 0.85
    glow.visible = settled(LIGHT) > 0.01

    const x = s.x + pointer.sx * 0.5
    const y = s.camY + pointer.sy * 0.3
    camera.position.set(x, y, s.z)
    camera.lookAt(s.x, s.lookY, s.z - 14)
    renderer.render(scene, camera)
  }

  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    // Real elapsed time, so a slow frame never leaves the scene behind the copy
    const dt = Math.min(0.25, (now - last) / 1000 || 0.016)
    // Struggling device: trade sharpness for smoothness
    slow = lerp(slow, now - last > 30 ? 1 : 0, 0.03)
    if (slow > 0.6 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.25)
      width = 0
      slow = 0
      resize()
    }
    last = now
    draw(dt)
  }

  const start = () => {
    if (raf || still) return
    last = performance.now()
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  const onVisibility = () => (document.hidden ? stop() : start())
  const refresh = () => {
    resize()
    if (still) draw(0)
  }

  const observer = new ResizeObserver(refresh)
  observer.observe(document.body)
  observer.observe(canvas)
  document.addEventListener('visibilitychange', onVisibility)
  if (!still) {
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
  }

  refresh()
  // Links and glow are hidden until late in the page. Draw them once, fully
  // transparent, so the graphics driver prepares them now and not mid-scroll.
  if (!still) {
    const late = [networkLinks, clusterLinks, glow]
    late.forEach((m) => { m.visible = true; m.material.uniforms.uOpacity.value = 0 })
    renderer.render(scene, camera)
  }
  start()

  return () => {
    stop()
    observer.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pointermove', onPointer)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    uniforms.uPos.value?.dispose()
    uniforms.uRot.value?.dispose()
    sheet.dispose()
    pages.dispose()
    pageMaterial.dispose()
    ;[networkLinks, clusterLinks, glow].forEach((m) => {
      m.geometry.dispose()
      m.material.dispose()
    })
    renderer.dispose()
  }
}
