import { useEffect, useRef, useState } from 'react'
import { setMotion, useReducedMotion } from '../lib/signal'
const links = [['#eyewear', 'Eyewear'], ['#blind-box', 'Blind Box'], ['#hand-mirror', 'Hand Mirror']]
const Sparkle = () => <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M6.5 2.5 7.9 7.1 12.5 8.5 7.9 9.9 6.5 14.5 5.1 9.9 .5 8.5 5.1 7.1zM12.5 .5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7z" /></svg>
const Label = ({ className }: { className: string }) => <p className={`items-center gap-1.5 whitespace-nowrap bg-fuchsia text-xs font-bold text-ink ${className}`}>Fictional concept<Sparkle /></p>

export function Header({ count, onBag }: { count: number; onBag: () => void }) {
  const [menu, setMenu] = useState(false), btn = useRef<HTMLButtonElement>(null), calm = useReducedMotion()
  useEffect(() => {
    if (!menu) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); btn.current?.focus() } }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [menu])
  const item = 'flex whitespace-nowrap min-h-11 items-center px-1.5 text-sm sm:px-2.5 decoration-fuchsia decoration-2 underline-offset-8 hover:underline'
  return (
    <header className="sticky top-0 z-40 bg-ground text-ink">
      <a href="#main" className="absolute left-2 top-2 z-10 -translate-y-20 bg-ink px-4 py-2 text-white focus:translate-y-0">Skip to content</a>
      <div className="grid h-13 grid-cols-[1fr_auto_1fr] items-center px-2.5 sm:px-1.5 md:px-4">
        <nav aria-label="Campaign" className="hidden lg:flex">{links.map(([h, t]) => <a key={h} href={h} className={item}>{t}</a>)}</nav>
        <button ref={btn} type="button" className={`${item} justify-self-start lg:hidden`} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>Menu</button>
        <a href="#home" className="flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] font-extrabold tracking-tight [font-stretch:112%] min-[360px]:text-[0.8125rem] md:text-[0.9375rem]">GANNI × GENTLE MONSTER</a>
        <div className="flex items-center justify-self-end">
          <Label className="mr-2 hidden ml-3 min-h-8 rounded-full px-3 sm:flex md:px-3.5" />
          <button type="button" aria-pressed={!calm} onClick={() => setMotion(calm)} className={`${item} hidden xl:flex`}>Motion<span aria-hidden="true">&nbsp;{calm ? 'Off' : 'On'}</span></button>
          <button type="button" onClick={onBag} className={`${item} tabular-nums`}>Bag ({count})</button>
        </div>
      </div>
      <Label className="flex h-7 justify-center sm:hidden" />
      <nav id="menu" aria-label="Campaign menu" hidden={!menu} className="absolute inset-x-0 top-full bg-ground pb-4 xl:hidden">
        {links.map(([h, t]) => <a key={h} href={h} onClick={() => setMenu(false)} className="display block px-4 py-3 text-2xl">{t}</a>)}
        <button type="button" aria-pressed={!calm} onClick={() => setMotion(calm)} className="min-h-11 px-4 text-left">Motion<span aria-hidden="true">: {calm ? 'Off' : 'On'}</span></button>
      </nav>
    </header>
  )
}
