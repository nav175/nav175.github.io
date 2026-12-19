import { renderToString } from 'react-dom/server'
import App from './App'
import { profile } from './data/profile'
import { featuredProjects } from './data/projects'

const url = 'https://nav175.github.io/'
const person = { '@id': url + '#navjot' }
const projects = featuredProjects.map(project => {
  const repository = project.links.find(link => link.kind === 'code')
  const link = url + '#project-' + project.id
  return {
    '@type': 'SoftwareSourceCode', '@id': link, url: link, name: project.name,
    description: project.summary, contributor: person, award: project.award,
    codeRepository: repository?.href, keywords: project.stack,
  }
})

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage', '@id': url, url, name: 'Navjot Singh | Software Developer & Data Analyst',
      mainEntity: person, image: url + 'og-image.png',
      hasPart: projects.map(project => ({ '@id': project['@id'] })),
    },
    {
      '@type': 'Person', ...person, name: profile.name, url, jobTitle: 'Software Developer',
      affiliation: { '@type': 'CollegeOrUniversity', name: profile.school },
      sameAs: [profile.links.github, profile.links.linkedin, profile.links.devpost],
      knowsLanguage: profile.spokenLanguages,
    },
    ...projects,
  ],
}

export const content = renderToString(<App />)
