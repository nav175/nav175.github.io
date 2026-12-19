import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Network, Terminal as TerminalIcon } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { ExpandableWindow } from '../../ui/ExpandableWindow'
import { ProfileMap } from './ProfileMap'
import { completeCommand, INTRO_COMMANDS, runCommand, SUGGESTED_COMMANDS } from './commands'

interface Entry {
  id: number
  command: string
  output: ReactNode
}

type Frame = 'open' | 'min' | 'closed' | 'zoom'

function Prompt() {
  return (
    <span aria-hidden="true" className="mr-[1ch] shrink-0 select-none">
      <span className="text-fog">~</span> <span className="text-smoke">$</span>
    </span>
  )
}

/** macOS traffic-light glyphs: ×, −, expand (out), restore (in). */
function WindowGlyph({ kind }: { kind: 'close' | 'minimize' | 'expand' | 'restore' }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="size-3"
    >
      {kind === 'close' && <path d="M3.5 3.5l5 5m0-5-5 5" fill="none" stroke="#4c0000" strokeWidth="1.3" strokeLinecap="round" />}
      {kind === 'minimize' && <path d="M2.65 6h6.7" stroke="#995700" strokeWidth="1.45" />}
      {kind === 'expand' && <path d="M3 3h5.1L3 8.1ZM9 9H3.9L9 3.9Z" fill="#006500" />}
      {kind === 'restore' && <path d="M7 5V1.4l3.6 3.6ZM5 7v3.6L1.4 7Z" fill="#006500" />}
    </svg>
  )
}

function initialEntries(): Entry[] {
  return INTRO_COMMANDS.map((command, id) => ({ id, command, output: runCommand(command).output }))
}

