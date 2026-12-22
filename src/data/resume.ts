/**
 * The one source for the resume. Recruiter mode shows everything here. `npm run resume`
 * typesets the one-page PDF from the `short` points, and leaves out entries without them.
 * Wrap key words in **bold**.
 */
export interface ResumeEntry {
  title: string
  org: string
  period: string
  location?: string
  link?: { label: string; href: string }
  points: string[]
  /** What the one-page PDF says instead. */
  short?: string[]
}

export const education: ResumeEntry = {
  title: 'Simon Fraser University',
  org: 'B.Sc. in Computing Science (Co-op), CGPA: 3.76/4.33',
  location: 'Burnaby, BC',
  period: 'Expected May 2028',
  points: [
    '**Dean’s Honour Roll** (Spring 2026). Relevant coursework: Data Structures and Programming (A+), Systems Programming, Computer Systems, Software Engineering, Data Communications and Networking, Artificial Intelligence, Database Systems and Machine Learning',
  ],
  short: [
    '**Dean’s Honour Roll** (Spring 2026). Coursework: Data Structures (A+), Systems Programming, Software Engineering, Networking, Artificial Intelligence, Databases, Machine Learning',
  ],
}

export const resumeSkills: [string, string][] = [
  ['Languages', 'TypeScript, JavaScript, Python, SQL (PL/pgSQL), C, C++, Java, Swift, Bash, PowerShell, HTML/CSS'],
  ['Web & mobile', 'React, React Native (Expo), Next.js, SwiftUI, Node.js, Flask, Tailwind CSS, HTML5 Canvas, Figma'],
  ['Data & AI', 'PostgreSQL, Supabase, TiDB Cloud, vector and full-text search, Gemini API, RAG, PyTorch, Excel'],
  ['Cloud & tools', 'AWS (S3), Docker, Linux, Git, GitHub Actions, REST APIs, webhooks, OAuth 2.0, Jest, CMake, Jira'],
]

