import { useEffect, useRef, useState } from 'react'
import { variants } from '../data/products'
import { still } from '../lib/assets'
import { useReducedMotion } from '../lib/signal'

/** seconds each mirror stays */
const HOLD = 0.9
/** The blind box's cover: all seven mirrors in turn, round and round, while it is on screen. Holds on the first with motion off. */
export function CharmLoop({ className = '' }: { className?: string }) {
  const box = useRef<HTMLSpanElement>(null), [i, setI] = useState(0), [seen, setSeen] = useState(false), calm = useReducedMotion()
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting)); io.observe(box.current!); return () => io.disconnect() }, [])
  useEffect(() => {
    if (calm) return setI(0)
    if (!seen) return
    const t = setInterval(() => setI((n) => (n + 1) % variants.length), HOLD * 1000)
    return () => clearInterval(t)
  }, [seen, calm])
  return (
    <span ref={box} className={`relative block ${className}`}>
      {variants.map((v, k) => <img key={v.id} src={still(`charm-${v.id}`)} alt="" loading="lazy" className={`fade-edges absolute inset-0 h-full w-full scale-[0.92] object-contain transition-opacity duration-200 ${k === i ? '' : 'opacity-0'}`} />)}
    </span>
  )
}
