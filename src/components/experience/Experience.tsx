import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'
import { Timeline } from './Timeline'

const facts = [
  { label: 'Studying', value: `BSc Computing Science, ${profile.school}` },
  { label: 'Graduating', value: 'May 2028' },
  { label: 'Based in', value: profile.location },
  { label: 'Speaks', value: profile.spokenLanguages.join(', ') },
  { label: 'CGPA', value: '3.76 / 4.33' },
]

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-14 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pt-20 lg:pb-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="experience-title"
            title="Experience"
            description="I like working close to the people who use what I build: classroom staff in campus IT, the yard crew at Skytec, and now the team at The UPS Store."
          />
          <div className="mt-9">
            <dl className="divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-[14.5px]">
                  <dt className="text-smoke">{fact.label}</dt>
                  <dd className="text-fog">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <Timeline />
      </div>
    </section>
  )
}
