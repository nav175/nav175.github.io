import { useState } from 'react'
import { useHydrated } from '../../../hooks/useHydrated'
import { ExpandableWindow } from '../../ui/ExpandableWindow'
import { HyperbolicMap } from '../../maps/HyperbolicMap'

export function HyperbolicPreview() {
  const [expanded, setExpanded] = useState(false)
  if (!useHydrated()) return <div className="topic-map" aria-hidden="true"><div className="map-stage" /><div className="h-[155px]" /></div>
  return (
    <ExpandableWindow className="map-modal" label="HyperSpace playground" expanded={expanded} onRestore={() => setExpanded(false)}>
      <HyperbolicMap expanded={expanded} toggle={() => setExpanded(!expanded)} />
    </ExpandableWindow>
  )
}