export const resumeExperience: ResumeEntry[] = [
  {
    title: 'Incoming Business Analyst (Co-op)',
    org: 'SFU i2I Research & Innovation Institute',
    location: 'Burnaby, BC',
    period: 'Jan 2027 – Apr 2027',
    points: [
      'Joining an **organization-wide Airtable Enterprise rollout** that brings CRM, program management and reporting onto one platform for a national research and innovation network.',
      'Will map, clean and validate data from Excel, SharePoint, Microsoft Forms and stakeholder databases for **migration into a connected data model**.',
      'Will turn staff needs into **technical requirements** for external developers, test interfaces, automations and workflows before launch, and build interim dashboards.',
    ],
    short: [
      'Joining an **organization-wide Airtable Enterprise rollout** for a national research and innovation network.',
      'Will map and validate data for **migration into a connected data model**, write **technical requirements** for external developers, and test automations and workflows before launch.',
    ],
  },
  {
    title: 'Software Developer & Store Associate',
    org: 'The UPS Store',
    location: 'Surrey, BC',
    period: 'Sept 2026 – Present',
    points: [
      'Built **BoxDesk**, the store’s live mailbox rental app, **by myself from start to finish** with JavaScript, Supabase and Cloudflare Pages. It covers rentals, renewals, cancellations, holder records, receipts and reports.',
      'Enforced **owner, manager and associate permissions** in PostgreSQL, saved each rental and its payment record in one transaction, and added an audit log with undo.',
      'Imported holder records from the store’s older system, and built a check that **compares the two**.',
      'Deployed and configured the store’s **new workstations**, including hardware and software setup and **data migration** from the old PCs.',
      'Provide **on-site technical support** for workstations, printers and software, and help design and produce print materials such as business cards.',
      'Now building **more software for the store**.',
    ],
    short: [
      'Built **BoxDesk**, the store’s live mailbox rental app, **by myself from start to finish** with JavaScript, Supabase and Cloudflare Pages. It covers rentals, renewals, cancellations, holder records, receipts and reports.',
      'Enforced **owner, manager and associate permissions** in PostgreSQL, with an audit log and undo.',
      'Deployed **new workstations** with **data migration** from the old PCs, and provide printer and software support.',
    ],
  },
  {
    title: 'Software Developer (Co-op)',
    org: 'Skytec Supply Inc.',
    location: 'Surrey, BC',
    period: 'May 2026 – Aug 2026',
    points: [
      'Co-built and shipped **Skytec Stockroom**, a live rental and dispatch app on **iOS, Android and web** from one React Native and TypeScript codebase, and handled its App Store release.',
      'Built the **two-way QuickBooks inventory sync end to end**: OAuth 2.0, HMAC-verified webhooks, retries with exponential backoff and a read-back after every write.',
      'Traced updates that said “success” but changed nothing to a **US-only API**, then shipped and verified a fix.',
      'Designed most of the **Supabase PostgreSQL** database (32+ migrations), with row-level security separating admins, yard staff and clients.',
      'Ended duplicate order numbers with **one locked database function** and a double-tap guard, and showed staff the exact error for any item that failed to sync.',
      'Set up **GitHub Actions** to run Jest unit tests on core logic, such as stock calculations, on every push.',
    ],
    short: [
      'Co-built and shipped **Skytec Stockroom**, a live rental and dispatch app on **iOS, Android and web** from one React Native and TypeScript codebase, and handled its App Store release.',
      'Built the **two-way QuickBooks inventory sync end to end**: OAuth 2.0, HMAC-verified webhooks, retries with exponential backoff and a read-back after every write.',
      'Traced updates that said “success” but changed nothing to a **US-only API**, then shipped and verified a fix.',
      'Designed most of the **PostgreSQL** database (32+ migrations), with row-level security for each user role.',
      'Set up **GitHub Actions** to run Jest unit tests on core logic, such as stock calculations, on every push.',
    ],
  },
  {
    title: 'Technology Specialist (Contract)',
    org: 'Fraser International College',
    location: 'Burnaby, BC',
    period: 'May 2024 – Dec 2024',
    points: [
      'Supported 30+ staff, instructors and students, and **traced recurring classroom network failures to an inactive wall port** by finding the pattern across tickets.',
      'Standardized **Excel reports** with pivot tables and charts for ticket volume, resolution time and repeat issues.',
      'Used **Bash and PowerShell** scripts to inventory lab computers and roll out software and settings.',
    ],
    short: [
      'Supported 30+ users, and **traced repeat classroom network failures** to an inactive wall port.',
      'Standardized **Excel reports** with pivot tables and charts for ticket volume, resolution time and repeat issues.',
    ],
  },
]

