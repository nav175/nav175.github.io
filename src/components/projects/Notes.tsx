import { ArrowUpRight } from 'lucide-react'
import { decisions, reflections } from '../../data/notes'
import { featuredProjects } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'

export function Decisions() {
  return (
    <section id="decisions" className="reading-section" aria-labelledby="decisions-title">
      <SectionHeading id="decisions-title" title="Key decisions" />
      <div className="divide-y divide-line">
        {decisions.map(({ project, title, text }) => (
          <article key={project} id={'decision-' + project} className="scroll-mt-6 py-6 first:pt-0 last:pb-0">
            <a href={'#project-' + project} className="inline-flex items-center gap-1 font-mono text-xs text-fog hover:text-signal">
              {featuredProjects.find(item => item.id === project)?.name} <ArrowUpRight size={13} aria-hidden/>
            </a>
            <h3 className="my-2 text-xl font-medium tracking-tight text-mist">{title}</h3>
            <p className="leading-relaxed text-pretty text-fog">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Reflections() {
  return (
    <section id="reflections" className="reading-section" aria-labelledby="reflections-title">
      <SectionHeading id="reflections-title" title="Reflections" />
      <div className="space-y-6">
        {reflections.map(({ title, text }) => (
          <p key={title} className="leading-relaxed text-pretty text-fog">
            <strong className="font-semibold text-mist">{title}</strong> {text}
          </p>
        ))}
      </div>
    </section>
  )
}
