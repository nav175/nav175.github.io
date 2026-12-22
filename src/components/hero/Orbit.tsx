import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { rest, sampleStroke, wakeFrame, type Sample } from './wake'
import { createStars, horizonScene, INTRO_SECONDS, RETURN_SECONDS, scene, type Star, type View } from './constellation'

function glow(color: string, flare = false) {
  const sprite = document.createElement('canvas')
  const r = flare ? 192 : 20
  sprite.width = sprite.height = 2 * r
  const ctx = sprite.getContext('2d')!
  const gradient = ctx.createRadialGradient(r,r,0,r,r,r)
  gradient.addColorStop(0, flare ? '#ffffff' : color)
  gradient.addColorStop(flare ? .027 : .19, color + 'fe')
  gradient.addColorStop(flare ? .1 : .36, color + '6d')
  gradient.addColorStop(flare ? .32 : .64, color + '1c')
  gradient.addColorStop(1, color + '00')
  ctx.fillStyle = gradient
  ctx.fillRect(0,0,2*r,2*r)
  if (flare) {
    ctx.translate(r,r)
    ctx.globalCompositeOperation = 'lighter'
    for (let i=0; i<4; i++) {
      ctx.rotate(Math.PI / 2)
      ctx.beginPath()
      ctx.moveTo(-6,0)
      ctx.quadraticCurveTo(-1,7,0,r * .8)
      ctx.quadraticCurveTo(1,7,6,0)
      const ray = ctx.createLinearGradient(0,0,0,r * .8)
      ray.addColorStop(0,'#ffffff')
      ray.addColorStop(.22,color + '78')
      ray.addColorStop(1,color + '00')
      ctx.fillStyle = ray
      ctx.fill()
    }
  }
  return sprite
}

