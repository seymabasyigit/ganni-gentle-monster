import { useRef, useState } from 'react'
import { slides } from '../data/slides'
import { href } from '../lib/route'
import { image } from '../lib/assets'
import { useReducedMotion } from '../lib/signal'

/** seconds a slide stays */
const HOLD = 3.5
const pad = (n: number) => String(n).padStart(2, '0')

/** Wide screens: slides filling the screen under the header, with centred title, pill buttons and one filling line per slide.
 *  Upright screens: the same, no taller than 4:5, so the picture, words and lines are all there before any scrolling. */
export function Hero() {
  const [pos, setPos] = useState(0), [play, setPlay] = useState(true), [dx, setDx] = useState(0), start = useRef<{ x: number; t: number } | null>(null)
  const calm = useReducedMotion(), n = slides.length, i = ((pos % n) + n) % n, running = play && !calm
  /** `pos` keeps counting past the last slide, so the row never rewinds; a chosen slide is reached the short way round. */
  const go = (k: number) => setPos((p) => p + (((k - p + n / 2) % n) + n) % n - n / 2)
  const slot = (k: number) => k + n * Math.round((pos - k) / n)
  /** A quick flick is enough; a slow drag has to cover some ground. */
  const drop = (e: React.PointerEvent) => { const s = start.current; if (s && Math.abs(dx) > 8 && (Math.abs(dx) > 50 || Math.abs(dx) / Math.max(1, e.timeStamp - s.t) > 0.11)) go(i + (dx < 0 ? 1 : -1)); start.current = null; setDx(0) }
  return (
    <section
      id="top" aria-roledescription="carousel" aria-label="Campaign images" className="relative h-[calc(100svh-80px)] min-h-[320px] overflow-hidden bg-ink text-white sm:h-[calc(100svh-52px)] portrait:max-h-[125vw]"
      onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) } }}
    >
      <h1 className="sr-only">GANNI × GENTLE MONSTER, a fictional concept collaboration</h1>
      <ul
        className="flex h-full cursor-grab touch-pan-y active:cursor-grabbing" style={{ transform: `translate3d(calc(${-pos * 100}% + ${dx}px),0,0)`, transition: dx ? 'none' : 'transform .6s cubic-bezier(.77,0,.175,1)' }}
        onPointerDown={(e) => { if (e.button) return; start.current = { x: e.clientX, t: e.timeStamp }; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => { if (start.current) setDx(e.clientX - start.current.x) }} onPointerUp={drop} onPointerCancel={() => { start.current = null; setDx(0) }}
      >
        {slides.map((s, k) => {
          const name = `slider-${pad(s.n)}`, tall = image(`${name}-m`)
          return (
            <li key={s.n} className="h-full w-full shrink-0" style={{ transform: `translateX(${(slot(k) - k) * 100}%)` }} aria-hidden={k !== i} aria-label={`${k + 1} of ${n}`}>
              <picture>
                {tall && <source media="(orientation: portrait)" srcSet={tall} />}
                <img src={image(name)} alt={s.alt} draggable={false} fetchPriority={k ? 'auto' : 'high'} loading={Math.abs(slot(k) - pos) < 2 ? 'eager' : 'lazy'} className="h-full w-full object-cover" style={{ objectPosition: s.focus }} />
              </picture>
            </li>
          )
        })}
      </ul>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_38%,rgb(17_17_17/0.52)_72%,rgb(17_17_17/0.64)_80%,rgb(17_17_17/0.82))] portrait:bg-[linear-gradient(transparent_30%,rgb(17_17_17/0.6)_60%,rgb(17_17_17/0.86))] low:bg-[linear-gradient(transparent_20%,rgb(17_17_17/0.7)_52%,rgb(17_17_17/0.86))]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-4 pb-5 text-center md:pb-7 low:gap-2 low:pb-2 max-md:portrait:gap-3 max-md:portrait:pb-3">
        <div aria-live={running ? 'off' : 'polite'}><h2 className="display whitespace-nowrap title !text-[clamp(1.2rem,min(6.6vw,3.4vw+0.8rem),3.25rem)] low:!text-2xl">{slides[i].title}</h2><p className="lead low:!mt-1.5 low:min-h-0 low:max-w-none mx-auto max-w-[34ch] max-md:portrait:!mt-2 text-balance md:max-w-none">{slides[i].text}</p></div>
        <a href={slides[i].sku ? href(slides[i].sku) : '#eyewear'} className="pointer-events-auto inline-flex min-h-11 items-center rounded-full bg-white/80 px-7 font-medium text-ink backdrop-blur-sm transition-[background-color,transform] duration-150 active:scale-[0.97] hover:bg-fuchsia">Shop Now<span className="sr-only">: {slides[i].title}</span></a>
        <div className="pointer-events-auto flex w-full max-w-[920px] items-center justify-center gap-1.5 pl-6 md:gap-2 md:pl-8" role="group" aria-label="Choose image">
          {slides.map((s, k) => (
            <button key={s.n} type="button" aria-label={`Image ${k + 1}: ${s.title}`} aria-current={k === i} onClick={() => go(k)} className="group relative h-6 min-w-6 max-w-[102px] flex-1">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/50 group-hover:bg-white" />
              {k === i && <span key={i} className="absolute left-0 top-1/2 h-0.5 w-full origin-left -translate-y-1/2 bg-fuchsia" style={calm ? undefined : { animation: `fill ${HOLD}s linear both`, animationPlayState: running ? 'running' : 'paused' }} onAnimationEnd={() => go(i + 1)} />}
            </button>
          ))}
          <button type="button" aria-label={running ? 'Pause slides' : 'Play slides'} onClick={() => setPlay(!play)} className={`grid size-6 shrink-0 place-items-center ${calm ? 'invisible' : ''}`}><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">{running ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l9 6-9 6z" />}</svg></button>
        </div>
      </div>
      <style>{'@keyframes fill{from{transform:scaleX(0)}to{transform:none}}'}</style>
    </section>
  )
}