export function Terminal() {
  const [entries, setEntries] = useState(initialEntries)
  const [frame, setFrame] = useState<Frame>('open')
  // Mount the personal graph on first use, then keep it alive while returning to the shell.
  const [view, setView] = useState<'shell' | 'map' | 'hidden-map'>('shell')
  const showMap = view === 'map'
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const minimizeButton = useRef<HTMLButtonElement>(null)
  const nextId = useRef(INTRO_COMMANDS.length)
  const zoomed = frame === 'zoom'
  const minimized = frame === 'min' || frame === 'closed'
  const toggleZoom = () => setFrame(zoomed ? 'open' : 'zoom')

  useLayoutEffect(() => {
    if (body.current) {
      const initial = (entries.at(-1)?.id ?? -1) < INTRO_COMMANDS.length
      body.current.scrollTop = initial ? 0 : body.current.scrollHeight
    }
  }, [entries])

  useLayoutEffect(() => {
    if (minimized) opener.current?.focus({ preventScroll: true })
  }, [minimized])

  function reopen() {
    // Leave the old contents in place while the window folds shut.
    if (frame === 'closed') {
      setEntries(initialEntries())
      setHistory([])
      setHistoryIndex(-1)
      setView('shell')
      setValue('')
      nextId.current = INTRO_COMMANDS.length
    }
    setFrame('open')
    requestAnimationFrame(() => minimizeButton.current?.focus({ preventScroll: true }))
  }

  function submit(raw: string) {
    const command = raw.trim()
    setValue('')
    setHistoryIndex(-1)
    if (!command) return
    setHistory(previous => [...previous, command])
    const result = runCommand(command)
    if (result.map) {
      setView('map')
      return
    }
    if (result.projectId) {
      if (zoomed) setFrame('open')
      location.hash = 'project-' + result.projectId
      return
    }
    const id = nextId.current++
    setEntries(previous => result.clear ? [] : [...previous, { id, command, output: result.output }])
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit(value)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (history.length === 0) return
      event.preventDefault()
      const index =
        event.key === 'ArrowUp'
          ? historyIndex === -1
            ? history.length - 1
            : Math.max(0, historyIndex - 1)
          : historyIndex === -1 || historyIndex >= history.length - 1
            ? -1
            : historyIndex + 1
      setHistoryIndex(index)
      setValue(index === -1 ? '' : history[index])
    } else if (event.key === 'Tab' && !event.shiftKey) {
      // Only claim Tab when there is something to complete, so keyboard users can still tab past.
      const completion = completeCommand(value)
      if (completion && completion !== value) {
        event.preventDefault()
        setValue(completion)
      }
    } else if (event.key === 'Escape') {
      input.current?.blur()
    }
  }

  return (
    <ExpandableWindow className="terminal-modal" label="Portfolio terminal" expanded={zoomed} onRestore={() => setFrame('open')}>
      <div className="terminal glass rounded-2xl" tabIndex={-1} data-frame={frame}
        onPointerDown={event => {
          if (!(event.target as Element).closest('button, a, input')) event.currentTarget.focus({ preventScroll: true })
        }}>
        <div className="terminal-bar" onDoubleClick={event => {
          if (!minimized && !(event.target as Element).closest('button')) toggleZoom()
        }}>
          <div className="terminal-title" inert={minimized}>
            <div className="window-controls flex">
              {([
                ['close', 'Close terminal', '#ff5f57'],
                ['minimize', 'Minimize terminal', '#febc2e'],
                [zoomed ? 'restore' : 'expand', zoomed ? 'Restore terminal size' : 'Maximize terminal', '#28c840'],
              ] as const).map(([action, label, color]) => (
                <button key={color} ref={action === 'minimize' ? minimizeButton : undefined}
                  data-window-toggle={action === 'restore' ? '' : undefined} type="button" aria-label={label} title={label}
                  className="grid h-7 w-5 place-items-center rounded-full"
                  onClick={() => {
                    if (action === 'expand' || action === 'restore') toggleZoom()
                    else setFrame(action === 'close' ? 'closed' : 'min')
                  }}>
                  <span className="window-light" style={{ color }}><WindowGlyph kind={action}/></span>
                </button>
              ))}
            </div>
            <span className="truncate font-mono text-xs text-smoke">{showMap ? 'navjot.map' : 'navjot@portfolio: ~'}</span>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-fog hover:bg-overlay/5 hover:text-mist"
              onClick={() => setView(showMap ? 'hidden-map' : 'map')} title={showMap ? 'Return to terminal' : 'Explore my interactive portfolio map'}>
              {showMap ? <><TerminalIcon size={14}/> Shell</> : <><Network size={14}/> Map</>}
            </button>
          </div>
          <button ref={opener} type="button" className="terminal-reopen" inert={!minimized} onClick={reopen}>
            {showMap && frame === 'min' ? <Network size={15} /> : <TerminalIcon size={15} />}
            {frame === 'closed' ? 'Open terminal' : 'Restore ' + (showMap ? 'map' : 'terminal')}
          </button>
        </div>
        <div className="terminal-fold" inert={minimized}>
          <div className="min-h-0 overflow-hidden">
            <div hidden={!showMap}>
              {view !== 'shell' && <ProfileMap expanded={zoomed} toggle={toggleZoom} />}
            </div>
            <div hidden={showMap}>
              <div ref={body} className="terminal-body scrollbar-none" onClick={event => {
                if (!(event.target as HTMLElement).closest('a,button') && !window.getSelection()?.toString()) {
                  input.current?.focus({ preventScroll: true })
                }
              }}>
                <div role="log" aria-label="Terminal output" className="space-y-4">
                  {entries.map(entry => (
                    <div key={entry.id}>
                      <p className="flex"><Prompt/><span className="break-all text-mist">{entry.command}</span></p>
                      <div className="mt-1">{entry.output}</div>
                    </div>
                  ))}
                </div>
                <label className={cn('flex items-center', entries.length > 0 && 'mt-4')}>
                  <Prompt/>
                  <span className="sr-only">Terminal command</span>
                  <input ref={input} value={value} onChange={event => setValue(event.target.value)} onKeyDown={onKeyDown}
                    placeholder="type help" spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off"
                    enterKeyHint="go" className="min-w-0 grow bg-transparent text-mist caret-signal outline-none placeholder:text-smoke" />
                </label>
              </div>
              <div className="terminal-suggestions">
                <span className="px-1 text-smoke">try</span>
                {SUGGESTED_COMMANDS.map(command => (
                  <button key={command} onClick={() => submit(command)}>{command}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ExpandableWindow>
  )
}
