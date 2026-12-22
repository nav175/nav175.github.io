import type { LucideIcon } from 'lucide-react'
import { Cable, CircuitBoard, Database, FileSpreadsheet } from 'lucide-react'
import {
  siC,
  siCplusplus,
  siDocker,
  siExpo,
  siFigma,
  siFlask,
  siGit,
  siGithubactions,
  siGooglegemini,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siPytorch,
  siQuickbooks,
  siReact,
  siSupabase,
  siSwift,
  siTypescript,
  siVercel,
} from 'simple-icons'
import type { BrandMark } from '../lib/brands'

export type SkillIcon = { kind: 'brand'; mark: BrandMark } | { kind: 'glyph'; Icon: LucideIcon }

export interface Skill {
  name: string
  icon: SkillIcon
  /** Where it was used, shown in the readout on hover or focus. */
  usedIn: string
}

export interface SkillGroup {
  id: string
  label: string
  skills: Skill[]
}

const brand = (mark: BrandMark): SkillIcon => ({ kind: 'brand', mark })
const glyph = (Icon: LucideIcon): SkillIcon => ({ kind: 'glyph', Icon })

export const skillGroups: SkillGroup[] = [
  {
    id: 'data',
    label: 'Data & reporting',
    skills: [
      { name: 'SQL', icon: glyph(Database), usedIn: 'Most of Skytec’s database design, BoxDesk’s rental rules, and HyperSpace’s search.' },
      { name: 'Excel', icon: glyph(FileSpreadsheet), usedIn: 'Pivot tables and charts to identify recurring classroom IT issues.' },
      { name: 'PostgreSQL', icon: brand(siPostgresql), usedIn: 'Access rules and safe transactions in Skytec Stockroom and BoxDesk.' },
      { name: 'PyTorch', icon: brand(siPytorch), usedIn: 'Fine-tuned a pretrained image classifier for DermaScan AI.' },
      { name: 'TiDB', icon: glyph(Database), usedIn: 'Vector and full-text search across 5,635 Wikipedia topics in HyperSpace.' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'TypeScript', icon: brand(siTypescript), usedIn: 'Skytec Stockroom and HyperSpace, end to end.' },
      { name: 'JavaScript', icon: brand(siJavascript), usedIn: 'BoxDesk for The UPS Store, and the SkyFare dashboard.' },
      { name: 'Python', icon: brand(siPython), usedIn: 'DermaScan AI, IoT telemetry scripts, and systems tooling.' },
      { name: 'Swift', icon: brand(siSwift), usedIn: 'An offline workout tracker, and weather and transit apps for iPhone.' },
      { name: 'C++', icon: brand(siCplusplus), usedIn: 'Computing Science coursework.' },
      { name: 'C', icon: brand(siC), usedIn: 'MapReduce workers and Arduino firmware for the IoT project.' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Web & mobile',
    skills: [
      { name: 'React', icon: brand(siReact), usedIn: 'HyperSpace’s map and interface, and this site.' },
      { name: 'React Native', icon: brand(siReact), usedIn: 'Skytec Stockroom on iOS, Android, and the web from one codebase, and Ironlog, my workout tracker.' },
      { name: 'Expo', icon: brand(siExpo), usedIn: 'Builds and push notifications for Skytec Stockroom.' },
      { name: 'Next.js', icon: brand(siNextdotjs), usedIn: 'HyperSpace’s app and its search, ask, and grow API routes.' },
      { name: 'Node.js', icon: brand(siNodedotjs), usedIn: 'HyperSpace’s API routes, and the server behind the SYNC social platform.' },
    ],
  },
  {
    id: 'cloud',
    label: 'Tools & integrations',
    skills: [
      { name: 'Supabase', icon: brand(siSupabase), usedIn: 'Sign-in, live updates and server functions in Skytec Stockroom, and sign-in and data for BoxDesk and Ironlog.' },
      { name: 'Gemini API', icon: brand(siGooglegemini), usedIn: 'Grows branches and answers questions in HyperSpace, and builds workouts from a plain description in Ironlog.' },
      { name: 'Vercel', icon: brand(siVercel), usedIn: 'Hosting HyperSpace’s live demo.' },
      { name: 'QuickBooks API', icon: brand(siQuickbooks), usedIn: 'Two-way inventory sync over OAuth 2.0 with HMAC-verified webhooks.' },
      { name: 'Flask', icon: brand(siFlask), usedIn: 'Serving DermaScan AI predictions, and FluxChat’s browser interface.' },
      { name: 'Figma', icon: brand(siFigma), usedIn: 'Prototyping SkyFare’s screens before building them.' },
      { name: 'Arduino', icon: glyph(CircuitBoard), usedIn: 'Sensor acquisition and actuator control in the IoT project.' },
      { name: 'Sockets', icon: glyph(Cable), usedIn: 'Group chat in FluxChat, and real-time messaging in SYNC.' },
      { name: 'Docker', icon: brand(siDocker), usedIn: 'Containerized DermaScan AI runs.' },
      { name: 'Git', icon: brand(siGit), usedIn: 'Branches and pull requests on every project here.' },
      { name: 'GitHub Actions', icon: brand(siGithubactions), usedIn: 'Running Skytec’s unit tests on every push, and deploying this site.' },
    ],
  },
]
