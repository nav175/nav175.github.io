import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useHydrated } from '../../hooks/useHydrated'
import { useTheme } from '../../hooks/useTheme'
import { resolveTheme, type ThemePreference } from '../../lib/theme'

const modes = [
  { key: 'light', label: 'Light', Icon: Sun },
  { key: 'system', label: 'System', Icon: Monitor },
  { key: 'dark', label: 'Dark', Icon: Moon },
] as const

export function ThemeToggle() {
  const { preference: saved, resolved, setPreference } = useTheme()
  const preference = useHydrated() ? saved : 'system'
  const [expanded, setExpanded] = useState(false)
  const group = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  function open() {
    clearTimeout(timer.current)
    setExpanded(true)
  }

  function close() {
    clearTimeout(timer.current)
    setExpanded(false)
  }

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!group.current?.contains(event.target as Node)) close()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      clearTimeout(timer.current)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  function choose(mode: ThemePreference, button: HTMLButtonElement) {
    if (!expanded) {
      open()
      return
    }
    const rect = button.getBoundingClientRect()
    close()
    if (resolved === resolveTheme(mode) || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPreference(mode)
      return
    }
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    document.documentElement.style.setProperty('--wipe-origin', `${x}px ${y}px`)
    document.startViewTransition(() => flushSync(() => setPreference(mode)))
  }

  return (
    <div className="theme-stack" role="group" aria-label="Color theme" ref={group} data-open={expanded}
      onPointerEnter={event => { if (event.pointerType === 'mouse') open() }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse' && !group.current?.matches(':has(:focus-visible)')) {
          timer.current = window.setTimeout(close, 140)
        }
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}>
      <div className="theme-options">
        {modes.map(({key, label, Icon}) => (
          <button type="button" key={key} data-mode={key} aria-label={label + ' theme'}
            aria-pressed={key === preference} tabIndex={expanded || key === preference ? 0 : -1}
            onFocus={e => { if (e.currentTarget.matches(':focus-visible')) open() }}
            onKeyDown={event => {
              if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
              event.preventDefault()
              open()
              const items = group.current!.querySelectorAll('button')
              const offset = event.key === 'ArrowLeft' ? -1 : 1
              items[(modes.findIndex(mode => mode.key === key) + offset + modes.length) % modes.length].focus()
            }}
            onClick={event => choose(key, event.currentTarget)}>
            <Icon size={15} strokeWidth={1.7} aria-hidden />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
