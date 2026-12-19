import { useCallback, useEffect, useId, type KeyboardEvent, type PointerEvent, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ChevronLeft, Maximize2, RotateCcw, Search, X } from 'lucide-react'
import { profileTopics } from '../../data/profileTopics'
import { topicNotes } from '../../data/topicNotes'
import { aiTopics } from '../../data/hyperspaceTopics'
import {
  alongGeodesic,
  conformalScale,
  geodesicPath,
  layoutTree,
  translateToOrigin,
  translateFromOrigin,
  type Point,
} from '../../lib/hyperbolic'

const VIEW_HALF = 500
const RADIUS = 460
function makeMap(nodes: ReturnType<typeof layoutTree>) {
  const branches = nodes.map(parent => nodes.filter(node => node.parent === parent.index))
  const paths = nodes.map(node => {
    const labels = [node.label]
    for (let i = node.parent; i >= 0; i = nodes[i].parent) labels.unshift(nodes[i].label)
    return labels.join(' ').toLowerCase()
  })
  return { nodes, branches, paths, edges: nodes.slice(1), layout: nodes.map(node => node.z) }
}
const topics = makeMap(layoutTree(aiTopics))
const portfolio = makeMap(layoutTree(profileTopics, .55, .58, true))

/** Rings of equal hyperbolic distance (1 to 4) from the focus, as in HyperSpace's geometry lens. */
const RINGS = [1, 2, 3, 4].map((distance) => Math.tanh(distance / 2))
const RECENTER_MS = 480

const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function rotate(p: Point, angle: number): Point {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: p.x * cos - p.y * sin, y: p.x * sin + p.y * cos }
}

function diskPosition(event: PointerEvent<SVGSVGElement>) {
  const { left, top, width } = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - left) / width * 2 - 1) * VIEW_HALF / RADIUS
  const y = ((event.clientY - top) / width * 2 - 1) * VIEW_HALF / RADIUS
  const bound = Math.max(1, Math.hypot(x, y) / .96)
  return { x: x / bound, y: y / bound }
}

interface Drag {
  id: number
  x: number
  y: number
  target: number
  start: Point
  relative?: Point[]
}

interface Box {
  x0: number
  y0: number
  x1: number
  y1: number
}

const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0

type Side = 'right' | 'left' | 'below' | 'above'

/** Preferred label sides for a node, best first: outward from the disk centre, then around it. */
function sidesFor(x: number, y: number): Side[] {
  const angle = Math.atan2(y, x)
  if (Math.cos(angle) > 0.38) return ['right', 'below', 'above', 'left']
  if (Math.cos(angle) < -0.38) return ['left', 'below', 'above', 'right']
  return Math.sin(angle) < 0 ? ['above', 'right', 'left', 'below'] : ['below', 'right', 'left', 'above']
}

function labelBox(side: Side, x: number, y: number, gap: number, width: number, size: number) {
  const anchor: 'start' | 'middle' | 'end' = side === 'right' ? 'start' : side === 'left' ? 'end' : 'middle'
  const tx = side === 'right' ? x + gap : side === 'left' ? x - gap : x
  const ty = side === 'below' ? y + gap + size * 0.55 : side === 'above' ? y - gap - size * 0.55 : y
  const x0 = anchor === 'start' ? tx : anchor === 'end' ? tx - width : tx - width / 2
  return { anchor, tx, ty, box: { x0, y0: ty - size * 0.6, x1: x0 + width, y1: ty + size * 0.6 } }
}

interface MapProps {
  personal?: boolean
  toggle: () => void
  expanded: boolean
}

