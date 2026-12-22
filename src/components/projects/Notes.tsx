import { ArrowUpRight } from 'lucide-react'
import { decisions, reflections } from '../../data/notes'
import { featuredProjects } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'

export function Decisions() {
  return (
    <section id="decisions" aria-labelledby="decisions-title">
      <div className="reading-section">
        <SectionHeading id="decisions-title" title="Key decisions"
          description="Three problems that didn’t have an obvious answer, and what I chose to do about them." />
        <div className="divide-y divide-line">
          {decisions.map(({ project, title, text }) => (
            <article key={project} id={'decision-' + project} className="scroll-mt-6 py-6 first:pt-0 last:pb-0">
              <a href={'#project-' + project} className="inline-flex items-center gap-1 py-1 font-mono text-xs text-fog hover:text-signal">
                {featuredProjects.find(item => item.id === project)?.name} <ArrowUpRight size={13} aria-hidden/>
              </a>
              <h3 className="mt-1 mb-2 text-xl font-medium tracking-tight text-mist">{title}</h3>
              <p className="leading-relaxed text-pretty text-fog">{text}</p>
            </article>
          ))}
        </div>
      </div>
      <div id="reflections" className="lessons">
        <h3 className="text-lg font-semibold tracking-tight text-mist">What I’ve learned</h3>
        <ul>
          {reflections.map(({ title, text }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
