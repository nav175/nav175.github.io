import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../../data/profile'
import { Monogram } from '../ui/Monogram'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { id: 'projects', label: 'Work' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Skills' },
  { id: 'reflections', label: 'Reflections' },
  { id: 'contact', label: 'Contact' },
]

export function Nav({ recruiter, toggleRecruiter }: { recruiter: boolean, toggleRecruiter: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>()
  const [menu, setMenu] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const menuLinks = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = menuLinks.current
    const sections = recruiter ? [] : links.map(({ id }) => document.getElementById(id)!)
    const starts: number[] = []
    let bottom = 0

    function update() {
      const y = window.scrollY
      setScrolled(y > 12)
      if (!list) return
      const index = starts.findLastIndex(start => y >= start)
      setActive(links[index]?.id)
      if (index < 0) return
      const start = starts[index]
      const end = starts[index + 1] ?? bottom
      const progress = Math.min(1, (y - start) / (end - start))
      list.style.setProperty('--section-progress', String(progress))
    }

    // Measure only on layout changes. Follow a reading line 35% down the viewport.
    function measure() {
      const line = window.innerHeight * .35
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const tops = sections.map(section => section.getBoundingClientRect().top + window.scrollY)
      bottom = document.documentElement.scrollHeight - window.innerHeight
      let end = bottom
      for (let i = tops.length - 1; i >= 0; i--) {
        // Give Contact room to fill on tall screens without taking over when
        // a link scrolls the previous section to just below the fixed header.
        const previousAnchor = i ? tops[i - 1] - padding : 0
        const reserve = Math.min(window.innerHeight * .2, Math.max(1, (end - previousAnchor) / 2))
        starts[i] = Math.min(tops[i] - line, end - reserve)
        end = starts[i]
      }
      update()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', update)
    }
  }, [recruiter])

  return (
    <header className={'site-nav' + (scrolled || menu ? ' solid' : '')}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false) }}
      onKeyDown={e => { if (menu && e.key === 'Escape') { setMenu(false); menuToggle.current?.focus() } }}>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 max-[390px]:gap-1 sm:px-8">
        <a href={recruiter ? '#resume' : '#top'} className="flex items-center gap-2.5 rounded-[10px] max-[390px]:gap-1.5" aria-label={profile.name + ', back to top'} onClick={event => {
          setMenu(false)
          if (recruiter) {
            event.preventDefault()
            window.scrollTo({ top: 0 })
          }
        }}>
          <Monogram />
          <span className="text-[14.5px] font-medium tracking-tight whitespace-nowrap max-[435px]:text-[13px] max-[390px]:hidden">{profile.name}</span>
        </a>
        {!recruiter && <ul ref={menuLinks} id="links" className={'nav-links' + (menu ? ' expanded' : '')}>
          {links.map(link => (
            <li key={link.id}>
              <a href={'#'+link.id} aria-current={active === link.id ? 'location' : undefined} onClick={() => setMenu(false)}>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>}
        <div className="flex items-center gap-2 max-[390px]:gap-1 sm:gap-3">
          <ThemeToggle />
          <button type="button" className="recruiter-switch" role="switch" aria-label="Recruiter mode"
            aria-checked={recruiter} onClick={() => { setMenu(false); toggleRecruiter() }}>
            <span>Recruiter<span> mode</span></span><i aria-hidden="true"/>
          </button>
          {!recruiter && <button ref={menuToggle} className="grid size-9 place-items-center rounded-lg text-fog lg:hidden"
            aria-expanded={menu} aria-controls="links" aria-label="Navigation menu" onClick={() => setMenu(!menu)}>
            {menu ? <X size={20}/> : <Menu size={20}/>}
          </button>}
        </div>
      </nav>
    </header>
  )
}
