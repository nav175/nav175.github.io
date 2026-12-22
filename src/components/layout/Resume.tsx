import { Download, Printer } from 'lucide-react'
import { profile } from '../../data/profile'
import { education, resumeExperience, resumeProjects, resumeSkills, type ResumeEntry } from '../../data/resume'
import './resume.css'

/** Key words are marked **like this** in the shared resume data. */
const emphasize = (text: string) =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

/** Print the same one-page PDF people download. */
function printPdf() {
  // Phones and Safari can't reliably print a PDF from inside a page, so open it there instead.
  const agent = navigator.userAgent
  const safari = agent.includes('Safari') && !/Chrome|Chromium|Edg/.test(agent)
  if (safari || !navigator.pdfViewerEnabled || matchMedia('(pointer: coarse)').matches) {
    window.open(profile.links.resume, '_blank')
    return
  }
  document.getElementById('resume-print')?.remove()
  const frame = document.createElement('iframe')
  frame.id = 'resume-print'
  frame.title = 'Resume to print'
  frame.setAttribute('aria-hidden', 'true')
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
  frame.onload = () => {
    try {
      frame.contentWindow!.focus()
      frame.contentWindow!.print()
    } catch {
      window.open(profile.links.resume, '_blank')
    }
  }
  frame.src = profile.links.resume
  document.body.append(frame)
}

function Entry({ title, org, location, period, link, points }: ResumeEntry) {
  const [name, ...labels] = title.split(' | ')
  return (
    <article>
      <div className="resume-entry">
        <h3>
          {name}
          {labels.map(label => <em key={label}>{label}</em>)}
          {link && <a href={link.href}>{link.label}</a>}
          <span>{org}{location && ', ' + location}</span>
        </h3>
        <small>{period}</small>
      </div>
      <ul>{points.map(point => <li key={point}>{emphasize(point)}</li>)}</ul>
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
          <button type="button" aria-label="Print the one-page resume" title="Print the one-page resume" onClick={printPdf}><Printer size={16}/></button>
          <a href={profile.links.resume} download="Navjot-Singh-Resume.pdf"><Download size={15}/> One-page PDF</a>
        </div>
      </header>
      <address>
        <span>Surrey, BC</span>
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <a href={profile.links.github}>github.com/nav175</a>
        <a href={profile.links.linkedin}>linkedin.com/in/navjot-s</a>
        <span className="basis-full">Open to {profile.openTo}</span>
      </address>
      <section>
        <h2>Education</h2>
        <Entry {...education}/>
      </section>
      <section>
        <h2>Technical skills</h2>
        <dl>{resumeSkills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl>
      </section>
      <section>
        <h2>Experience</h2>
        {resumeExperience.map(entry => <Entry key={entry.org} {...entry}/>)}
      </section>
      <section>
        <h2>Projects</h2>
        {resumeProjects.map(entry => <Entry key={entry.title} {...entry}/>)}
      </section>
    </article>
  )
}
