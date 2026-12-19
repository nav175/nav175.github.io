import { useEffect, useState } from 'react'
import { ArrowRight, Check, CircleAlert, Minus, Plus, RefreshCw, RotateCcw, Truck } from 'lucide-react'
import { Scaffold } from './Scaffold'
import './stockroom.css'

const capacity = 24
const slots = Array.from({ length: capacity }, (_, i) => i)
type Stage = 'ready' | 'sending' | 'stale' | 'retrying' | 'verified'

function Balance({ name, count, stale }: { name: string, count: number, stale?: number }) {
  return (
    <div className="stock-balance">
      <span>{name}</span>
      <div className="stock-meter" aria-hidden>
        {slots.map(i => <i key={i} data-filled={i < count} data-stale={stale !== undefined && i >= stale}/>)}
      </div>
      <strong>{count}</strong>
    </div>
  )
}

export function StockroomPreview() {
  const [stage, setStage] = useState<Stage>('ready')
  const [quantity, setQuantity] = useState(6)
  const busy = stage === 'sending' || stage === 'retrying'
  const verified = stage === 'verified'
  const ready = stage === 'ready'
  const local = ready ? capacity : capacity - quantity
  const books = verified ? local : capacity
  const unit = quantity === 1 ? 'set' : 'sets'

  useEffect(() => {
    if (!busy) return
    const timeout = window.setTimeout(() => setStage(stage === 'sending' ? 'stale' : 'verified'), 620)
    return () => clearTimeout(timeout)
  }, [busy, stage])

  const message = {
    ready: 'Both systems show 24 sets in the yard.',
    sending: 'QuickBooks accepted the update. Checking the saved count…',
    stale: 'QuickBooks reported success but still shows 24. Stockroom flagged the difference.',
    retrying: 'Resending the count and checking QuickBooks…',
    verified: 'QuickBooks now confirms ' + local + ' available. Only the count was resent.',
  }[stage]

  return (
    <figure className="sync-demo" data-stage={stage}>
      <figcaption>
        <Truck size={17} />
        Rental dispatch
        <span>Sample data</span>
        <button type="button" aria-label="Reset dispatch" title="Reset dispatch"
          onClick={() => { setStage('ready'); setQuantity(6) }}><RotateCcw size={14}/></button>
      </figcaption>
      <div className="dispatch-item">
        <Scaffold/>
        <div>
          <h4>Scaffold sets</h4>
          <span>{ready ? 'Dispatch quantity' : 'Dispatched'}</span>
          <div className="dispatch-qty">
            <button type="button" aria-label="Decrease quantity" disabled={!ready || quantity === 1}
              onClick={() => setQuantity(quantity-1)}><Minus size={14}/></button>
            <output aria-label="Dispatch quantity">{quantity}</output>
            <button type="button" aria-label="Increase quantity" disabled={!ready || quantity === capacity}
              onClick={() => setQuantity(quantity+1)}><Plus size={14}/></button>
          </div>
        </div>
      </div>
      <div className="stock-ledger" aria-label="Available sets">
        <Balance name="Stockroom" count={local}/>
        <Balance name="QuickBooks" count={books} stale={stage==='stale' || stage==='retrying' ? local : undefined}/>
      </div>
      <div className="dispatch-result" role="status">
        {busy ? <RefreshCw size={15} className="animate-spin"/> : stage==='stale' ? <CircleAlert size={16}/> : <Check size={16}/>}
        <span>{message}</span>
      </div>
      <button type="button" className="dispatch-action" disabled={busy}
        onClick={() => setStage(ready ? 'sending' : verified ? 'ready' : 'retrying')}>
        {ready ? 'Dispatch ' + quantity + ' ' + unit : busy ? 'Checking inventory' : verified ? 'Run again' : 'Retry sync'}
        {verified ? <RotateCcw size={15}/> : stage === 'stale' ? <RefreshCw size={14}/> : <ArrowRight size={16}/>}
      </button>
    </figure>
  )
}
