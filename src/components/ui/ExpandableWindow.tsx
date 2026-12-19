import { useLayoutEffect, useRef, type ReactNode } from 'react'

interface WindowProps {
  label: string
  className: string
  expanded: boolean
  onRestore: () => void
  children: ReactNode
}

/** Move the same DOM into the top layer, keeping pan, scroll and input state intact. */
export function ExpandableWindow({ label, className, expanded, onRestore, children }: WindowProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const el = dialog.current
    const slot = el?.parentElement
    if (!el || !slot || el.matches(':modal') === expanded) return
    el.getAnimations().forEach(animation => animation.cancel())
    const from = el.getBoundingClientRect()
    if (expanded) {
      origin.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      slot.style.height = slot.offsetHeight + 'px'
      el.close()
      const restore = el.querySelector<HTMLElement>('[data-window-toggle]')
      if (restore) restore.autofocus = true
      el.showModal()
      if (restore) restore.autofocus = false
    } else {
      el.close()
      el.open = true
      slot.style.removeProperty('height')
      origin.current?.focus({ preventScroll: true })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const to = el.getBoundingClientRect()
    if (!from.width || !to.width || to.height < 80) return
    const dx = from.left - to.left
    const dy = from.top - to.top
    el.animate([
      { transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + from.width / to.width + ',' + from.height / to.height + ')' },
      { transformOrigin: '0 0', transform: 'none' },
    ], { duration: 225, easing: 'cubic-bezier(.2,.74,.32,1)' })
  }, [expanded])

  return (
    <div className="min-w-0">
      <dialog open ref={dialog} aria-label={label} className={className}
        onCancel={event => { event.preventDefault(); onRestore() }}
        onClick={event => {
          if (expanded && (event.target === event.currentTarget || (event.target as Element).closest('a[href^="#"]'))) onRestore()
        }}>
        {children}
      </dialog>
    </div>
  )
}
