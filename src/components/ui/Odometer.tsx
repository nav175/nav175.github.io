import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

export function Odometer({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  if (!visible || reduced) return <span ref={ref}>{value}</span>
  return (
    <span className="inline-flex items-center tabular-nums select-none" ref={ref}>
      <span className="sr-only">{value}</span>
      {Array.from(value, (char, i) => (
        /\d/.test(char) ?
          <span key={i} className="relative inline-block h-[1.25em] overflow-hidden leading-[1.25]" aria-hidden="true">
            <span className="invisible">0</span>
            <span
              className="absolute inset-x-0 top-0 text-center digit-wheel"
              style={{ transform: 'translateY(-' + (Number(char) + 1) * 1.25 + 'em)', animationDelay: i * 24 + 'ms' }}
            >
              {'90123456789'.split('').map((digit, j) => <span key={j} className="block">{digit}</span>)}
            </span>
          </span> : <span aria-hidden="true" key={i}>{char}</span>
      ))}
    </span>
  )
}
