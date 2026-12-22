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
    title: 'Incoming Business Analyst',
    org: 'SFU i2I Research & Innovation Institute',
    location: 'Burnaby, BC',
    summary:
      'I’m joining the institute-wide rollout of Airtable Enterprise, which brings CRM, program management and reporting onto one platform for a national research and innovation network.',
    highlights: [
      'I’ll map, clean and validate data from Excel, SharePoint, Microsoft Forms and stakeholder databases so it can move into one connected data model.',
      'I’ll turn what staff need into technical requirements for the external developers, then test the interfaces, automations and workflows before launch.',
      'I’ll build interim dashboards and automated reports, and write the data dictionaries and guides that keep the system running.',
    ],
    tags: ['Airtable', 'Data migration', 'Automation', 'Power Query', 'User testing'],
  },
  {
    id: 'ups',
    kind: 'work',
    period: 'Sept 2026 – Present',
    title: 'Software Developer & Store Associate',
    org: 'The UPS Store',
    location: 'Surrey, BC',
    summary:
      'I build the store’s in-house software and look after its technology. I made BoxDesk, the live app it uses to manage rental mailboxes, by myself from start to finish.',
    highlights: [
      'BoxDesk handles rentals, renewals, cancellations, holder records, receipts and reports.',
      'Owners, managers and associates each get their own access, enforced by the database. Changes are logged, and owners can undo a recent one.',
      'I brought in holder records from the store’s older system and built a check that flags differences between the two.',
      'I deployed the store’s new workstations, moved the data over from the old PCs, and handle printer, workstation and software issues.',
      'I also help design and produce print materials such as business cards, and I’m now working on more software for the store.',
    ],
    tags: ['JavaScript', 'Supabase', 'PostgreSQL', 'Python', 'Cloudflare Pages'],
    link: { label: 'See BoxDesk', href: '#project-boxdesk' },
  },
  {
    id: 'stormhacks',
    kind: 'award',
    period: 'Oct 2026',
    title: 'StormHacks 2026 winner',
    org: 'HyperSpace',
    location: 'SFU Burnaby',
    summary:
      'Our team of three built an interactive map of AI topics. I built the map display and the backend for search, cited answers and tracing how topics connect.',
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
      'I co-built Skytec Stockroom and handled its App Store release. I worked directly with office and yard staff to decide what to build next.',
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
    period: 'Sept 2024 – May 2028 (expected)',
    title: 'BSc, Computing Science',
    org: 'Simon Fraser University',
    location: 'Burnaby, BC',
    summary:
      'Dean’s Honour Roll, Spring 2026. My coursework includes database systems, machine learning, systems programming and software engineering.',
  },
]
