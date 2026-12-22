// Where every document sits in each chapter of the scroll story.
// The renderer blends from one formation to the next, so the ORDER here is the
// order of the story. Each formation is one row in two float textures:
//   pos = x, y, z, scale      rot = euler x, y, z, cluster index

export const CHAOS = 0     // hero: loose pages everywhere
export const HELIX = 1     // about: pages wind into a loose spiral
export const RIVER = 2     // career: a river of pages flowing sideways
export const WALL = 3      // Anvesa: an ordered wall, scanned and marked
export const NETWORK = 4   // Anvesa: marked pages link up
export const CLUSTERS = 5  // expertise: three structures
export const FLOOR = 6     // case studies, services, journal: calm ground
export const LIGHT = 7     // contact: everything gathers round one page
export const FORMATION_COUNT = 8

export const CLUSTER_GAP = 27
export const RIVER_LENGTH = 50
export const LIT_SHARE = 0.11

// The light sits behind the contact page: right of the copy, or below it.
export function lightCentre(portrait) {
  return portrait ? [0, -3.4, -4] : [5, 0, -4]
}

// Small seeded generator, so the layout is identical on every visit.
function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Where the structures sit relative to the copy: beside it on wide screens,
// above it on tall ones.
export function structureCentre(portrait) {
  return portrait ? [0, 2.7, 0] : [4.8, 0, 0]
}

export function buildFormations(count, portrait) {
  const rnd = seeded(20260721)
  const pos = new Float32Array(count * FORMATION_COUNT * 4)
  const rot = new Float32Array(count * FORMATION_COUNT * 4)
  const random = new Float32Array(count * 4)
  const [cx, cy, cz] = structureCentre(portrait)
  const [lx, ly, lz] = lightCentre(portrait)
  const size = portrait ? 0.56 : 1

  const put = (row, i, p, scale, r, cluster = 0) => {
    const o = (row * count + i) * 4
    pos.set([p[0], p[1], p[2], scale], o)
    rot.set([r[0], r[1], r[2], cluster], o)
  }

  const wallCols = Math.round(Math.sqrt(count * 1.7))
  const wallRows = Math.ceil(count / wallCols)

  // Points for the marked pages, kept so the links can join them up.
  const hubs = { network: [], clusters: [[], [], []] }

  for (let i = 0; i < count; i++) {
    const r = [rnd(), rnd(), rnd(), rnd()]
    random.set(r, i * 4)
    const lit = r[3] < LIT_SHARE
    const spin = () => (rnd() - 0.5) * Math.PI * 2

    // Chaos: a deep volume with a clear lane for the camera to fly down
    let x, y
    do {
      x = (rnd() - 0.5) * (portrait ? 20 : 38)
      y = (rnd() - 0.5) * 24
    } while (x * x + y * y < 5)
    put(CHAOS, i, [x, y, 11 - rnd() * 46], 0.9 + rnd() * 0.8, [spin() * 0.5, spin() * 0.5, spin()])

    // Helix
    const h = rnd()
    const turn = h * Math.PI * 9
    const hr = 8.5 + (rnd() - 0.5) * 2.4
    put(
      HELIX, i,
      [Math.cos(turn) * hr, (h - 0.5) * 30 + (rnd() - 0.5) * 1.6, Math.sin(turn) * hr - 9],
      0.9 + rnd() * 0.3,
      [(rnd() - 0.5) * 0.5, -turn + Math.PI / 2, 0.25]
    )

    // River
    const rx = -24 + rnd() * (RIVER_LENGTH + 48)
    const rz = -20 + rnd() * 25
    put(
      RIVER, i,
      [rx, -4.6 + Math.sin(rx * 0.28 + rz * 0.2) * 0.8 + rnd() * 0.35, rz],
      1.15,
      [-1.25 + Math.cos(rx * 0.28) * 0.2, (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.9]
    )

    // Wall: strict order
    const col = i % wallCols
    const row = Math.floor(i / wallCols)
    put(
      WALL, i,
      [(col - (wallCols - 1) / 2) * 0.68, (row - (wallRows - 1) / 2) * 0.9, 0],
      0.78,
      [0, 0, 0]
    )

    // Network: marked pages form the shell, the rest float inside
    const u = rnd() * 2 - 1
    const th = rnd() * Math.PI * 2
    const flat = Math.sqrt(1 - u * u)
    const rad = (lit ? 1.4 + rnd() * 2.7 : 0.8 + Math.cbrt(rnd()) * 3.6) * size
    const n = [
      cx + Math.cos(th) * flat * rad,
      cy + u * rad,
      cz + Math.sin(th) * flat * rad,
    ]
    put(NETWORK, i, n, (lit ? 0.33 : 0.075) * (portrait ? 0.75 : 1), [0, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.2])
    if (lit) hubs.network.push(n)

    // Clusters: reasoning = sphere, infrastructure = lattice, engineering = layers
    const k = i % 3
    let c
    if (k === 0) {
      const cr = (lit ? 3 : 1 + rnd() * 2.1) * size
      c = [Math.cos(th) * flat * cr, u * cr, Math.sin(th) * flat * cr]
    } else if (k === 1) {
      const step = 1.25 * size
      c = [0, 1, 2].map(() => (Math.floor(rnd() * 5) - 2) * step)
      if (!lit) c[Math.floor(rnd() * 3)] += (rnd() - 0.5) * step * 2
    } else {
      const layer = Math.floor(rnd() * 5)
      const lr = (3.3 - layer * 0.5) * Math.sqrt(0.12 + rnd() * 0.88) * size
      c = [Math.cos(th) * lr, (layer - 2) * 1.35 * size, Math.sin(th) * lr]
    }
    const cp = [cx + k * CLUSTER_GAP + c[0], cy + c[1], cz + c[2]]
    put(
      CLUSTERS, i, cp,
      (lit ? 0.4 : 0.09) * (portrait ? 0.75 : 1),
      k === 2 ? [-1.2, 0, rnd() * 3] : [0, (rnd() - 0.5) * 0.4, 0],
      k
    )
    if (lit) hubs.clusters[k].push(cp)

    // Floor
    put(
      FLOOR, i,
      [(rnd() - 0.5) * 64, -5.4 + rnd() * 0.12, 9 - rnd() * 52],
      1.2,
      [-Math.PI / 2, 0, (rnd() - 0.5) * 0.5]
    )

    // Light: a slow disc of pages round one bright centre
    const g = Math.pow(rnd(), 0.75)
    const ga = rnd() * Math.PI * 2 + g * 5
    const gr = (0.7 + g * 6.1) * (portrait ? 0.62 : 1)
    put(
      LIGHT, i,
      [lx + Math.cos(ga) * gr, ly + Math.sin(ga) * gr * 0.95 + (rnd() - 0.5) * 0.6, lz + Math.sin(ga) * gr * 0.35],
      0.14 + g * 0.3,
      [spin() * 0.3, spin() * 0.3, spin()]
    )
  }

  return { pos, rot, random, hubs }
}

// Join each marked page to its nearest neighbours.
// Returns a flat list: start xyz, end xyz for every link.
export function linkNearest(points, neighbours = 3, limit = 220) {
  const pts = points.slice(0, limit)
  const seen = new Set()
  const out = []
  pts.forEach((p, i) => {
    pts
      .map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2])
      .filter(([j, d]) => j !== i && d > 0.01)
      .sort((a, b) => a[1] - b[1])
      .slice(0, neighbours)
      .forEach(([j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (seen.has(key)) return
        seen.add(key)
        out.push(...p, ...pts[j])
      })
  })
  return out
}
