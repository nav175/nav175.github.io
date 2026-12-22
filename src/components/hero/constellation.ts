import { particleMotion } from './wake.ts'

// Each star has a permanent place on the ribbon, in the galaxy and at the edge.
// These are destinations. Each particle travels to them on its own clock.
function smooth(from: number, to: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t

// Closed Catmull–Rom curve in coordinates relative to the terminal.
function sample(points: number[][], t: number, axis: number) {
  const i = Math.floor(t)
  const u = t - i
  const at = (offset: number) => points[(i + offset + points.length) % points.length][axis]
  const a = at(-1), b = at(0), c = at(1), d = at(2)
  return b + .5 * u * (c-a + u * (2*a-5*b+4*c-d + u*(3*(b-c)+d-a)))
}

const desktop = [
  [-.26,.33], [-.13,-.02], [-.024,-.103], [.126,-.015], [.276,.33],
  [.27,.64], [.097,.98], [-.107,1.135], [-.29,.95],
]
const mobile = [
  [-.49,.12], [-.17,-.036], [.24,-.038], [.49,.12],
  [.48,.84], [.15,1.07], [-.27,1.04], [-.49,.81],
]

// Cache both orbital paths. Individual stars travel along them at different speeds.
function trace(path: number[][]) {
  return Array.from({length: 1024}, (_, i) => {
    const t = i / 1024 * path.length
    return { x: sample(path, t, 0), y: sample(path, t, 1) }
  })
}
const largeOrbit = trace(desktop)
const smallOrbit = trace(mobile)

export function createStars(width: number, horizon: boolean) {
  let seed = 187
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const scatter = () => random() + random() + random() - 1.5
  const count = Math.round(Math.min(horizon ? 4700 : 3000, 1000 + width * (horizon ? 2.6 : 1.5)))
  return Array.from({ length: count }, (_, i) => {
    const t = random()
    const depth = .5 + .5 * Math.cos(t * 6 * Math.PI + .7)
    const spread = (5 + depth * 15) * (random() < .15 ? 3.1 : 1)
    const bright = random() ** 9
    const u = random() * 2 - 1
    const distance = random() ** .87
    const theta = (i % 3) * Math.PI * 2 / 3 + distance * 5.65 + scatter() * (.12 + random() ** 3 * 1.5)
    const side = Math.cos(theta + 1.1) > 0 ? 1 : -1
    const tone = random()
    return {
      depth, bright, tone: tone < .09 ? 2 : tone < .41 ? 1 : 0,
      size: .48 + random() * .62 + bright * (1.1 + depth * 1.7),
      alpha: .28 + .5 * random() + .29 * bright,
      background: i % 12 === 0,
      phase: t * 1024,
      dx: spread * scatter(), dy: spread * scatter(),
      // Store the rotating disc in Cartesian coordinates for a cheap camera transform.
      armX: distance * Math.cos(theta), armZ: distance * Math.sin(theta),
      armY: scatter() * (.017 + random() ** 5 * .16),
      side, edge: random(), altitude: random(), lag: random() - .5,
      cloudX: scatter(), cloudY: scatter(),
      // A separate distribution for the rising band at the end of the page.
      u, v: .36 + .64 * u * u + random() ** 2.4 * .7 + scatter() * (random() < .12 ? .42 : .075),
      ...particleMotion(random(), (random() - .5) * 2.1, random()),
      speed: 1.8 + random() * 5.2,
      delay: .2 + random() * .85, inertia: random(),
      px: NaN, py: NaN, travelX: 0, travelY: 0,
    }
  })
}

export type Star = ReturnType<typeof createStars>[number]
export type View = {
  width: number, height: number, center: number, top: number, bottom: number, end: number,
}

export type Flight = {
  seconds: number
  dt: number
  intro: boolean
  returning: boolean
  scrollDelta: number
  fromEdges: boolean
}

// The opening: scattered stars gather into the ribbon soon enough to be seen before a scroll.
export const INTRO_SECONDS = 3.3

// Keep the spring response and the full-frame-rate window in sync.
export const RETURN_SECONDS = 1.5

// Position in the viewport is independent of the scroll destination. A fast
// upward scroll can finish well before the last stars have found their orbit.
function fly(s: Star, x: number, y: number, view: View, motion: Flight, margin: number, edge: number) {
  const { seconds, dt, intro, returning, scrollDelta, fromEdges } = motion
  if (!Number.isFinite(s.px)) {
    if (intro) {
      s.px = (.5 + .54 * s.u) * view.width
      s.py = s.altitude * Math.min(view.height, view.end)
      s.travelX = s.cloudX * 26
      s.travelY = s.cloudY * 24
    } else if (fromEdges) {
      s.px = s.side > 0 ? view.width - s.edge * margin : s.edge * margin
      s.py = s.altitude * view.height
    } else {
      s.px = x
      s.py = y
    }
  }
  s.py -= scrollDelta * (1 - edge)
  if (intro && seconds < s.delay) {
    s.px += s.travelX * dt
    s.py += s.travelY * dt
    return
  }

  const rate = intro ? 2.5 + s.inertia * 1.7 + smooth(2.1, INTRO_SECONDS, seconds) * 4 :
    returning ? (8 + 9 * s.inertia) / RETURN_SECONDS : 13 + 14 * s.inertia
  const decay = Math.exp(-rate * dt)
  const dx = s.px - x, dy = s.py - y
  const stepX = (s.travelX + rate * dx) * dt
  const stepY = (s.travelY + rate * dy) * dt
  s.travelX = (s.travelX - rate * stepX) * decay
  s.travelY = (s.travelY - rate * stepY) * decay
  // The curve is strongest at a distance and disappears as a star docks.
  const curve = (intro ? .38 : .27) * dt * s.cloudX * Math.min(1, (dx*dx + dy*dy) / 10000)
  s.px = x + (dx + stepX - curve * dy) * decay
  s.py = y + (dy + stepY + curve * dx) * decay
}

export function scene(view: View, scroll: number, camera: number, still: boolean, flight?: Flight) {
  const { width, height, center, top, bottom, end } = view
  const compact = width < 1024
  const start = Math.max(0, top - height * .33)
  const finish = end - Math.min(height * .13, 110)
  const p = still ? 0 : Math.min(1, Math.max(0, (camera - start) / (finish - start)))
  const gap = end + (compact ? 56 : 64) - bottom
  const radius = Math.min(width * .398, 311)
  const tilt = mix(Math.min(gap * .43 / radius, .6), .07, smooth(.41,.76,p))
  const seconds = flight?.seconds ?? 0
  const path = compact ? smallOrbit : largeOrbit
  const angle = p * 4.3 - 1.57 + seconds * .052
  const cos = Math.cos(angle), sin = Math.sin(angle)
  const span = compact ? Math.min(width, 680) : Math.min(width, 1500)
  const rightSpan = compact ? span : Math.min(span, (width - center - 17) / .305)
  const coreY = bottom + .49 * gap - scroll
  const core = smooth(.25,.46,p) * (1 - smooth(.62,.82,p))
  const ambient = flight?.intro ? 1 - smooth(1.1,2.9,seconds) : 0
  const backdrop = .045 + ambient * (compact ? .175 : .095)
  const visibility = (1 - smooth(end, end + height * .8, scroll)) * (flight?.intro ? .32 + .68 * smooth(0,.6,seconds) : 1)
  // The work column is 68rem wide with 20px / 32px minimum side gutters.
  const margin = Math.max(width < 640 ? 16 : 26, (width - 1110) / 2)

  // Reuse the output record for every star in a frame.
  const point = { x: 0, y: 0, alpha: 0 }
  function position(s: Star) {
    const gather = smooth(.035,.43, p - s.lag * .1)
    const disperse = smooth(.59,.945, p - s.lag * .11)
    const cloud = 4 * disperse * (1 - disperse)
    const offset = (s.phase + s.speed * seconds) % path.length
    const index = Math.floor(offset)
    const a = path[index], b = path[(index + 1) % path.length]
    const orbitX = mix(a.x,b.x,offset - index)
    const orbitY = mix(a.y,b.y,offset - index)
    let x = center + orbitX * (orbitX > 0 ? rightSpan : span) + s.dx
    let y = top + orbitY * (bottom - top) + s.dy
    let alpha = (.65 + .35 * s.depth) * (compact ? .78 : 1)
    if (s.background) {
      x = (s.u + 1) * width / 2
      y = s.altitude * end
      alpha = .46
    }
    if (gather > 0) {
      const z = s.armX * sin + s.armZ * cos
      const scale = radius / (1 + z * .17)
      const armX = (s.armX * cos - s.armZ * sin) * scale
      const armY = (s.armY + z * tilt) * scale - .075 * armX
      x = mix(x, width / 2 + armX, gather)
      y = mix(y, coreY + scroll + armY, gather)
      alpha = mix(alpha, .86 - z * .16, gather)
    }

    y -= scroll

    if (disperse > 0) {
      const edgeX = s.side > 0 ? width - s.edge * margin : s.edge * margin
      x = mix(x, edgeX, disperse) + s.cloudX * width * .23 * cloud
      y = mix(y, s.altitude * height, disperse) + s.cloudY * height * .4 * cloud
      const edgeLight = (.029 + .5 * smooth(.64, 1, s.depth) * (1 - s.edge * .72)) * Math.min(1, .55 + margin / 135)
      alpha = mix(alpha, edgeLight, disperse) * (1 - .24 * cloud)
      alpha *= 1 - .85 * cloud * smooth(gap * .33, gap * .61, Math.abs(y - coreY))
    }
    if (flight) {
      fly(s, x, y, view, flight, margin, disperse)
      x = s.px
      y = s.py
    }
    point.x = x
    point.y = y
    // Evaluate readability against the actual star position, including inertia.
    const sx = x + s.pushX, sy = y + s.pushY
    const below = smooth(bottom - 56, bottom + 23, sy + scroll)
    const outside = compact ? smooth(top - 38, top - 13, sy + scroll) :
      Math.max(smooth(width/2 - 25, width/2 + 65, sx), 1 - smooth(top, top + 85, sy + scroll))
    const heading = smooth(gap * .29, gap * .47, sy - coreY)
    const inColumn = smooth(margin * .55, margin, Math.min(sx, width - sx))
    const clear = Math.max(outside, below, 1 - inColumn)
    alpha *= mix(backdrop, 1, clear) * (.14 + .86 * smooth(38,85,sy))
    point.alpha = visibility * s.alpha * alpha * (1 - heading * inColumn)
    return point
  }
  return { position, coreY, core }
}

export function horizonScene(view: View, progress: number) {
  const { width, height } = view
  const coreY = height * .32
  const core = smooth(.42,.94,progress)
  const point = { x: 0, y: 0, alpha: 0 }
  function position(s: Star) {
    const scatter = 1 - smooth(.04,.96,progress + s.lag * .16)
    point.x = width * (.5 + s.u * .5 + s.cloudX * .26 * scatter)
    point.y = height * (s.v + s.cloudY * .58 * scatter)
    const fade = smooth(0,.24,point.y / height) * (1 - smooth(.57,1,point.y / height))
    point.alpha = s.alpha * (.24 + .76 * core) * fade * (1 - .66 * Math.abs(s.u))
    return point
  }
  return { position, coreY, core }
}