export function HyperbolicMap({ personal = false, expanded, toggle }: MapProps) {
  const { nodes, branches, paths, edges, layout } = personal ? portfolio : topics
  const drag = useRef<Drag | null>(null)
  const inspector = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const listId = useId()
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  // A query can mix the name of a project with a child, e.g. “Skytec tools”.
  const term = query.toLowerCase().trim()
  const words = term.split(/\s+/)
  const matches = nodes.filter(node => {
    const label = node.label.toLowerCase()
    return label.includes(term) || (words.length > 1 && words.some(word => label.includes(word))
      && words.every(word => paths[node.index].includes(word)))
  }).sort((a, b) => Number(b.label.toLowerCase() === term) - Number(a.label.toLowerCase() === term))
  const [current, setCurrent] = useState(0)
  const svgRef = useRef<SVGSVGElement>(null)
  const haloRef = useRef<SVGCircleElement>(null)
  const nodeEls = useRef<(SVGCircleElement | null)[]>([])
  const hitEls = useRef<(SVGCircleElement | null)[]>([])
  const labelEls = useRef<(SVGTextElement | null)[]>([])
  const edgeEls = useRef<(SVGPathElement | null)[]>([])

  const displayed = useRef<Point[]>(layout)
  const focus = useRef(0)
  const hovered = useRef(-1)
  const labelWidths = useRef<number[]>([])
  const horizontalLimit = useRef(VIEW_HALF)
  const unitsPerPx = useRef(2)
  const frame = useRef(0)
  const reduceMotion = useReducedMotion()

  const draw = useCallback((points: Point[]) => {
    displayed.current = points
    const f = focus.current
    const neighbours = new Set([nodes[f].parent, ...branches[f].map(n => n.index)])
    // Show the full outline, keeping deeper tools folded until their branch opens.
    // Even when panned, the branches in the centre remain explorable.
    const path = new Set<number>([-1])
    for (let i = f; i >= 0; i = nodes[i].parent) path.add(i)
    const scales = points.map(conformalScale)
    const visible = nodes.map(node => !personal || node.depth <= 2 ||
      (node.depth === 3 && (f === 0 || nodes[f].depth === 1 || path.has(node.parent))) ||
      (node.depth > 3 && path.has(nodes[node.parent].parent)))

    points.forEach((p, i) => {
      const node = nodeEls.current[i]
      const hit = hitEls.current[i]
      if (node) node.style.display = visible[i] ? '' : 'none'
      if (hit) hit.style.display = visible[i] ? '' : 'none'
      if (!visible[i]) return
      const x = (p.x * RADIUS).toFixed(2)
      const y = (p.y * RADIUS).toFixed(2)
      const state = i === f ? 'focus' : i === hovered.current ? 'hover' : 'idle'
      if (node) {
        node.setAttribute('cx', x)
        node.setAttribute('cy', y)
        const size = state === 'focus' ? 15 : state === 'hover' ? 16 : personal && neighbours.has(i) ? 11.5 : 8.5
        node.setAttribute('r', Math.max(2.8, size * Math.sqrt(scales[i])).toFixed(2))
        node.dataset.state = state
      }
      if (hit) {
        hit.setAttribute('cx', x)
        hit.setAttribute('cy', y)
        hit.setAttribute('r', Math.max(10, 16 * unitsPerPx.current * Math.sqrt(scales[i])).toFixed(2))
      }
    })

    const halo = haloRef.current
    if (halo) {
      halo.setAttribute('cx', (points[f].x * RADIUS).toFixed(2))
      halo.setAttribute('cy', (points[f].y * RADIUS).toFixed(2))
      halo.setAttribute('r', (38 * scales[f]).toFixed(2))
    }

    edges.forEach((node, k) => {
      const el = edgeEls.current[k]
      if (!el) return
      el.style.display = visible[node.index] ? '' : 'none'
      if (!visible[node.index]) return
      const p = points[node.parent]
      const q = points[node.index]
      el.setAttribute('d', geodesicPath(p, q, RADIUS))
      const onFocus = node.parent === f || node.index === f || hovered.current === node.index || hovered.current === node.parent
      const s = (scales[node.parent] + scales[node.index]) / 2
      el.setAttribute('stroke-opacity', (onFocus ? .64 : .16 + .4 * s).toFixed(3))
      el.dataset.state = onFocus ? 'focus' : 'idle'
    })

    // Greedy label picker: focus and hover first, then the largest nodes, rejecting overlaps.
    const order = nodes.map((node) => node.index).sort((a, b) => {
      const rank = (i: number) => (i === f ? 3 : i === hovered.current ? 2 : neighbours.has(i) ? 1 : 0) + scales[i]
      return rank(b) - rank(a)
    })
    const u = unitsPerPx.current
    const taken: Box[] = []
    points.forEach(({x,y}, i) => {
      if (!visible[i] || scales[i] < (personal ? .46 : .3)) return
      const gap = 4 * u
      taken.push({ x0: x * RADIUS - gap, y0: y * RADIUS - gap, x1: x * RADIUS + gap, y1: y * RADIUS + gap })
    })
    const limit = VIEW_HALF - 6

    for (const i of order) {
      const el = labelEls.current[i]
      if (!el) continue
      const s = scales[i]
      const isFocus = i === f
      const isHover = i === hovered.current
      const wanted = isFocus || isHover || (s > (personal && !expanded ? .61 : .55) && (!personal || nodes[i].depth < 3 || path.has(nodes[i].parent))) ||
        (neighbours.has(i) && s > .2) || (personal && expanded && f === 0 && nodes[i].depth === 2 && s > .21)
      if (!visible[i] || !wanted) {
        el.setAttribute('opacity', '0')
        el.style.pointerEvents = 'none'
        continue
      }

      const sizePx = (isFocus ? 14 : 10.5 + 3 * s) * (expanded ? 1.1 : 1) * (u > 3 ? .94 : 1)
      const size = sizePx * u
      const width = (labelWidths.current[i] ?? nodes[i].label.length * .54) * size + 5 * u
      const gap = (isFocus ? 17 : 12) * Math.sqrt(s) + 6 * u
      const px = points[i].x * RADIUS
      const py = points[i].y * RADIUS
      const sides: Side[] = isFocus || Math.hypot(px, py) < 1 ? ['below','above','left','right'] : sidesFor(px, py)
      const fits = (box: Box) =>
        box.x0 >= -horizontalLimit.current && box.x1 <= horizontalLimit.current && box.y0 >= -limit && box.y1 <= limit && !taken.some((other) => overlaps(box, other))
      const candidates = sides.map((side) => labelBox(side, px, py, gap, width, size))
      // On compact disks long project names can land on the central label.
      // Try the diagonals as well, with one end of the label near its node.
      if (personal && !expanded && neighbours.has(i) && !isFocus) {
        const shifted = px + Math.sign(px) * width * .38
        candidates.push(labelBox('below', shifted, py, gap, width, size), labelBox('above', shifted, py, gap, width, size))
      }
      // Shift a top/bottom label sideways if its preferred position crosses a narrow viewport.
      for (const candidate of candidates) {
        if (candidate.anchor !== 'middle') continue
        const { box } = candidate
        const shift = Math.max(0, -horizontalLimit.current - box.x0) - Math.max(0, box.x1 - horizontalLimit.current)
        candidate.tx += shift
        box.x0 += shift
        box.x1 += shift
      }
      const placed = candidates.find(candidate => fits(candidate.box)) ?? (isFocus && s > .75 ? candidates[0] : null)
      if (!placed) {
        el.setAttribute('opacity', '0')
        el.style.pointerEvents = 'none'
        continue
      }
      el.style.pointerEvents = 'auto'
      taken.push(placed.box)

      el.setAttribute('x', placed.tx.toFixed(2))
      el.setAttribute('y', placed.ty.toFixed(2))
      el.setAttribute('font-size', size.toFixed(2))
      el.setAttribute('stroke-width', (4 * u).toFixed(2))
      el.setAttribute('text-anchor', placed.anchor)
      el.setAttribute('opacity', (isFocus || isHover ? 1 : Math.min(1, .47 + s)).toFixed(3))
      el.dataset.state = isFocus ? 'focus' : 'idle'
    }
  }, [expanded, nodes, edges, branches, personal])

  const animate = useCallback(
    (duration: number, step: (t: number) => Point[], onDone?: () => void) => {
      cancelAnimationFrame(frame.current)
      if (reduceMotion) {
        draw(step(1))
        onDone?.()
        return
      }
      const start = performance.now()
      const tick = (now: number) => {
        const t = clamp01((now - start) / duration)
        draw(step(t))
        if (t < 1) frame.current = requestAnimationFrame(tick)
        else onDone?.()
      }
      frame.current = requestAnimationFrame(tick)
    },
    [draw, reduceMotion],
  )

  const recenter = useCallback(
    (target: number) => {
      const restoreLayout = target === 0
      const from = displayed.current.slice()
      const b = from[target]
      focus.current = target
      setCurrent(target)
      if (inspector.current) inspector.current.scrollTop = 0
      setQuery('')
      setSearching(false)
      setCursor(0)
      hovered.current = -1
      if (document.activeElement === input.current && window.matchMedia('(pointer: coarse)').matches) input.current?.blur()

      // When resetting, also undo the rotation that repeated recentering accumulates.
      let turn = 0
      if (restoreLayout) {
        const probe = translateToOrigin(from[1], b)
        turn = Math.atan2(layout[1].y, layout[1].x) - Math.atan2(probe.y, probe.x)
        turn = Math.atan2(Math.sin(turn), Math.cos(turn))
      }

      animate(
        RECENTER_MS,
        (t) => {
          const e = easeInOutCubic(t)
          const c = alongGeodesic(b, e)
          return from.map((z) => rotate(translateToOrigin(z, c), turn * e))
        },
        restoreLayout ? () => draw(layout) : undefined,
      )
    },
    [animate, draw, layout],
  )

  useLayoutEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const measure = () => {
      const width = svg.clientWidth
      if (width > 0) {
        unitsPerPx.current = (VIEW_HALF * 2) / width
        const available = svg.closest('.map-content')?.clientWidth ?? width
        horizontalLimit.current = (expanded ? width : available) * unitsPerPx.current / 2 - 8 * unitsPerPx.current
      }
      draw(displayed.current)
    }
    // Measure once after fonts load. Drag frames never have to measure live SVG text.
    let disposed = false
    document.fonts.ready.then(() => {
      if (disposed) return
      const context = document.createElement('canvas').getContext('2d')
      const label = labelEls.current[0]
      if (!context || !label) return
      context.font = '500 100px ' + getComputedStyle(label).fontFamily
      labelWidths.current = nodes.map(node => context.measureText(node.label).width / 100)
      measure()
    })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(svg)
    const content = svg.closest('.map-content')
    if (content) observer.observe(content)
    return () => {
      disposed = true
      observer.disconnect()
    }
  }, [draw, expanded, nodes])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const setHover = (index: number) => {
    if (drag.current) return
    hovered.current = index
    draw(displayed.current)
  }

  function grab(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const hit = (event.target as Element).closest('[data-node]')
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      target: hit ? Number(hit.getAttribute('data-node')) : -1, start: diskPosition(event),
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const session = drag.current
    if (session?.id !== event.pointerId) return
    if (!session.relative) {
      if (Math.hypot(event.clientX - session.x, event.clientY - session.y) < 4) return
      cancelAnimationFrame(frame.current)
      hovered.current = -1
      // Fix the grabbed point in its own coordinate frame for the entire gesture.
      session.relative = displayed.current.map(point => translateToOrigin(point, session.start))
    }
    pan(session.relative, diskPosition(event))
  }

  function pan(points: Point[], destination: Point) {
    const next = points.map(point => translateFromOrigin(point, destination))
    // Keep a way back into view, even after dragging repeatedly towards the rim.
    if (next.some((point,i) => conformalScale(point) > .16 && (!personal || nodeEls.current[i]?.style.display !== 'none'))) draw(next)
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Home') {
      event.preventDefault()
      recenter(0)
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      recenter(current)
      return
    }
    const x = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    const y = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!x && !y) return
    event.preventDefault()
    cancelAnimationFrame(frame.current)
    pan(displayed.current, { x: x * .12, y: y * .12 })
  }

  function release(event: PointerEvent<SVGSVGElement>) {
    const session = drag.current
    if (session?.id !== event.pointerId) return
    drag.current = null
    if (event.type === 'pointerup' && !session.relative && session.target >= 0) recenter(session.target)
    else setHover(-1)
  }

  const selected = nodes[current]
  const listBranch = selected.label === 'Stack' || selected.label === 'Tools'
  const description = expanded && personal && listBranch
    ? 'Select an item to see how I used it in ' + nodes[selected.parent].label + '.'
    : personal ? selected.detail : topicNotes[selected.label]
  const heading = personal ? 'Portfolio' : 'AI'
  const parent = selected.parent
  const leaf = branches[current].length === 0
  const related = leaf ? branches[parent].filter(node => node.index !== current) : branches[current]
  const trail = [current]
  for (let i = parent; i >= 0; i = nodes[i].parent) trail.unshift(i)
  return (
    <figure className="topic-map">
      <figcaption className="sr-only">{heading} map. Drag to pan or select a topic to focus. Type in search and use the arrow keys and Enter to navigate.</figcaption>
      <div className="map-tools">
        <div className="relative min-w-0 grow"
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setSearching(false) }}>
          <Search size={16} className="pointer-events-none absolute top-2.5 left-3"/>
          <input
            ref={input} role="combobox" aria-label={personal ? 'Search portfolio' : 'Search topics'} aria-autocomplete="list"
            aria-controls={listId} aria-expanded={searching}
            aria-activedescendant={searching && matches[cursor] ? listId + cursor : undefined}
            value={query} placeholder={personal ? 'Search portfolio' : 'Search ' + nodes.length + ' topics'} autoComplete="off"
            onFocus={() => setSearching(true)}
            onClick={() => setSearching(true)}
            onChange={e => { setQuery(e.target.value); setCursor(0); setSearching(true) }}
            onKeyDown={e => {
              if (e.key === 'Escape' && searching) {
                e.preventDefault()
                e.stopPropagation()
                setSearching(false)
                setQuery('')
                setCursor(0)
              }
              if (e.key === 'Enter' && searching && matches[cursor]) recenter(matches[cursor].index)
              if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && matches.length) {
                e.preventDefault()
                const next = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length
                setSearching(true)
                setCursor(next)
                document.getElementById(listId + next)?.scrollIntoView({ block:'nearest', behavior:'instant' })
              }
            }}
          />
          <ul id={listId} role="listbox" aria-label={heading + ' topics'} hidden={!searching} className="topic-results">
            {matches.map((node,i) => (
              <li key={node.index} id={listId+i} role="option" aria-selected={cursor === i}
                onMouseDown={e => e.preventDefault()}
                onClick={() => recenter(node.index)}>
                <span/>{node.label}
                {personal && node.depth >= 2 && <small>{nodes[node.depth > 3 ? nodes[node.parent].parent : node.parent].label}</small>}
              </li>
            ))}
            {!matches.length && <li role="presentation">No topics found</li>}
          </ul>
        </div>
        <button type="button" aria-label="Parent topic" title="Parent topic" disabled={parent < 0} onClick={() => recenter(parent)}><ChevronLeft size={17}/></button>
        <button type="button" aria-label="Reset map" title="Reset map" onClick={() => recenter(0)}><RotateCcw size={16}/></button>
        <button type="button" aria-label={expanded ? 'Restore map' : 'Expand map'} title={expanded ? 'Restore map' : 'Expand map'}
          data-window-toggle onClick={toggle}>
          {expanded ? <X size={19}/> : <Maximize2 size={16}/>}
        </button>
      </div>
      <div className="map-content">
        <div className="map-stage" role="group" tabIndex={0} onKeyDown={navigate}
          aria-label={heading + ' map. Use arrow keys to pan, Enter to recenter, or Home to reset.'}>
          <svg
            ref={svgRef}
            viewBox={`${-VIEW_HALF} ${-VIEW_HALF} ${VIEW_HALF * 2} ${VIEW_HALF * 2}`}
            className="absolute inset-0 size-full touch-none select-none"
            onPointerDown={grab} onPointerMove={move} onPointerUp={release}
            onPointerCancel={release} onLostPointerCapture={release}
            aria-hidden="true"
          >
            <circle r={RADIUS} fill="none" stroke="var(--line-strong)" vectorEffect="non-scaling-stroke" />
            {RINGS.map((ring) => (
              <circle
                key={ring}
                r={ring * RADIUS}
                fill="none"
                strokeDasharray="2 7"
                vectorEffect="non-scaling-stroke"
                stroke="var(--line)"
              />
            ))}

            <g fill="none" strokeWidth={1}>
              {edges.map((node, k) => (
                <path
                  key={node.index}
                  ref={(el) => {
                    edgeEls.current[k] = el
                  }}
                  vectorEffect="non-scaling-stroke"
                  stroke="var(--fog)"
                />
              ))}
            </g>

            <circle ref={haloRef} fill="var(--signal)" fillOpacity=".17" />

            <g>
              {nodes.map((node) => (
                <circle
                  key={node.index}
                  ref={(el) => {
                    nodeEls.current[node.index] = el
                  }}
                  className="topic-dot"
                />
              ))}
            </g>

            <g>
              {nodes.map((node) => (
                <circle
                  key={node.index}
                  ref={(el) => {
                    hitEls.current[node.index] = el
                  }}
                  className="cursor-pointer fill-transparent"
                  onPointerEnter={() => setHover(node.index)}
                  onPointerLeave={() => setHover(-1)}
                  data-node={node.index}
                />
              ))}
            </g>
            <g className="font-sans">
              {nodes.map((node) => (
                <text
                  key={node.index}
                  ref={(el) => {
                    labelEls.current[node.index] = el
                  }}
                  dominantBaseline="central"
                  opacity={0}
                  className="cursor-pointer [paint-order:stroke] [stroke-linejoin:round] data-[state=focus]:font-semibold"
                  data-node={node.index}
                >
                  {node.label}
                </text>
              ))}
            </g>

          </svg>
        </div>

        <div className="map-foot" ref={inspector} tabIndex={0} role="region" aria-label="Topic details">
          <div aria-live="polite" aria-atomic="true">
            <div className="map-trail">
              {trail.map(i => i === current ?
                <strong key={i}>{nodes[i].label}</strong> :
                <span key={i}><button onClick={() => recenter(i)}>
                  {i === 0 ? heading : nodes[i].label}
                </button> ›</span>)}
              {selected.href && <a href={selected.href}>View on page ↗</a>}
            </div>
            <p>{description}</p>
          </div>
          {expanded && related.length > 0 && <div className="map-links">
            {leaf && <div className="related-label">Also in {nodes[parent].label}</div>}
            {related.map(child => (
              <button key={child.index} onClick={() => recenter(child.index)}>{child.label}<span aria-hidden="true">›</span></button>
            ))}
          </div>}
        </div>
      </div>
    </figure>
  )
}
