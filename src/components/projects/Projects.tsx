import { dermascan, hyperspace, iot, mapreduce, stockroom } from '../../data/projects'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'
import { DermaScanPreview } from './previews/DermaScanPreview'
import { HyperbolicPreview } from './previews/HyperbolicPreview'
import { IotPreview } from './previews/IotPreview'
import { MapReducePreview } from './previews/MapReducePreview'
import { StockroomPreview } from './previews/StockroomPreview'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-12 lg:pt-16 sm:px-8 lg:pb-16">
        <div className="flex items-center gap-6">
          <SectionHeading id="projects-title" title="Selected work" />
          <div className="h-px grow bg-linear-to-r from-line-strong to-transparent" />
          <a href="https://github.com/nav175" target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-sm text-fog hover:text-signal sm:inline-flex">
            More on GitHub <ArrowUpRight size={16}/>
          </a>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <ProjectCard project={hyperspace} layout="split" className="lg:col-span-3" preview={<HyperbolicPreview />} />
          <ProjectCard project={stockroom} layout="split" className="lg:col-span-3" preview={<StockroomPreview />} />
          <ProjectCard project={mapreduce} preview={<MapReducePreview />} />
          <ProjectCard project={dermascan} preview={<DermaScanPreview />} />
          <ProjectCard project={iot} preview={<IotPreview />} />
        </div>
      </div>
    </section>
  )
}
