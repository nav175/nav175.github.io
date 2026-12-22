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
  const [open, setOpen] = useState(false)
  const group = useRef<HTMLDivElement>(null)
  const current = modes.find(mode => mode.key === preference)!

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!group.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  function choose(mode: ThemePreference, button: HTMLButtonElement) {
    const rect = button.getBoundingClientRect()
    setOpen(false)
    if (resolved === resolveTheme(mode) || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPreference(mode)
      return
    }
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    document.documentElement.style.setProperty('--wipe-origin', `${x}px ${y}px`)
    document.startViewTransition(() => flushSync(() => setPreference(mode)))
  }

  // Phones fold the three choices behind one button. Wider screens always show them.
  return (
    <div className="theme-stack" role="group" aria-label="Color theme" ref={group} data-open={open}>
      <button type="button" className="theme-trigger" aria-expanded={open} aria-label="Change color theme" onClick={() => setOpen(!open)}>
        <current.Icon size={16} strokeWidth={1.7} aria-hidden />
      </button>
      <div className="theme-options">
        {modes.map(({ key, label, Icon }) => (
          <button type="button" key={key} data-mode={key} aria-label={label + ' theme'}
            aria-pressed={key === preference} onClick={event => choose(key, event.currentTarget)}>
            <Icon size={15} strokeWidth={1.7} aria-hidden />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