export function Orbit({ horizon = false }: { horizon?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const { resolved } = useTheme()
  const opened = useRef(false)

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const hero = el?.closest('section')
    const terminal = hero?.querySelector<HTMLElement>('.terminal-space')
    if (!el || !ctx) return
    const dark = resolved === 'dark'
    const sprites = (dark ? ['#f6fbff','#83c6ff','#ffc693'] : ['#354e60','#216b93','#98704a']).map(color => glow(color))
    const flare = glow(dark ? '#78c1ff' : '#4187af', true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const view: View = { width: 0, height: 0, center: 0, top: 0, bottom: 0, end: 0 }
    let stars: Star[] = []
    let frame = 0, previous = 0, camera = 0, target = 0
    let active = false
    let pointer: { x: number, y: number } | null = null
    const samples: Sample[] = []
    let seconds = 0, lastScroll = 0, settleUntil = 0
    let intro = false, returning = false, fromEdges = false, idle = false

    function draw(time: number) {
      if (!ctx) return
      frame = 0
      const { width, height } = view
      if (!active) {
        ctx.clearRect(0, 0, width, height)
        previous = 0
        return
      }
      // Keep idle drift inexpensive and use the native refresh rate for gestures.
      if (idle && !samples.length && target === lastScroll && time - previous < 32 && !reduced.matches) {
        schedule()
        return
      }
      ctx.clearRect(0, 0, width, height)
      const dt = previous ? Math.min(80, time - previous) / 1000 : .016
      previous = time
      seconds += dt
      if (seconds > INTRO_SECONDS || target > 70 || reduced.matches) intro = false
      const scrollDelta = target - lastScroll
      if (scrollDelta) {
        returning = scrollDelta < 0
        settleUntil = seconds + (returning ? RETURN_SECONDS : .8)
        lastScroll = target
      }
      camera += (target - camera) * (1 - Math.exp(-dt / .062))
      if (Math.abs(target - camera) < .08 || reduced.matches) camera = target
      const flight = reduced.matches || horizon ? undefined : {
        seconds, dt, intro, returning, fromEdges,
        // Keep small scrolls attached to the document. Large jumps start a
        // flight from the stars' last visible positions, even after Home.
        scrollDelta: Math.max(-48, Math.min(48, scrollDelta)),
      }
      const { position, core, coreY } = horizon ?
        horizonScene(view, reduced.matches ? 1 : camera / height) : scene(view, target, camera, reduced.matches, flight)
      fromEdges = false
      let moving = camera !== target || intro || (!horizon && seconds < settleUntil)
      const advance = wakeFrame(samples, dt, width, horizon)
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'
      if (core > 0) {
        const radius = Math.min(horizon ? 155 : 93, width * .22)
        ctx.globalAlpha = core * (dark ? 1 : .4)
        ctx.drawImage(flare, width/2 - radius, coreY - radius, 2*radius, 2*radius)
      }
      for (const star of stars) {
        const point = position(star)
        if (advance(star, point.x, point.y)) moving = true
        const px = point.x + star.pushX, py = point.y + star.pushY
        if (point.alpha < .018 || px < -15 || py < -15 || px > width+15 || py > height+15) continue
        const r = star.size * 2.22 * (width < 600 ? .85 : 1)
        // The brightest stars twinkle slowly, each on its own clock. The footer band stays still.
        const twinkle = horizon || star.bright < .35 ? 1 : .8 + .2 * Math.sin(seconds * (.6 + star.inertia) + star.phase)
        ctx.globalAlpha = Math.min(1, point.alpha * twinkle * (dark ? 1.04 : .61))
        const sprite = sprites[star.tone]
        if (dark && star.bright > .7) {
          ctx.globalAlpha *= .15
          ctx.drawImage(sprite, px-3*r, py-3*r, 6*r, 6*r)
          ctx.globalAlpha = Math.min(1, ctx.globalAlpha / .15)
        }
        ctx.drawImage(sprite, px-r, py-r, r*2, r*2)
      }
      samples.length = 0
      idle = !moving
      if (!reduced.matches && (moving || (!horizon && target < view.end))) schedule()
      else previous = 0
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const release = () => { pointer = null }
    const update = () => {
      const wasActive = active
      const { width, height, end } = view
      const rect = horizon ? el.getBoundingClientRect() : null
      target = rect ? Math.min(height, window.innerHeight - rect.top) : Math.max(0, window.scrollY)
      active = !!width && !!height && (rect ? rect.bottom > 0 && target > 0 : target < end + height * .8)
      if (!wasActive && active) {
        camera = lastScroll = target
        intro = !horizon && !opened.current && target < 40 && !reduced.matches
        opened.current = true
        returning = fromEdges
        if (returning) settleUntil = seconds + RETURN_SECONDS
      }
      if ((wasActive && !active) || (active && reduced.matches)) {
        release()
        samples.length = 0
        fromEdges = !horizon && !reduced.matches && !!width && target >= end
        for (const star of stars) {
          rest(star)
          star.px = star.py = NaN
          star.travelX = star.travelY = 0
        }
      }
      idle = false
      if (active || wasActive) schedule()
    }
    const size = new ResizeObserver(() => {
      release()
      const { width, height } = el.getBoundingClientRect()
      if (width !== view.width || height !== view.height) {
        const ratio = Math.min(2, window.devicePixelRatio)
        el.width = Math.round(width * ratio)
        el.height = Math.round(height * ratio)
        ctx.setTransform(ratio,0,0,ratio,0,0)
        if (width !== view.width) stars = width ? createStars(width, horizon) : []
        view.width = width
        view.height = height
      }
      if (hero && terminal) {
        const box = terminal.getBoundingClientRect()
        view.center = box.left + box.width / 2
        view.top = box.top + window.scrollY
        view.bottom = box.bottom + window.scrollY
        view.end = hero.offsetHeight
      }
      update()
    })
    const move = (event: PointerEvent) => {
      if (!active || reduced.matches || event.pointerType === 'touch') return
      if ((event.target as Element).closest('dialog:modal')) return release()
      const { clientX: x, clientY: y } = event
      if (pointer) {
        const bounds = horizon ? el.getBoundingClientRect() : null
        const left = bounds?.left ?? 0, top = bounds?.top ?? 0
        sampleStroke(samples, pointer.x - left, pointer.y - top, x - left, y - top)
        if (samples.length) schedule()
      }
      pointer = { x, y }
    }
    const area = horizon ? el.parentElement! : document.documentElement
    size.observe(el)
    if (hero) size.observe(hero)
    if (terminal) size.observe(terminal)
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', release)
    window.addEventListener('blur', release)
    window.addEventListener('scroll', update, { passive: true })
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', release)
      window.removeEventListener('blur', release)
      window.removeEventListener('scroll', update)
      reduced.removeEventListener('change', update)
    }
  }, [resolved, horizon])

  return <canvas className={horizon ? 'horizon' : 'orbit'} aria-hidden="true" ref={canvas}/>
}
