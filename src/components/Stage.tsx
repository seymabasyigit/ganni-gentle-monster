import { useEffect, useRef, useState } from 'react'
import { media, toFile, type Cut } from '../data/media'
import { image } from '../lib/assets'
import { watch } from '../lib/player'
import { useReducedMotion, type Signal } from '../lib/signal'

/** `still` is the position the poster shows; with motion off the clip isn't opened until the visitor moves away from it. */
interface StageProps { cut: Cut; signal: Signal; still?: number; bg: string; fit?: 'contain' | 'cover' | 'cover-md'; position?: string; className?: string; style?: React.CSSProperties }

/** A clip scrubbed by `signal` (0–1). The poster shows until the first frame is up, and stays if the clip can't play. */
export function Stage({ cut, signal, still = 0, bg, fit = 'contain', position = '50% 50%', className = '', style: extra }: StageProps) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), calm = useReducedMotion()
  const [near, setNear] = useState(false), [painted, setPainted] = useState(false), [error, setError] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '60% 0px' })
    io.observe(box.current!); return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!near) return
    let w: ReturnType<typeof watch> | undefined
    const open = () => { w = watch(cut.clip, { canvas: canvas.current!, progress: () => toFile(cut, signal.value), shown: () => { setPainted(true); setError('') }, fail: setError }) }
    const move = () => { if (w) w.ask(); else open() }
    if (!calm || signal.value !== still) open()
    const off = signal.subscribe(move)
    return () => { off(); w?.stop() }
  }, [near, calm, cut, signal, still])
  const poster = image(cut.poster), style = { objectPosition: position }
  const cls = `absolute inset-0 h-full w-full ${fit === 'cover' ? 'object-cover' : fit === 'cover-md' ? 'object-contain md:object-cover' : 'object-contain'}`
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`} style={{ background: bg, ...extra }} data-stage={error ? 'failed' : painted ? 'ready' : 'poster'}>
      <div aria-hidden="true">
        {poster && <img src={poster} alt="" className={cls} style={style} />}
        <canvas ref={canvas} width={1280} height={720} className={`${cls} ${painted ? '' : 'opacity-0'}`} style={style} />
      </div>
      {error && <p className="spec absolute left-3 top-3 max-w-[calc(100%-1.5rem)] bg-ink px-2 py-1 text-sm text-white [overflow-wrap:anywhere]">Film didn’t load: public/{media[cut.clip].src}{import.meta.env.DEV && ` (${error})`}</p>}
    </div>
  )
}
