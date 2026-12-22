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
            <span className="sr-only">Navjot Singh. </span>Software and data,<br />from schema to screen.
          </h1>
          <p className="mt-5 max-w-[30em] text-[1.0625rem] leading-relaxed text-pretty text-fog sm:text-lg">
            I’m <strong className="font-medium text-mist">Navjot Singh</strong>, a Computing Science student at SFU. I co-built <a href="#project-skytec-stockroom">Skytec Stockroom</a>, won StormHacks with <a href="#project-hyperspace">HyperSpace</a>, and built <a href="#project-boxdesk">BoxDesk</a> for The UPS Store. <span className="text-mist">I’m open to {profile.openTo}.</span>
          </p>
          <div className="hero-links mt-8 flex flex-wrap items-center gap-2">
            <ButtonLink variant="primary" href={`mailto:${profile.email}`} icon={<Mail className="size-4" aria-hidden="true" />}>
              Email me
            </ButtonLink>
            <ButtonLink href={profile.links.resume} external icon={<FileText className="size-4" aria-hidden="true" />}>
              Resume
            </ButtonLink>
            <ButtonLink href={profile.links.github} external icon={<BrandIcon mark={gitHubMark} className="size-4" />}>
              GitHub
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin} external icon={<BrandIcon mark={linkedInMark} className="size-4" />}>
              LinkedIn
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
