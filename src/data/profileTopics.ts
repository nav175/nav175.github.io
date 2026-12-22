import type { TopicNode } from '../lib/hyperbolic'
import { featuredProjects, type Project } from './projects'
import { decisions, reflections } from './notes'
import { timeline } from './experience'
import { profile } from './profile'
import { skillGroups } from './skills'

const tools: Record<string, [string, string][]> = {
  hyperspace: [
    ['Gemini', 'I grounded answers in the topics retrieved from the map and attached links to the supporting nodes.'],
    ['TiDB', 'I combined vector similarity and full-text scores in the same database.'],
    ['Ranking tests', 'I tested conversational queries against expected topics, including “robots that look like people.”'],
  ],
  'skytec-stockroom': [
    ['QuickBooks', 'I built two-way inventory sync and checked each saved stock count.'],
    ['Webhooks', 'I verified incoming notifications with HMAC signatures before processing inventory changes.'],
    ['GitHub Actions', 'I ran tests for stock calculations on every push.'],
    ['Expo EAS', 'I prepared mobile builds and handled the App Store release.'],
  ],
  boxdesk: [
    ['Staff access', 'The database decides what owners, managers and associates can see and change.'],
    ['Rentals', 'A rental and its payment record save together, so a box is never half rented.'],
    ['Undo', 'Changes are logged, and owners can undo a recent one.'],
    ['Old system check', 'It compares BoxDesk with files from the store’s older system and lists the differences.'],
  ],
  mapreduce: [
    ['CMake', 'I used CMake to build the library in the course environment.'],
    ['Docker', 'The Linux container kept the build and test environment consistent.'],
    ['Test suite', 'All 25 course tests passed, including data-race and memory-leak checks.'],
  ],
  dermascan: [
    ['S3', 'I stored the dataset and model in S3 for training runs on AWS.'],
    ['Docker', 'I packaged the pipeline for local and cloud runs.'],
    ['Run logs', 'I parsed training logs in Python to identify slow inputs.'],
  ],
  'iot-embedded': [
    ['Oscilloscope', 'I checked signal timing while debugging communication between the board and computer.'],
    ['Multimeter', 'I verified circuit voltages before tracing issues in firmware.'],
    ['asyncio', 'A Python service collected readings continuously while running tests.'],
  ],
}

const uses: Record<string, string> = {
  React: 'The interface around the map.',
  Canvas: 'Drawing the map and moving through it smoothly.',
  Flask: 'A REST API that returns predictions to the web page.',
  JavaScript: 'The app staff use in the browser.',
  'Cloudflare Pages': 'Hosting for the live app.',
  'Next.js': 'The web app and its search and question-answering routes.',
  TypeScript: 'Shared types for data passing between the interface and backend.',
  TiDB: 'Full-text and vector search across Wikipedia topics.',
  'Gemini API': 'Answers based on the retrieved topics and suggestions for new branches.',
  BM25: 'Text ranking that rewards matches on distinctive terms.',
  'React Native': 'A shared interface for the yard and office on mobile and web.',
  Expo: 'Mobile builds and notifications for the inventory app.',
  Supabase: 'Sign-in, data and server-side features.',
  PostgreSQL: 'Access rules, and changes that either save fully or not at all.',
  C: 'Low-level control over shared memory, worker threads or device inputs.',
  'POSIX threads': 'Parallel workers with a mutex protecting shared results.',
  Linux: 'The operating environment for running and testing the library.',
  CMake: 'The build configuration for the C library.',
  Python: 'Data collection, validation and automation.',
  PyTorch: 'Fine-tuning a pretrained image classifier.',
  AWS: 'Cloud infrastructure for 35 training epochs.',
  Docker: 'A reproducible runtime on a laptop and in the cloud.',
  Arduino: 'The microcontroller that sampled sensor inputs and switched the relay.',
  'Hardware Testing': 'Voltage and timing checks with a multimeter and oscilloscope.',
}

function projectBranch(project: Project): TopicNode {
  const { id, name, stack } = project
  const href = '#project-' + id
  const decision = decisions.find(item => item.project === id)
  const rationale = id === 'boxdesk'
    ? 'I put the permission rules in the database, so they hold no matter what the screen shows.'
    : id === 'mapreduce'
    ? 'I joined worker threads between stages and used a single mutex to protect the shared result list.'
    : 'I kept threshold handling on the microcontroller so the relay could respond locally while Python logged readings.'
  return {
    label: name, detail: overview[id], href,
    children: [
      { label: 'Stack', detail: stack.join(' · '), href, children: stack.map(label => ({
        label, detail: uses[label], href,
      })) },
      { label: 'Tools', detail: tools[id].map(([label]) => label).join(' · '), href,
        children: tools[id].map(([label, detail]) => ({ label, detail, href })) },
      { label: 'Decision', detail: decision?.short ?? rationale, href: decision ? '#decision-' + id : href },
      { label: 'Result', detail: results[id], href },
    ],
  }
}

