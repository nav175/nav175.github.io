import { useState } from 'react'
import { Diagram } from './Diagram'

export function DermaScanPreview() {
  const [factor, setFactor] = useState(4)
  return (
    <Diagram title="Image augmentation, starting from about 7,500 images" label="Dataset size"
      value={factor} suffix="×" min={1} max={4} onChange={setFactor}
      result={'~7,500 → ' + (7500 * factor).toLocaleString('en-US') + ' images'}>
      {Array.from({length: 5}, (_,i) => (
        <g key={i} transform={`translate(${i===0 ? 20 : 38 + i*51},23)`}>
          {Array.from({length: 24},(_,j) => (
            <rect key={j} x={j%4*11} y={Math.floor(j/4)*11} width="8" height="8" rx="1.6"
              fill={i < 2 ? 'var(--signal)' : 'var(--fog)'} opacity={i > factor ? .08 : i < 2 ? 1 : .85}/>
          ))}
        </g>
      ))}
      <path stroke="var(--mist)" fill="none" d="M67 54h15m-5-5 5 5-5 5" />
    </Diagram>
  )
}
