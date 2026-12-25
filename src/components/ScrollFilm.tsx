import { useEffect, useRef, type RefObject } from 'react'
import { setMotion, useSignal, type Signal } from '../lib/signal'

export interface Step { at: number; title: string; text: string }

/** Range input that mirrors a signal without re-rendering, and can drive it. */
export function Scrubber({ signal, label, steps }: { signal: Signal; label: string; steps?: Step[] }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return
      const v = Math.round(signal.value * 100); el.value = String(v)
      const s = steps?.filter((x) => signal.value >= x.at).pop()
      el.setAttribute('aria-valuetext', `${v} percent${s ? `, ${s.title}` : ''}`)
    }
    f(); return signal.subscribe(f)
  }, [signal, steps])
  return <input ref={ref} type="range" min={0} max={100} defaultValue={0} aria-label={label} className="scrub" onChange={(e) => signal.set(+e.target.value / 100)} />
}

/** Shown in place of scroll-driven playback when motion is off. */
export const CalmControls = ({ signal, label, steps }: { signal: Signal; label: string; steps?: Step[] }) => (
  <div className="mt-4"><Scrubber signal={signal} label={label} steps={steps} /><button type="button" className="min-h-10 text-sm font-semibold underline underline-offset-4" onClick={() => setMotion(true)}>Motion Is Off. Turn It On To Play By Scrolling</button></div>
)

/** Progress (0–1) through a tall track, eased a little so fast scrolling stays smooth. */
export function useTrack(track: RefObject<HTMLElement | null>, calm: boolean) {
  const p = useSignal(0)
  useEffect(() => {
    if (calm) return
    let id = 0
    const target = () => { const r = track.current!.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))) }
    const step = () => { id = 0; const t = target(), d = t - p.value; if (Math.abs(d) < 0.0008) { p.set(t); return } p.set(p.value + d * 0.24); id = requestAnimationFrame(step) }
    const kick = () => { if (!id) id = requestAnimationFrame(step) }
    kick(); window.addEventListener('scroll', kick, { passive: true }); window.addEventListener('resize', kick)
    return () => { cancelAnimationFrame(id); window.removeEventListener('scroll', kick); window.removeEventListener('resize', kick) }
  }, [calm, p, track])
  return p
}
/** A signal that runs through the film during the first part of the track and then holds. */
export function useClip(p: Signal, end = 0.94) {
  const clip = useSignal(0)
  useEffect(() => p.subscribe(() => clip.set(Math.min(1, p.value / end))), [p, clip, end])
  return clip
}
