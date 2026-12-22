/**
 * Typesets the one-page public/assets/pdf/Navjot-Resume.pdf from the `short` points in src/data/resume.ts.
 * Needs tectonic (`brew install tectonic`). Run with `npm run resume`.
 * The phone number is left off on purpose: this PDF is public.
 */
import { execFileSync } from 'node:child_process'
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { profile } from '../src/data/profile.ts'
import { education, resumeExperience, resumeProjects, resumeSkills } from '../src/data/resume.ts'

const special = { '\\': '\\textbackslash{}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}' }
const escape = text => text.replace(/[\\~^&%$#_{}]/g, char => special[char] ?? '\\' + char).replaceAll(' – ', ' -- ')
const tex = text => escape(text).replace(/\*\*(.+?)\*\*/g, '\\textbf{$1}')
const link = (label, href) => `\\href{${href}}{${escape(label)}}`
const points = items => `\\resumeItemListStart
${items.map(item => `  \\resumeItem{${tex(item)}}`).join('\n')}
\\resumeItemListEnd`
const list = items => `\\resumeSubHeadingListStart
${items.join('\n\n')}
\\resumeSubHeadingListEnd`

const job = ({ title, period, org, location, short: items }) =>
  `\\resumeSubheading{${escape(title)}}{${escape(period)}}{${escape(org)}}{${escape(location)}}\n${points(items)}`

const project = ({ title, period, org, link: url, short: items }) => {
  const names = title.split(' | ').map(part => `\\textbf{${escape(part)}}`)
  if (url) names.push(link(url.label, url.href))
  return `\\resumeProjectHeading{${names.join(' $|$ ')}}{${escape(period)}}{${escape(org)}}\n${points(items)}`
}

const bare = url => url.replace(/^https:\/\/(www\.)?/, '')
const contacts = [
  'Surrey, BC',
  link(profile.email, 'mailto:' + profile.email),
  link('nav175.github.io', 'https://nav175.github.io'),
  link(bare(profile.links.github), profile.links.github),
  link(bare(profile.links.linkedin), profile.links.linkedin),
]

const body = `\\begin{center}
  \\textbf{\\Huge ${profile.name}} \\\\ \\vspace{3pt}
  \\small ${contacts.join(' $|$ ')}
\\end{center}

\\section{Education}
${list([`\\resumeSubheading{${escape(education.title)}}{${education.location}}{${escape(education.org)}}{${education.period}}\n${points(education.short)}`])}

\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
  \\small{\\item{
${resumeSkills.map(([name, items]) => `    \\textbf{${escape(name)}:} ${escape(items)}`).join(' \\\\\n')}
  }}
\\end{itemize}

\\section{Experience}
${list(resumeExperience.filter(item => item.short).map(job))}

\\section{Projects}
${list(resumeProjects.filter(item => item.short).map(project))}`

const template = await readFile(new URL('./resume-template.tex', import.meta.url), 'utf8')
const dir = await mkdtemp(join(tmpdir(), 'resume-'))
try {
  await writeFile(join(dir, 'Navjot-Resume.tex'), template.replace('\n%%BODY%%\n', () => '\n' + body + '\n'))
  execFileSync('tectonic', ['--outdir', dir, join(dir, 'Navjot-Resume.tex')], { stdio: ['ignore', 'ignore', 'inherit'] })
  await copyFile(join(dir, 'Navjot-Resume.pdf'), new URL('../public/assets/pdf/Navjot-Resume.pdf', import.meta.url))
  console.log('Wrote public/assets/pdf/Navjot-Resume.pdf')
} finally {
  await rm(dir, { recursive: true, force: true })
}
