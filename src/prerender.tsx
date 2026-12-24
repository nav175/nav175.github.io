import { renderToString } from 'react-dom/server'
import App from './App'
import { profile } from './data/profile'
import { featuredProjects } from './data/projects'
import { skillGroups } from './data/skills'

const url = 'https://nav175.github.io/'
const person = { '@id': url + '#navjot' }
const site = { '@id': url + '#website' }
const today = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')
const projects = featuredProjects.map(project => {
  const repository = project.links.find(link => link.kind === 'code')
  const demo = project.links.find(link => link.kind === 'demo')
  const link = url + '#project-' + project.id
  return {
    // Private work has no public source code to point to.
    '@type': repository ? 'SoftwareSourceCode' : 'CreativeWork', '@id': link, url: link, name: project.name,
    description: project.summary, contributor: person, award: project.award,
    codeRepository: repository?.href, sameAs: demo?.href, keywords: project.stack,
  }
})
const upcoming = profile.nextRole

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', ...site, url, name: profile.name, inLanguage: 'en-CA', publisher: person },
    {
      '@type': 'ProfilePage', '@id': url, url, name: 'Navjot Singh | Software Developer & Data Analyst',
      isPartOf: site, mainEntity: person, image: url + 'og-image.png', dateModified: today, inLanguage: 'en-CA',
      hasPart: projects.map(project => ({ '@id': project['@id'] })),
    },
    {
      '@type': 'Person', ...person, name: profile.name, givenName: 'Navjot', familyName: 'Singh', url,
      jobTitle: 'Software Developer',
      description: `Computing Science student at ${profile.school} and software developer. ${upcoming.title} at ${upcoming.org}.`,
      address: { '@type': 'PostalAddress', addressLocality: 'Surrey', addressRegion: 'BC', addressCountry: 'CA' },
      affiliation: { '@type': 'CollegeOrUniversity', name: profile.school, url: 'https://www.sfu.ca/' },
      worksFor: { '@type': 'Organization', name: 'The UPS Store' },
      award: 'StormHacks 2026 Winner',
      sameAs: [profile.links.github, profile.links.linkedin, profile.links.devpost],
      knowsAbout: skillGroups.flatMap(group => group.skills.map(skill => skill.name)),
      knowsLanguage: profile.spokenLanguages,
    },
    ...projects,
  ],
}

export const content = renderToString(<App />)
