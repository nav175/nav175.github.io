import { useId } from 'react'

/** A small axonometric drawing of a rental set. Parts are layered in assembly order. */
export function Scaffold() {
  const prefix = useId()
  const id = (name: string) => prefix + name
  const paint = (name: string) => 'url(#' + id(name) + ')'
  const legs = [[24, 140], [86, 110], [128, 186], [190, 156]]
  const post = (x: number, y: number) => (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <path d="M-8 0l8-4 8 4v2l-8 4-8-4Z" fill="#44515c"/>
      <path d="M-8 0l8-4 8 4-8 4Z" fill="#9aa5ad"/>
      <path d="M0 0V-18" stroke="#6f7e87" strokeWidth="3.8"/>
      <rect x="-2.8" y="-100" width="5.6" height="88" rx="1.5" fill={paint('pipe')}/>
      <ellipse cy="-100" rx="2.8" ry="1.6" fill="#81c5bc"/>
      <ellipse cy="-100" rx="1.7" ry=".9" fill="#18403c"/>
      {[-13,-42,-69,-76,-96].map(d => <g key={d} transform={'translate(0 '+d+')'}>
        <rect x="-3.6" y="-1.9" width="7.2" height="4.7" rx=".9" fill={paint('joint')}/>
        <path d="M-3.4-1.8h6.8" stroke="#ced9de" strokeWidth=".7"/>
      </g>)}
    </g>
  )
  const braces = (x: number, y: number) => (
    <g transform={'translate(' + x + ' ' + y + ')'} strokeLinecap="round" fill="none">
      <path d="M0-66 104 30M0-16 104-20" stroke="#445965" strokeWidth="3.3"/>
      <path d="M0-66 104 30M0-16 104-20" stroke="#a1b0b7" strokeWidth="1.7"/>
      <circle cx="52" cy="-18" r="2.6" fill="#5c6b78" stroke="#c8d3dc"/>
      {[-96,-83,-70,-14].map(d => <use key={d} href={'#'+id('rail')} y={d}/>)}
    </g>
  )
  const end = (x:number, y:number) => (
    <g transform={'translate('+x+' '+y+')'}>
      {[-96,-83,-70,-42,-14].map(d => <use key={d} href={'#'+id('rung')} y={d}/>)}
      <path d="M0-61 13-76M62-91 49-93M0-35 13-48M62-63 49-65" stroke="#288878" strokeWidth="3"/>
      {post(0,0)}
    </g>
  )
  return (
    <svg className="scaffold" viewBox="-4 -2 222 206" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={id('pipe')}>
          <stop stopColor="#174d4d"/><stop offset=".35" stopColor="#60c6ae"/>
          <stop offset=".65" stopColor="#248c7a"/><stop offset="1" stopColor="#124c49"/>
        </linearGradient>
        <linearGradient id={id('joint')}>
          <stop stopColor="#465762"/><stop offset=".35" stopColor="#c6d0d6"/>
          <stop offset=".68" stopColor="#8e9ba4"/><stop offset="1" stopColor="#35424c"/>
        </linearGradient>
        <linearGradient id={id('deck')} x2=".5" y2="1">
          <stop stopColor="#f1e1bc"/><stop offset="1" stopColor="#be9a68"/>
        </linearGradient>
        <radialGradient id={id('shade')}>
          <stop stopColor="#172936" stopOpacity=".22"/><stop offset="1" stopColor="#172936" stopOpacity="0"/>
        </radialGradient>
        <g id={id('rail')}>
          <path d="M0 0l104 46" stroke="#176757" strokeWidth="4.3"/>
          <path d="M0-.9l104 46" stroke="#59b7a1" strokeWidth="1.8"/>
        </g>
        <g id={id('rung')}>
          <path d="M0 0l62-30" stroke="#186f65" strokeWidth="4.3"/>
          <path d="M0-.9l62-30" stroke="#60bdad" strokeWidth="1.6"/>
        </g>
      </defs>
      <ellipse cx="110" cy="152" rx="110" ry="44" fill={paint('shade')}/>
      {legs.map(([x,y])=><ellipse key={x} cx={x} cy={y+2} rx="21" ry="9" fill={paint('shade')}/>)}
      {braces(86,110)}
      {post(86,110)}
      {end(24,140)}
      {post(190,156)}
      <path d="M21 69l61-30 111 49v5l-61 30-111-49Z" fill="#8e724b"/>
      {Array.from({length:5},(_, i) =>
        <path key={i} transform={'translate('+i*12.2+' '+i*-6+')'} d="M21 69l12.2-6 111 49-12.2 6Z"
          fill={paint('deck')} stroke="#907650" strokeWidth=".65"/>
      )}
      {braces(24,140)}
      {end(128,186)}
    </svg>
  )
}
