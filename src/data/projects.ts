export type ProjectLinkKind = 'demo' | 'code' | 'devpost'

export interface ProjectLink {
  kind: ProjectLinkKind
  label: string
  href: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface Project {
  id: string
  name: string
  context: string
  summary: string
  award?: string
  metrics: ProjectMetric[]
  stack: string[]
  links: ProjectLink[]
  /** Shown instead of links when the code belongs to an employer. */
  privateNote?: string
}

export const hyperspace: Project = {
  id: 'hyperspace',
  name: 'HyperSpace',
  context: 'AI knowledge map',
  award: 'StormHacks 2026 winner',
  summary:
    'Our team of three mapped AI topics from Wikipedia. I built the search and Q&A features, including clickable citations that take you from an answer to its sources on the map.',
  metrics: [
    { value: '5,635', label: 'Wikipedia topics' },
    { value: '29', label: 'domains' },
    { value: '1,024', label: 'vector dimensions' },
  ],
  stack: ['Next.js', 'TypeScript', 'TiDB', 'Gemini API', 'BM25'],
  links: [
    { kind: 'demo', label: 'Live demo', href: 'https://hyperspace-henna.vercel.app' },
    { kind: 'code', label: 'Code', href: 'https://github.com/nav175/HyperSpace' },
    { kind: 'devpost', label: 'Devpost', href: 'https://devpost.com/software/hyperspace' },
  ],
}

export const mapreduce: Project = {
  id: 'mapreduce',
  name: 'MapReduce Engine',
  context: 'Systems programming',
  summary:
    'I built a parallel processing library in C. It splits inputs across workers, groups keys and protects shared results with a mutex. It passed all 25 course tests, including race and leak checks.',
  metrics: [],
  stack: ['C', 'POSIX threads', 'Linux', 'CMake'],
  links: [],
}

export const dermascan: Project = {
  id: 'dermascan',
  name: 'DermaScan AI',
  context: 'Computer vision',
  summary:
    'I fine-tuned a PyTorch image classifier for a research prototype. I expanded the training set from about 7,500 to 30,000 images and ran 35 epochs on AWS.',
  metrics: [],
  stack: ['Python', 'PyTorch', 'AWS', 'Docker'],
  links: [],
}

export const iot: Project = {
  id: 'iot-embedded',
  name: 'Sensor Automation',
  context: 'Embedded systems',
  summary:
    'I wrote Arduino firmware to trigger a relay when sensor readings crossed a threshold. A Python service logged the readings while I checked the signals on an oscilloscope.',
  metrics: [],
  stack: ['C', 'Python', 'Arduino', 'Hardware Testing'],
  links: [],
}

export const stockroom: Project = {
  id: 'skytec-stockroom',
  name: 'Skytec Stockroom',
  context: 'Skytec Supply',
  summary:
    'I co-built the app a construction supplier uses to track rentals and dispatch equipment. I designed most of the database, built two-way QuickBooks sync and handled the App Store release.',
  metrics: [
    { value: '3', label: 'platforms, one codebase' },
    { value: '32+', label: 'SQL migrations' },
    { value: '3', label: 'access levels' },
  ],
  stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
  links: [],
  privateNote: 'Proprietary codebase, built for Skytec Supply',
}

export const featuredProjects: Project[] = [hyperspace, stockroom, mapreduce, dermascan, iot]
