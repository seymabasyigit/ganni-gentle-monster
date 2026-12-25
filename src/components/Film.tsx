import { useEffect, useRef, useState } from 'react'
import { filmUrl } from '#clips'
import { FPS, media, type Cut } from '../data/media'
import { image } from '../lib/assets'
import { reducedMotion, useSignal } from '../lib/signal'
import { Stage } from './Stage'

/** An ordinary film: starts when it scrolls into view, stops when it leaves. With motion off it waits for the button. */
export function Film({ cut, label }: { cut: Cut; label: string }) {
  const box = useRef<HTMLDivElement>(null), video = useRef<HTMLVideoElement>(null), at = useSignal(0)
  const [src, setSrc] = useState<string>(), [playing, setPlaying] = useState(false), [near, setNear] = useState(false), [error, setError] = useState('')
  /** the visitor pressed pause, so scrolling must not start it again */
  const held = useRef(false), whole: Cut = useRef({ ...cut, from: 0, to: media[cut.clip].frames - 1 }).current
  const direct = !!filmUrl
  const toggle = () => { held.current = playing; setPlaying(!playing) }

  useEffect(() => {
    const el = box.current!
    const soon = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true) }, { rootMargin: '100% 0px' })
    const seen = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.5) { if (!held.current && !reducedMotion()) setPlaying(true) } else if (!e.isIntersecting) setPlaying(false)
    }, { threshold: [0, 0.5] })
    soon.observe(el); seen.observe(el); return () => { soon.disconnect(); seen.disconnect() }
  }, [at])
  useEffect(() => {
    if (!near || !filmUrl) return
    let live = true
    filmUrl(cut.clip).then((u) => live && setSrc(u), (e: Error) => live && setError(e.message)); return () => { live = false }
  }, [near, cut])
  useEffect(() => {
    const v = video.current
    if (direct) { if (!v || !src) return; if (playing) v.play().catch(() => setPlaying(false)); else v.pause(); return }
    if (!playing) return
    if (at.value >= 1) at.set(0)
    let id = 0, then = 0
    const step = (t: number) => { if (then) at.set(Math.min(1, at.value + ((t - then) / 1000) * FPS / media[cut.clip].frames)); then = t; if (at.value >= 1) setPlaying(false); else id = requestAnimationFrame(step) }
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id)
  }, [playing, src, direct, at, cut])

  const poster = image(cut.poster)
  return (
    <div ref={box} className="relative mx-auto aspect-video w-[min(100%,860px)] overflow-hidden bg-[#c9c5bb]" data-film={error ? 'failed' : playing ? 'playing' : 'paused'}>
      {direct ? <video ref={video} src={src} poster={poster} muted playsInline preload="auto" aria-label={label} className="h-full w-full object-cover" onEnded={() => setPlaying(false)} onError={(e) => { const why = e.currentTarget.error?.message ?? 'media error'; console.error(`[media] public/${media[cut.clip].src}: ${why}`); setError(why) }} />
        : <div role="img" aria-label={label} className="h-full"><Stage cut={whole} signal={at} bg="#c9c5bb" fit="cover" className="h-full" /></div>}
      {error && <p className="spec absolute left-3 top-3 max-w-[calc(100%-1.5rem)] bg-ink px-2 py-1 text-sm text-white">Film didn’t load: public/{media[cut.clip].src}</p>}
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'} className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-white text-ink hover:bg-ink hover:text-white md:bottom-6 md:right-6">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l9 6-9 6z" />}</svg>
      </button>
    </div>
  )
}
