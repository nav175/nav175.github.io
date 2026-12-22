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
    'An interactive map of AI topics from Wikipedia, made by a team of three. I built the map display and the backend behind it: search that understands plain questions, and answers with citations that take you to their sources on the map.',
  metrics: [
    { value: '5,635', label: 'Wikipedia topics' },
    { value: '29', label: 'domains' },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Canvas', 'TiDB', 'Gemini API', 'BM25'],
  links: [
    { kind: 'demo', label: 'Live demo', href: 'https://hyperspacemap.tech' },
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
    'I fine-tuned a PyTorch image classifier for a research prototype. I expanded the training set from about 7,500 to 30,000 images and trained it on AWS, then served predictions through a Flask API.',
  metrics: [],
  stack: ['Python', 'PyTorch', 'Flask', 'AWS', 'Docker'],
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
    { value: 'Live', label: 'on the App Store' },
    { value: '2-way', label: 'QuickBooks sync' },
    { value: '3', label: 'platforms, one codebase' },
  ],
  stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
  links: [],
  privateNote: 'Proprietary codebase, built for Skytec Supply',
}

export const boxdesk: Project = {
  id: 'boxdesk',
  name: 'BoxDesk',
  context: 'The UPS Store',
  summary:
    'The live app The UPS Store in Surrey uses to manage its rental mailboxes. I built it by myself, from start to finish. It handles rentals, renewals, cancellations and reports, and gives owners, managers and associates different access.',
  metrics: [
    { value: 'Live', label: 'in the store' },
    { value: '3', label: 'staff access levels' },
    { value: 'Solo', label: 'start to finish' },
  ],
  stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Python', 'Cloudflare Pages'],
  links: [],
  privateNote: 'Private app, built for The UPS Store',
}

export const featuredProjects: Project[] = [hyperspace, stockroom, boxdesk, mapreduce, dermascan, iot]

/** Everything else, shown as a compact list. */
export const moreProjects: { name: string; text: string; stack: string; year: string; href?: string }[] = [
  { name: 'Ironlog', text: 'A workout tracker that turns a plain description into a full workout, then suggests your next weight and reps.', stack: 'React Native, Supabase, Gemini', year: '2026', href: 'https://ironlog-tracker.expo.app' },
  { name: 'FluxChat', text: 'A group chat over raw TCP, with private messages and a live roster. Team of three.', stack: 'Python, sockets, Flask', year: '2026' },
  { name: 'Home Lab', text: 'A private network across my devices, with my own services in containers.', stack: 'Tailscale, Docker, Linux', year: '2026' },
  { name: 'Workout Tracker', text: 'A native iPhone app for logging sets, reps and weights that works fully offline.', stack: 'SwiftUI, Core Data', year: '2025' },
  { name: 'StudyPal', text: 'A prototype web tool for working through course materials.', stack: 'Python, JavaScript', year: '2025' },
  { name: 'SkyFare', text: 'A dashboard that compares live flight prices, with a travel chatbot. Team of four.', stack: 'Figma, JavaScript, Gemini', year: '2025' },
  { name: 'SYNC', text: 'A privacy-focused social platform with real-time messaging. Team of five.', stack: 'Node.js, Angular, PostgreSQL', year: '2024' },
  { name: 'Weather & Transit', text: 'Two iPhone apps built on live weather and transit data.', stack: 'Swift, MapKit', year: '2024' },
]
