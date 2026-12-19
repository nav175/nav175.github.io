import { FileText, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { gitHubMark, linkedInMark } from '../../lib/brands'
import { BrandIcon } from '../ui/BrandIcon'
import { ButtonLink } from '../ui/ButtonLink'
import { StatusIndicator } from './StatusIndicator'
import { Orbit } from './Orbit'
import { Terminal } from './terminal/Terminal'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate">
      <Orbit />
      <div className="hero-layout mx-auto grid max-w-6xl items-center px-5 sm:px-8">
        <div className="relative z-10">
          <StatusIndicator />
          <h1 id="hero-title" className="hero-headline mt-6 font-semibold text-mist">
            <span className="sr-only">Navjot Singh. </span>Full-stack software,<br />from schema to screen.
          </h1>
          <p className="mt-5 max-w-[30em] text-[1.0625rem] leading-relaxed text-pretty text-fog sm:text-lg">
            I’m Navjot, a Computing Science student at SFU. I built the QuickBooks integration for <a href="#project-skytec-stockroom">Skytec Stockroom</a> and won StormHacks with <a href="#project-hyperspace">HyperSpace</a>.
          </p>
          <div className="hero-links mt-8 flex flex-wrap items-center gap-2">
            <ButtonLink variant="primary" href={`mailto:${profile.email}`} icon={<Mail className="size-4" aria-hidden="true" />}>
              Email me
            </ButtonLink>
            <ButtonLink href={profile.links.github} external icon={<BrandIcon mark={gitHubMark} className="size-4" />}>
              GitHub
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin} external icon={<BrandIcon mark={linkedInMark} className="size-4" />}>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.links.resume} external icon={<FileText className="size-4" aria-hidden="true" />}>
              Resume
            </ButtonLink>
          </div>
        </div>
        <div className="terminal-space min-w-0">
          <Terminal />
        </div>
      </div>
    </section>
  )
}
