import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { Resume } from './components/layout/Resume'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Experience } from './components/experience/Experience'
import { Hero } from './components/hero/Hero'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { Decisions, Reflections } from './components/projects/Notes'
import { Projects } from './components/projects/Projects'
import { Skills } from './components/skills/Skills'
import { ThemeProvider } from './components/layout/ThemeProvider'

function onHashChange(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function toggleRecruiter() {
  if (location.hash !== '#resume') {
    const previous = { hash: location.hash, scroll: window.scrollY }
    history.pushState({ portfolio: previous }, '', '#resume')
    window.dispatchEvent(new Event('hashchange'))
  } else if (history.state?.portfolio) {
    history.back()
  } else {
    location.hash = 'top'
  }
}

export default function App() {
  const recruiter = useSyncExternalStore(onHashChange, () => location.hash === '#resume', () => false)
  const restore = useRef<{ scroll: number } | null>(null)
  useLayoutEffect(() => {
    if (recruiter) {
      restore.current = history.state?.portfolio ?? { scroll: 0 }
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (restore.current) {
      window.scrollTo({ top: restore.current.scroll, behavior: 'instant' })
      restore.current = null
    }
  }, [recruiter])

  useEffect(() => {
    if (!recruiter) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('.theme-stack[data-open=true]')) toggleRecruiter()
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [recruiter])

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <div className="grain relative isolate min-h-dvh overflow-x-clip">
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <Nav recruiter={recruiter} toggleRecruiter={toggleRecruiter} />
            <main id="main" tabIndex={-1} className="focus-visible:outline-none">
              {recruiter && <Resume />}
              <div hidden={recruiter}>
                <Hero />
                <Projects />
                <Decisions />
                <Experience />
                <Skills />
                <Reflections />
              </div>
            </main>
            {!recruiter && <Footer />}
          </div>
        </LazyMotion>
      </MotionConfig>
    </ThemeProvider>
  )
}
