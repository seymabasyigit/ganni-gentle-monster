import { useEffect, useState } from 'react'
import { image } from '../lib/assets'
import { useReducedMotion } from '../lib/signal'

const shots = [['set-bear', 'red clover and bear'], ['set-puppy', 'plum clover, puppy, pink drop and leopard heart'], ['set-bow', 'red clover, bow and red heart on a chain']] as const
/** The example GIF, played from its original photos: sharper, and it can be paused. */
export function Examples() {
  const calm = useReducedMotion(), [i, setI] = useState(0), [on, setOn] = useState(!calm)
  useEffect(() => { if (!on) return; const t = setInterval(() => setI((n) => (n + 1) % shots.length), 2000); return () => clearInterval(t) }, [on])
  return (
    <figure className="relative flex h-full items-center">
      <div role="img" aria-label={`Three example builds: ${shots.map(([, t]) => t).join('; ')}.`} className="fade-edges lift-liquid relative aspect-[2048/1000] w-full overflow-hidden">
        {shots.map(([f], k) => <img key={f} src={image(f)} alt="" className={`absolute inset-0 h-full w-full object-cover ${k === i ? '' : 'invisible'}`} />)}
      </div>
      <figcaption className="absolute inset-x-0 -bottom-1 flex items-center justify-center gap-3 text-sm text-graphite">
        Three example builds
        <button type="button" onClick={() => setOn(!on)} aria-label={on ? 'Pause examples' : 'Play examples'} className="grid size-10 place-items-center rounded-full text-ink hover:bg-white"><svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">{on ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l9 6-9 6z" />}</svg></button>
      </figcaption>
    </figure>
  )
}
