import { HyperbolicMap } from '../../maps/HyperbolicMap'

export function ProfileMap({ expanded, toggle }: { expanded: boolean, toggle: () => void }) {
  return <HyperbolicMap personal expanded={expanded} toggle={toggle} />
}
