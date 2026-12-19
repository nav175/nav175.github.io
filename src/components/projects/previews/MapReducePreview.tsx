import { useState } from 'react'
import { Diagram } from './Diagram'

const keys = ['var(--signal)', 'var(--fog)', 'var(--smoke)']

export function MapReducePreview() {
  const [workers, setWorkers] = useState(3)
  const perWorker = 12 / workers
  return (
    <Diagram title="Map workers split 12 records, then group them by key" label="Map workers"
      value={workers} min={1} max={4} onChange={setWorkers}
      result={workers + (workers === 1 ? ' worker' : ' workers') + ' × ' + perWorker + ' records'}>
      {Array.from({length: workers}, (_,i) => {
        const row = 54 + (i - (workers - 1) / 2) * 23
        return (
          <g key={i}>
            {Array.from({length: perWorker}, (_,j) => (
              <rect key={j} x={113 - (perWorker-j)*8} y={row-5} width="5" height="10" rx="1"
                fill={keys[(i * perWorker + j) % 3]} />
            ))}
            {keys.map((color, k) => (
              <path key={color} d={`M113 ${row} C150 ${row} 157 ${21+k*33} 206 ${21+k*33}`}
                fill="none" stroke={color} opacity=".65"/>
            ))}
          </g>
        )
      })}
      {keys.map((color,i) => (
        <g key={color} stroke={color}>
          <path d={`M206 ${21+i*33}h58`}/>
          <circle cx="206" cy={21+i*33} r="6" fill="var(--graphite)"/>
          <circle cx="264" cy={21+i*33} r="5" fill={color}/>
        </g>
      ))}
    </Diagram>
  )
}