export const resumeProjects: ResumeEntry[] = [
  {
    title: 'HyperSpace | StormHacks 2026 Winner',
    link: { label: 'hyperspacemap.tech', href: 'https://hyperspacemap.tech' },
    org: 'Next.js, React, TypeScript, HTML5 Canvas, TiDB Cloud, Google Gemini API',
    period: 'Oct 2026',
    points: [
      'Built the **interactive map** of 5,635 AI topics and the API routes behind it, on a team of three.',
      'Combined **vector search with BM25 keyword ranking** in TiDB, and wrote automated tests for the ranking.',
      'Built **cited Q&A (RAG)** that answers only from the map’s own data, and a model fallback chain that kept AI features working when a model was retired mid-event.',
      'Added Gemini features that **grow new branches** on the map and explain how any two topics connect.',
    ],
    short: [
      'Built the **interactive map** of 5,635 AI topics and the API routes behind it, on a team of three.',
      'Combined **vector and keyword search** in TiDB, and built **Q&A with cited sources (RAG)**.',
    ],
  },
  {
    title: 'Ironlog | Workout Tracker',
    link: { label: 'ironlog-tracker.expo.app', href: 'https://ironlog-tracker.expo.app' },
    org: 'React Native (Expo), Supabase, Google Gemini API',
    period: 'Nov 2026 – Present',
    points: [
      'Built a live workout tracker that uses the **Gemini API** to turn a plain description into a full workout, with a built-in builder that works without AI.',
      'Suggests the next weight and reps from past sessions, and reports **personal records, weekly volume and muscles trained**.',
      'Syncs workouts through **Supabase**, and lets people follow other athletes and compare lifts.',
    ],
    short: [
      'Built a live workout tracker that uses the **Gemini API** to turn a plain description into a full workout.',
    ],
  },
  {
    title: 'Portfolio Website',
    link: { label: 'nav175.github.io', href: 'https://nav175.github.io' },
    org: 'React, TypeScript, Vite, Tailwind CSS, GitHub Pages',
    period: 'Feb 2025, rebuilt Nov 2026',
    points: [
      'Designed and built a responsive, accessible site with a working **terminal**, a **project map** and live demos.',
    ],
  },
  {
    title: 'FluxChat | Networking',
    org: 'Python, TCP sockets, threads, Flask',
    period: 'Apr 2026',
    points: [
      'Built a **multi-client TCP chat** on a team of three, with private messages, a live roster and a browser interface.',
    ],
  },
  {
    title: 'Sensor Automation | Embedded Systems',
    org: 'C, Python (asyncio), Arduino, multimeter, oscilloscope',
    period: 'Jan 2026',
    points: [
      'Wrote **C firmware** that reads sensors and switches a relay at set thresholds, with a Python service collecting readings continuously.',
      'Debugged the circuit and the board-to-computer link with a **multimeter and oscilloscope**.',
    ],
  },
  {
    title: 'Home Lab | Networking',
    org: 'Tailscale, Docker, Linux',
    period: 'Jan 2026',
    points: [
      'Set up a **Tailscale VPN** across Linux, macOS and iOS devices, and hosted development services in Docker.',
    ],
  },
  {
    title: 'StudyPal | Study Assistant Prototype',
    org: 'Python, JavaScript, HTML/CSS',
    period: 'Nov 2025 – Jan 2026',
    points: [
      'Started a web tool for working with course materials, with a Python back end and a responsive front end.',
    ],
  },
  {
    title: 'Workout Tracker | Native iOS App',
    org: 'Swift, SwiftUI, Core Data, MVVM',
    period: 'Nov 2025 – Dec 2025',
    points: [
      'Built an **offline-first iOS app** to log sets, reps and weights, create exercise lists and chart progress over time.',
      'Stored everything on the device with **Core Data**, and kept logic separate from the interface with MVVM.',
    ],
  },
  {
    title: 'Multithreaded MapReduce Engine | Systems Programming',
    org: 'C, POSIX threads, Linux, CMake',
    period: 'Oct 2025 – Nov 2025',
    points: [
      'Wrote a **C library** that maps, sorts, groups and reduces by key in parallel, with a mutex protecting shared results.',
      'Passed **all 25 course tests**, including data-race and memory-leak checks.',
    ],
  },
  {
    title: 'DermaScan AI | Image Classifier',
    org: 'Python, PyTorch, Flask, React, Docker, AWS S3',
    period: 'Mar 2025 – Apr 2025',
    points: [
      'Fine-tuned a **PyTorch** skin-lesion classifier on 7,500 images, expanded to 30,000, over 35 epochs on AWS, and served it through a **Flask REST API**.',
      'Set timeouts from measured run times so overnight training never hung, and packaged the pipeline in **Docker**.',
    ],
    short: [
      'Fine-tuned a **PyTorch** skin-lesion classifier on 7,500 images, expanded to 30,000, and served it with **Flask**.',
    ],
  },
  {
    title: 'SkyFare | Flight Price Dashboard',
    org: 'JavaScript, HTML/CSS, Figma, Amadeus API, Gemini API',
    period: 'Jan 2025 – Apr 2025',
    points: [
      'Prototyped the screens in **Figma**, then built a dashboard that compares **real-time flight prices** from the Amadeus API.',
      'Added a Gemini travel chatbot, working on a four-person Agile team with GitHub Projects and GitFlow.',
    ],
  },
  {
    title: 'SYNC Social Platform and iOS Weather & Transit Apps',
    org: 'Node.js, Express, PostgreSQL, Angular, WebSockets, Swift, MapKit',
    period: 'Jan 2024 – Sept 2024',
    points: [
      'Built a privacy-focused social platform with **real-time messaging** on a team of five, and wrote its Jest tests.',
      'Built two **Swift** apps for weather and transit using Core Location, MapKit and live API data.',
    ],
  },
]
