export type TimelineKind = 'work' | 'award' | 'education'

export interface TimelineEntry {
  id: string
  kind: TimelineKind
  period: string
  title: string
  org: string
  location: string
  summary: string
  highlights?: string[]
  tags?: string[]
  link?: { label: string; href: string }
}

export const timeline: TimelineEntry[] = [
  {
    id: 'i2i',
    kind: 'work',
    period: 'Jan – Apr 2027',
    title: 'Incoming Business Data Analyst',
    org: 'SFU i2I Research & Innovation Institute',
    location: 'Burnaby, BC',
    summary:
      'During this co-op, I’ll help program teams prepare and validate data for an Airtable CRM rollout, test workflows and document reporting requirements.',
  },
  {
    id: 'stormhacks',
    kind: 'award',
    period: 'Oct 2026',
    title: 'StormHacks 2026 winner',
    org: 'HyperSpace',
    location: 'SFU Burnaby',
    summary:
      'Our team of three built an interactive map of AI research. I worked on search ranking, cited answers and tools for tracing connections between topics.',
    link: { label: 'Devpost', href: 'https://devpost.com/software/hyperspace' },
  },
  {
    id: 'skytec',
    kind: 'work',
    period: 'May – Aug 2026',
    title: 'Software Developer Co-op',
    org: 'Skytec Supply Inc.',
    location: 'Surrey, BC',
    summary:
      'On a two-person team, I co-built Skytec Stockroom and handled its App Store release. I worked directly with office and yard staff to decide what to build next.',
    highlights: [
      'I used PostgreSQL access policies to keep client records private and limit yard staff to stock changes.',
      'I fixed duplicate order numbers by moving numbering into a locked database function and guarding against double taps.',
      'I added automated tests for stock calculations to the release workflow in GitHub Actions.',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'fic',
    kind: 'work',
    period: 'May – Dec 2024',
    title: 'Technology Specialist',
    org: 'Fraser International College',
    location: 'Burnaby, BC',
    summary:
      'I supported 30+ students, instructors and staff. I standardized incident logs and used Excel pivot tables to show which classrooms had recurring network problems.',
  },
  {
    id: 'education',
    kind: 'education',
    period: 'Sep 2024 – Dec 2027 (expected)',
    title: 'BSc, Computing Science',
    org: 'Simon Fraser University',
    location: 'Burnaby, BC',
    summary:
      'Dean’s Honour Roll, Spring 2026. My coursework includes database systems, machine learning, systems programming and software engineering.',
  },
]
