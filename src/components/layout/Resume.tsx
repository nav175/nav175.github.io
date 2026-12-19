import { Download, Printer } from 'lucide-react'
import { profile } from '../../data/profile'
import { timeline } from '../../data/experience'
import './resume.css'

// Match the public PDF while allowing selectable, reflowing text on small screens.
const experience: Record<string, string[]> = {
  i2i: [
    'Will support the Airtable CRM rollout by preparing and validating program data, testing workflows and documenting reporting requirements.',
  ],
  skytec: [
    'Co-built Skytec Stockroom on a two-person team. Shipped inventory and rental dispatch tools to iOS, Android and web from a shared React Native and TypeScript codebase. Managed the App Store release.',
    'Designed most of the Supabase PostgreSQL backend across 32+ migrations. Used row-level security to separate access for clients, yard staff and administrators.',
    'Built two-way QuickBooks Online inventory sync with OAuth 2.0 and signed webhooks. Caught updates that reported success without changing stock by reading back each quantity and flagging mismatches for staff.',
    'Prevented duplicate order numbers with database locking and a double-tap guard. Added automated stock calculation tests to GitHub Actions.',
  ],
  fic: [
    'Supported 30+ staff, instructors and students. Standardized incident logs and built Excel pivot tables and charts to identify recurring issues by classroom and track resolution times.',
    'Automated lab workstation inventory and software deployment with Bash and PowerShell scripts.',
  ],
}

const projects = [
  {
    title: 'HyperSpace', org: 'StormHacks 2026 winner', period: 'Oct 2026',
    points: [
      'Co-built a map of 5,635 Wikipedia topics across 29 AI domains. Combined 1,024-dimensional vector search with BM25 text search in TiDB and tested how the results ranked for natural-language queries.',
      'Built a Gemini Q&A tool that cites topics on the map and a feature that traces the path between two concepts.',
    ],
  },
  {
    title: 'Multithreaded MapReduce Engine', org: 'C, POSIX threads, Linux', period: 'Oct – Nov 2025',
    points: ['Implemented parallel map and reduce workers with mutex-protected results. Passed all 25 course tests, including data-race and memory-leak checks.'],
  },
  {
    title: 'DermaScan AI', org: 'Python, PyTorch, Docker, AWS', period: 'Mar – Apr 2025',
    points: ['Fine-tuned an image classifier on a dataset expanded from roughly 7,500 to 30,000 images through augmentation. Used timing logs to set timeouts that kept overnight training runs from stalling.'],
  },
]

const skills = [
  ['Languages', 'TypeScript, JavaScript, Python, SQL, C, Bash, PowerShell'],
  ['Data & analytics', 'PostgreSQL, Supabase, TiDB, Excel, data validation, reporting, hybrid search'],
  ['Development', 'React, React Native, Expo, Next.js, REST APIs, Git, GitHub Actions, Docker, Linux'],
]

function Entry({ title, org, period, points }: typeof projects[number]) {
  return (
    <article>
      <div className="resume-entry">
        <h3>{title}<span>{org}</span></h3>
        <small>{period}</small>
      </div>
      <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
    </article>
  )
}

export function Resume() {
  return (
    <article className="resume" aria-labelledby="resume-name">
      <header>
        <div>
          <h1 id="resume-name">{profile.name}</h1>
          <p>Software Developer &amp; Data Analyst</p>
        </div>
        <div className="resume-actions">
          <button type="button" aria-label="Print résumé" title="Print résumé" onClick={() => window.print()}><Printer size={16}/></button>
          <a href={profile.links.resume} download="Navjot-Singh-Resume.pdf"><Download size={15}/> Download PDF</a>
        </div>
      </header>
      <address>
        <span>Surrey, BC</span>
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <a href={profile.links.github}>github.com/nav175</a>
        <a href={profile.links.linkedin}>linkedin.com/in/navjot-s</a>
        <a href="https://nav175.github.io/">nav175.github.io</a>
      </address>
      <section>
        <h2>Experience</h2>
        {timeline.filter(entry => entry.kind === 'work').map(({id, title, org, period}) =>
          <Entry key={id} title={id === 'i2i' ? title + ' Co-op' : title} org={org} period={period} points={experience[id]}/>
        )}
      </section>
      <section>
        <h2>Selected projects</h2>
        {projects.map(project => <Entry key={project.title} {...project}/>)}
      </section>
      <section>
        <h2>Education</h2>
        <Entry title="BSc in Computing Science, Co-op" org={profile.school} period="Expected Dec 2027"
          points={['CGPA 3.76/4.33 · Dean’s Honour Roll, Spring 2026 · Burnaby, BC']}/>
      </section>
      <section>
        <h2>Technical skills</h2>
        <dl>{skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl>
      </section>
    </article>
  )
}
