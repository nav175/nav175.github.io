import { useState } from 'react'
import { Diagram } from './Diagram'

// Normalized example readings. Both the threshold and the relay use the same scale.
const samples = Array.from({length: 271}, (_,x) =>
  50 + 30 * Math.sin(x/18) + 9 * Math.cos(x/7) + 4 * Math.sin(x/1.5))
const heightFor = (n: number) => 75 - n * .68
const signal = samples.map((v,x) => (x + 15) + ',' + heightFor(v)).join(' ')

export function IotPreview() {
  const [threshold, setThreshold] = useState(50)
  const on = samples.filter(v => v >= threshold).length
  return (
    <Diagram title="Simulated sensor readings and relay state" label="Relay threshold"
      value={threshold} suffix="%" min={10} max={90} step={10} onChange={setThreshold}
      result={'Relay on for ' + Math.round(on / samples.length * 100) + '% of samples'}>
      <path d={`M15 ${heightFor(threshold)}h270`} stroke="var(--fog)" opacity=".65" strokeDasharray="3 4" />
      <polyline points={signal} fill="none" stroke="var(--signal)" strokeWidth="1.6" />
      <polyline points={samples.map((v,x) => (x+15)+','+(v >= threshold ? 80 : 96)).join(' ')}
        fill="none" stroke="var(--fog)" strokeWidth="1.6" />
    </Diagram>
  )
}
