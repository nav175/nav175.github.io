import { useState } from 'react'
import { ChartColumn, Lock, Mailbox, Plus, RotateCcw, Undo2, X } from 'lucide-react'
import './mailbox.css'

type Holder = { name: string, expires: string, due?: boolean }
type Holders = Partial<Record<number, Holder>>

const roles = ['Owner', 'Manager', 'Associate'] as const
const boxes = Array.from({ length: 12 }, (_, i) => 101 + i)
const initial: Holders = {
  101: { name: 'Fern & Fable Books', expires: 'Jun 2027' },
  102: { name: 'M. Okafor', expires: 'Jan 2027', due: true },
  104: { name: 'Harbour Candle Co.', expires: 'Sept 2027' },
  105: { name: 'J. Tremblay', expires: 'Mar 2027' },
  106: { name: 'Northline Design', expires: 'Jan 2027', due: true },
  109: { name: 'Maple Street Bikes', expires: 'Nov 2027' },
  110: { name: 'A. Moreau', expires: 'May 2027' },
}
const newcomers: Holder[] = [
  { name: 'Tidewater Tea', expires: 'Dec 2027' },
  { name: 'S. Lindqvist', expires: 'Dec 2027' },
  { name: 'Copper Kettle Catering', expires: 'Dec 2027' },
]

/** A small, made-up version of BoxDesk: owners do everything, managers rent, associates only look. */
export function MailboxPreview() {
  const [holders, setHolders] = useState(initial)
  const [undo, setUndo] = useState<{ holders: Holders, box: number } | null>(null)
  const [role, setRole] = useState<typeof roles[number]>('Owner')
  const [box, setBox] = useState(104)
  const [report, setReport] = useState(false)
  const [added, setAdded] = useState(0)
  const holder = holders[box]
  const rented = Object.values(holders)
  const allowed = role === 'Owner' || (role === 'Manager' && !holder)

  function choose(next: number) {
    setBox(next)
    setReport(false)
  }

  function save(next: Holder | undefined) {
    setUndo({ holders, box })
    setHolders({ ...holders, [box]: next })
  }

  function reset() {
    setHolders(initial)
    setUndo(null)
    setRole('Owner')
    setAdded(0)
    choose(104)
  }

  return (
    <figure className="mailbox-demo">
      <figcaption>
        <Mailbox size={17} aria-hidden/>
        BoxDesk
        <span>Sample data</span>
        <button type="button" className="mailbox-icon" aria-label="Reset demo" title="Reset demo" onClick={reset}><RotateCcw size={14}/></button>
      </figcaption>
      <div className="mailbox-tools">
        <div role="group" aria-label="Signed in as">
          {roles.map(name => (
            <button key={name} type="button" aria-pressed={role === name} onClick={() => setRole(name)}>{name}</button>
          ))}
        </div>
        <button type="button" className="mailbox-report" aria-label="Report" title="Report" aria-pressed={report} onClick={() => setReport(!report)}>
          <ChartColumn size={14} aria-hidden/> <span>Report</span>
        </button>
      </div>
      <ul className="mailbox-wall" aria-label="Mailboxes">
        {boxes.map(number => (
          <li key={number}>
            <button type="button" data-rented={Boolean(holders[number])} aria-pressed={!report && number === box} onClick={() => choose(number)}
              aria-label={'Box ' + number + ', ' + (holders[number]?.name ?? 'vacant')}>
              <span>{number}</span><i aria-hidden/>
            </button>
          </li>
        ))}
      </ul>
      <div className="mailbox-detail">
        {report ? (
          <dl role="status">
            <div><dt>Rented</dt><dd>{rented.filter(Boolean).length}<small> of {boxes.length}</small></dd></div>
            <div><dt>Vacant</dt><dd>{boxes.length - rented.filter(Boolean).length}</dd></div>
            <div><dt>Due in Jan</dt><dd>{rented.filter(item => item?.due).length}</dd></div>
          </dl>
        ) : (
          <>
            <p role="status"><strong>{holder?.name ?? 'Vacant'}</strong>Box {box}{holder && ' · until ' + holder.expires}</p>
            <div>
              {undo && role === 'Owner' && (
                <button type="button" className="mailbox-undo" aria-label="Undo last change" title="Undo last change"
                  onClick={() => { setHolders(undo.holders); setBox(undo.box); setUndo(null) }}><Undo2 size={15} aria-hidden/></button>
              )}
              <button type="button" disabled={!allowed} onClick={() => {
                if (holder) return save(undefined)
                save(newcomers[added % newcomers.length])
                setAdded(added + 1)
              }}>
                {!allowed ? <><Lock size={13} aria-hidden/> {role === 'Manager' ? 'Owner only' : 'View only'}</>
                  : holder ? <><X size={14} aria-hidden/> <span>Cancel<span> rental</span></span></>
                    : <><Plus size={14} aria-hidden/> Rent box</>}
              </button>
            </div>
          </>
        )}
      </div>
    </figure>
  )
}