const overview: Record<string, string> = {
  hyperspace: 'I built the map display and the backend for search and cited answers.',
  'skytec-stockroom': 'I designed most of the rental database and built two-way QuickBooks sync.',
  boxdesk: 'I built the store’s mailbox app by myself, from start to finish.',
  mapreduce: 'I wrote a C library that splits work across threads and groups the results by key.',
  dermascan: 'I fine-tuned an image classifier and tracked down slow inputs in the training pipeline.',
  'iot-embedded': 'I connected a sensor and relay to an Arduino and logged readings in Python.',
}

const results: Record<string, string> = {
  hyperspace: 'Our three-person team won at StormHacks 2026 with a map of 5,635 Wikipedia topics across 29 domains.',
  'skytec-stockroom': 'We shipped the rental system on iOS, Android and web. Staff could see which items needed attention.',
  boxdesk: 'The store runs its mailbox rentals, records and reports in one live app.',
  mapreduce: 'The library passed all 25 course tests.',
  dermascan: 'I augmented roughly 7,500 images into a training set of 30,000 and ran 35 epochs.',
  'iot-embedded': 'The board switched a relay at a sensor threshold while Python logged the readings.',
}

export const profileTopics: TopicNode = {
  label: profile.name,
  detail: 'Drag to explore, or choose Projects to see the tools and decisions behind each build.',
  children: [
    { label: 'Projects', detail: 'Select a project to see how I built it.', href: '#projects',
      children: featuredProjects.map(projectBranch) },
    { label: 'Experience', detail: 'From campus IT at FIC to building software at Skytec and The UPS Store. Next up is a business analyst co-op at SFU i2I.', href: '#experience',
      children: timeline.filter(entry => entry.kind === 'work').map(entry => ({
        label: { i2i: 'SFU i2I', ups: 'The UPS Store', fic: 'FIC' }[entry.id] ?? 'Skytec',
        detail: entry.title + ' · ' + entry.period + '. ' + entry.org + ', ' + entry.location + '.', href: '#' + entry.id,
      })) },
    { label: 'Skills', detail: 'Choose a skill to see where I put it to work.', href: '#stack',
      children: skillGroups.map(group => ({
        label: group.label, detail: group.skills.map(item => item.name).join(' · '), href: '#stack',
        children: group.skills.map(item => ({ label: item.name, detail: item.usedIn, href: '#stack' })),
      })) },
    { label: 'Education', detail: 'Computing Science at Simon Fraser University, graduating in 2028.', href: '#education',
      children: [
        { label: 'Degree', detail: 'BSc in Computing Science, SFU Co-op. Expected May 2028.', href: '#education' },
        { label: 'Honours', detail: 'Dean’s Honour Roll, Spring 2026. CGPA 3.76 / 4.33.', href: '#education' },
        { label: 'StormHacks', detail: results.hyperspace, href: '#stormhacks' },
      ] },
    { label: 'Decisions', detail: 'Explore three engineering choices and the trade-offs behind them.', href: '#decisions',
      children: decisions.map(item => ({
        label: { hyperspace: 'Search ranking', 'skytec-stockroom': 'Stock verification', dermascan: 'Training limits' }[item.project] ?? item.title,
        detail: item.short, href: '#decision-' + item.project,
      })) },
    { label: 'Lessons', detail: 'Three things I learned from the people using my work.', href: '#reflections',
      children: reflections.map(({title}, i) => ({ label: ['Inventory', 'Search', 'Reporting'][i], detail: title, href: '#reflections' })) },
    { label: 'About me', detail: 'Based in Surrey, BC. I speak English, Punjabi and Hindi.', href: '#contact',
      children: [
        { label: 'Interests', detail: 'I’m interested in accessible interfaces, automation and using machine learning to study energy use.' },
        { label: 'Contact', detail: profile.email, href: '#contact' },
        { label: 'Languages spoken', detail: profile.spokenLanguages.join(' · ') },
      ] },
  ],
}
