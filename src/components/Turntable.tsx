import { useEffect, useRef, useState, type ReactNode } from 'react'
import { length } from '../data/media'
import type { TurnClip } from '../data/products'
import { useReducedMotion, useSelected } from '../lib/signal'
import { turnOf } from '../lib/turn'
import { Stage } from './Stage'

const facing = (d: number) => (d < 20 || d > 340 ? 'front' : d < 70 || d > 290 ? 'three-quarter' : d < 115 || d > 245 ? 'side' : d < 155 || d > 205 ? 'rear three-quarter' : 'back')
function describe(c: TurnClip, frame: number) {
  if (!c.degrees || frame < (c.intro ?? 0)) return c.presets.filter(([, f]) => frame >= f - 4).pop()?.[0] ?? c.presets[0][0]
  const i = Math.max(0, c.degrees.findIndex(([f]) => f >= frame) - 1), [f0, d0] = c.degrees[i], [f1, d1] = c.degrees[Math.min(i + 1, c.degrees.length - 1)]
  const d = Math.round((d0 + ((frame - f0) / Math.max(1, f1 - f0)) * (d1 - d0)) / 5) * 5
  return `${d} degrees, ${facing(d)}`
}

/** One clip, turned by dragging, tapping or the arrow keys. */
function Surface({ clip, label }: { clip: TurnClip; label: string }) {
  const turn = turnOf(clip), last = length(clip.cut) - 1, { goTo, nudge } = turn
  const drag = useRef<{ x: number; v: number; moved: boolean } | null>(null), surface = useRef<HTMLDivElement>(null)
  const frame = useSelected(turn.at, turn.frame)
  useEffect(() => turn.see(surface.current!), [turn])
  return (
    <div
      ref={surface} role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={last} aria-valuenow={frame} aria-valuetext={describe(clip, frame)}
      className={`relative aspect-video touch-pan-y cursor-ew-resize select-none -outline-offset-4 ${clip.lift ? 'fade-edges' : ''}`} style={clip.lift ? { filter: `brightness(${clip.lift})`, mixBlendMode: 'multiply' } : undefined}
      onKeyDown={(e) => {
        const s = { ArrowRight: 0.03, ArrowUp: 0.03, ArrowLeft: -0.03, ArrowDown: -0.03, PageUp: 0.125, PageDown: -0.125 }[e.key]
        if (s) { e.preventDefault(); nudge(s) } else if (e.key === 'Home') { e.preventDefault(); goTo(0) } else if (e.key === 'End') { e.preventDefault(); goTo(last) }
      }}
      onPointerDown={(e) => { if (e.button) return; turn.halt(); drag.current = { x: e.clientX, v: turn.at.value, moved: false }; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => { const g = drag.current; if (!g) return; const dx = e.clientX - g.x; if (Math.abs(dx) > 4) g.moved = true; if (g.moved) turn.drag(g.v + (clip.dir * dx) / (e.currentTarget.clientWidth * 1.1)) }}
      onPointerUp={() => { if (drag.current && !drag.current.moved) { if (!clip.loop && turn.at.value > 0.97) goTo(0); else nudge(0.125) } drag.current = null }}
      onPointerCancel={() => { drag.current = null }}
    >
      <Stage cut={clip.cut} signal={turn.at} still={clip.start / (last + 1)} bg={clip.lift ? 'transparent' : clip.bg} className="h-full w-full" />
    </div>
  )
}

interface View { name: string; clip?: TurnClip; content?: ReactNode }
/** The product: its angles, a still view (its case), auto-orbit, and one more view after that (a second clip or other content). */
interface Props { clip: TurnClip; label: string; still?: View; extra?: View }
export function Turntable({ clip, label, still, extra }: Props) {
  const turn = turnOf(clip), calm = useReducedMotion(), box = !clip.degrees, [view, setView] = useState<View['name'] | null>(null), shown = [still, extra].find((v) => v && v.name === view)
  const frame = useSelected(turn.at, turn.frame), auto = useSelected(turn.auto, (v) => v) === 1
  // Every product page opens on auto-orbit. With motion off it is chosen but holds still until it is pressed.
  const [fresh, setFresh] = useState(true), opened = useRef(frame), waiting = calm && fresh && !view && !auto && frame === opened.current
  useEffect(() => { if (calm) turn.halt(); else turn.setAuto(true) }, [turn, calm])
  const show = (v: View) => {
    const t = v.clip && turnOf(v.clip)
    if (view === v.name) { if (t) t.setAuto(t.auto.value !== 1); return }
    turn.halt(); setFresh(false); setView(v.name); if (t) { t.at.set(0); t.setAuto(true) }
  }
  const tab = (v: View) => <button type="button" className="angle" aria-pressed={view === v.name} onClick={() => show(v)}>{v.name}</button>
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col">
      {shown ? shown.clip ? <Surface key={shown.name} clip={shown.clip} label={`${shown.name}: ${label}`} /> : <div className="relative aspect-video">{shown.content}</div>
        : <Surface key="turn" clip={clip} label={`${box ? 'Open' : 'Turn'} ${label}`} />}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-1 text-sm">
        <div role="group" aria-label={`${box ? 'Stage' : 'Angle'} for ${label}`} className="flex flex-wrap justify-center">
          {clip.presets.map(([n, f]) => <button key={n} type="button" className="angle" aria-pressed={!view && !auto && !waiting && Math.abs(frame - f) <= 2} onClick={() => { setView(null); setFresh(false); turn.goTo(f) }}>{n}</button>)}
          {still && tab(still)}
        </div>
        <button type="button" className="angle" aria-pressed={!view && (auto || waiting)} onClick={() => { setView(null); setFresh(false); turn.setAuto(!!view || !auto) }}>{box ? 'Auto-Play' : 'Auto-Orbit'}</button>
        {extra && tab(extra)}
      </div>
    </div>
  )
}
