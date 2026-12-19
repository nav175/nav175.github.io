import type { ReactNode } from 'react'
import { Minus, Plus } from 'lucide-react'

interface DiagramProps {
  title: string
  label: string
  value: number
  suffix?: string
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  children: ReactNode
  result: string
}

export function Diagram({ title, label, value, suffix, min, max, step = 1, onChange, result, children }: DiagramProps) {
  return (
    <figure aria-label={title} className="lab-preview">
      <div className="flex items-center justify-between border-b border-line py-1 pr-1.5 pl-3.5 text-[13px]">
        <span>{label}</span>
        <div className="flex items-center">
          <button aria-label={'Decrease ' + label} disabled={value <= min} onClick={() => onChange(value - step)}>
            <Minus size={14}/>
          </button>
          <span className="w-10 text-center font-mono text-xs text-mist">{value}{suffix}</span>
          <button aria-label={'Increase ' + label} disabled={value >= max} onClick={() => onChange(value + step)}>
            <Plus size={14}/>
          </button>
        </div>
      </div>
      <svg viewBox="0 0 300 108" aria-hidden="true">{children}</svg>
      <figcaption className="pb-3 text-center font-mono text-[11.5px]" aria-live="polite">{result}</figcaption>
    </figure>
  )
}
