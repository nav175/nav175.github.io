export type Sample = { x: number, y: number, dx: number, dy: number }

// A pointer stroke only affects particles it passes. Sample long segments too,
// so a fast flick works at lower input polling rates.
export function sampleStroke(samples: Sample[], x: number, y: number, toX: number, toY: number) {
  const n = Math.ceil(Math.hypot(toX - x, toY - y) / 18)
  if (!n) return
  const dx = (toX - x) / n, dy = (toY - y) / n
  for (let i = .5; i < n; i++) {
    samples.push({ x: x + dx * i, y: y + dy * i, dx, dy })
  }
}

export function particleMotion(mobility: number, angle: number, speed: number) {
  // Different parts of the depth of field intersect the moving pointer.
  // Some stars continue along the orbit while loose grains leave the strand.
  const gain = mobility < .26 ? 0 : 2.2 + 14 * mobility ** 2
  return {
    gainX: gain * Math.cos(angle), gainY: gain * Math.sin(angle),
    radius: .54 + .46 * speed, friction: 4.2 + speed * 3.4,
    pushX: 0, pushY: 0, vx: 0, vy: 0,
  }
}
type Motion = ReturnType<typeof particleMotion>

export function rest(body: Motion) {
  body.pushX = body.pushY = body.vx = body.vy = 0
}

export function wakeFrame(samples: Sample[], dt: number, width: number, horizon: boolean) {
  const reach = Math.min(106, Math.max(74, width * .084)) * (horizon ? .85 : 1)
  return (body: Motion, x: number, y: number) => {
    if (!body.gainX) return false
    const r = reach * body.radius
    const inverseArea = 1 / (r * r)
    let impulseX = 0, impulseY = 0
    for (const sample of samples) {
      // Test the particle's current position, not a point on its home curve.
      const dx = x + body.pushX - sample.x, dy = y + body.pushY - sample.y
      const weight = 1 - (dx*dx + dy*dy) * inverseArea
      if (weight <= 0) continue
      impulseX += sample.dx * weight * weight
      impulseY += sample.dy * weight * weight
    }
    if (!(impulseX || impulseY || body.vx || body.vy || body.pushX || body.pushY)) return false
    body.vx += impulseX * body.gainX - impulseY * body.gainY
    body.vy += impulseY * body.gainX + impulseX * body.gainY

    // Each star keeps its own velocity after the stroke ends.
    const omega = body.friction
    const decay = Math.exp(-omega * dt)
    const stepX = (body.vx + omega * body.pushX) * dt
    const stepY = (body.vy + omega * body.pushY) * dt
    body.pushX = (body.pushX + stepX) * decay
    body.pushY = (body.pushY + stepY) * decay
    body.vx = (body.vx - omega * stepX) * decay
    body.vy = (body.vy - omega * stepY) * decay
    if (Math.abs(body.pushX) + Math.abs(body.pushY) + (Math.abs(body.vx) + Math.abs(body.vy)) / omega > .08) return true
    rest(body)
    return false
  }
}
