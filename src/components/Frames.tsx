import { useEffect, useRef, useState } from 'react'
import { cuts, type Cut } from '../data/media'
import { bySku, type Sku } from '../data/products'
import { image, still } from '../lib/assets'
import { href } from '../lib/route'
import { useReducedMotion, useSelected, useSignal, type Signal } from '../lib/signal'
import { useTrack } from './ScrollFilm'
import { Stage } from './Stage'

/** [degrees, frame]: the three films turn at their own pace and two run the other way round, so each is read by angle. */
interface Model { sku: Sku; cut: Cut; at: [deg: number, frame: number][]; /** picture of the exact front, for a film that has no frames there */ front?: string; /** [frame, how far off centre the glasses are in the film, in %] */ off: [frame: number, x: number][]; /** width of the soft edge, in % */ edge?: number; lift: number; scale: number; /** size of the case picture */ zoom: number }
const models: Model[] = [
  { sku: 'liquid', cut: cuts.liquidOrbit, at: [[35, 191], [90, 164], [180, 108]], front: 'front-liquid', off: [[108, 1], [144, 2], [152, 2], [160, 4.5], [168, 5.5], [176, 4], [184, 1], [191, 0]], lift: 1.32, scale: 1.22, zoom: 1.5 },
  { sku: 'classic', cut: cuts.classicOrbit, at: [[0, 0], [90, 69], [180, 106]], off: [[0, 0], [24, -2], [40, 0.5], [48, 4], [56, 7], [64, 9], [72, 5.5], [80, 3.5], [88, 1.5], [104, 0]], edge: 5, lift: 1.12, scale: 0.94, zoom: 1.5 },
  { sku: 'fold', cut: cuts.foldOrbit, at: [[0, 191], [90, 165], [180, 120]], off: [[120, -3.5], [128, -0.5], [136, 1.5], [152, 3.5], [160, 5.5], [168, 8.5], [176, 3.5], [184, -1.5], [191, -2]], lift: 1.17, scale: 1.5, zoom: 1.18 },
]
/** From the front round to the back, and home again, all in the first part of the scroll. Then the cases take over. */
const TURN = 0.56, CASED = 0.62
const angle = (v: number) => 90 * (1 - Math.cos(Math.min(1, Math.max(0, (v - 0.02) / (TURN - 0.02))) * Math.PI * 2))
const frame = ({ at }: Model, deg: number) => { const k = deg > 90 ? 1 : 0, [a, f] = at[k], [b, g] = at[k + 1]; return (f + (Math.max(0, deg - a) / (b - a)) * (g - f) + 0.5) / 192 }
const shift = ({ off, scale }: Model, at: number) => {
  const f = at * 192, k = Math.max(1, off.findIndex(([x]) => x >= f)), [a, x] = off[k - 1], [b, y] = off[k]
  return `translateX(${-(x + Math.min(1, Math.max(0, (f - a) / (b - a))) * (y - x)) * scale}%) scale(${scale})`
}
function Piece({ m, p, cased, calm }: { m: Model; p: Signal; cased: boolean; calm: boolean }) {
  const at = useSignal(frame(m, 0)), item = bySku[m.sku], cover = useRef<HTMLImageElement>(null), turn = useRef<HTMLDivElement>(null), [on, setOn] = useState(false), touch = useRef(false)
  // With motion off there is no turn to wait for, so pointing at a frame shows its case instead.
  const inCase = calm ? on : cased && !on
  useEffect(() => { const f = () => { const d = angle(p.value); at.set(frame(m, d)); if (turn.current) turn.current.style.transform = shift(m, frame(m, d)); if (cover.current) cover.current.style.opacity = String(Math.min(1, Math.max(0, (32 - d) / 20))) }; const off = p.subscribe(f); return off }, [m, p, at])
  return (
    <li>
      <a
        href={href(m.sku)} className="mx-auto block w-full text-center max-md:w-[min(100%,calc((100svh-260px)/3*1.6))]"
        onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse' }}
        /* On touch there is no pointing: once the cases are out, the first tap shows the frame and the second opens the page. */
        onClickCapture={(e) => { if (touch.current && cased && !on) { e.preventDefault(); e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); setOn(true) } touch.current = false }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(true) }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOn(false) }}
        onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setOn(true) }} onBlur={() => setOn(false)}
      >
        <div className="relative">
          <div ref={turn} className={`relative mix-blend-multiply transition-opacity duration-500 ${inCase ? 'opacity-0' : ''}`} style={{ transform: shift(m, frame(m, 0)), '--edge': m.edge && `${m.edge}%` } as React.CSSProperties}><Stage cut={m.cut} signal={at} still={frame(m, 0)} bg="transparent" className="fade-edges aspect-video w-full" style={{ filter: `brightness(${m.lift})` }} />{m.front && <img ref={cover} src={image(m.front)} alt="" className="fade-edges absolute inset-0 h-full w-full object-contain" style={{ filter: `brightness(${m.lift})` }} />}</div>
          <div className={`fade-edges absolute inset-0 overflow-hidden transition-opacity duration-500 ${inCase ? '' : 'opacity-0'}`}><img src={still(item.caseImage)} alt="" className="h-full w-full object-contain" style={{ transform: `scale(${m.zoom})` }} /></div>
        </div>
        <h3 className={`relative mt-1 text-[1.1875rem] font-bold transition-colors md:mt-6 lg:text-2xl ${on ? 'text-fuchsia' : ''}`}>{item.name}</h3>
      </a>
    </li>
  )
}
/** All three frames at once, front on, making the same turn as the page scrolls. When they are done, each one is put in its case. */
export function Frames() {
  const track = useRef<HTMLDivElement>(null), calm = useReducedMotion(), p = useTrack(track, calm), cased = useSelected(p, (v) => (v > CASED ? 1 : 0)) === 1
  return (
    <section id="eyewear" aria-labelledby="eyewear-t" className="bg-ground">
      <div ref={track} className={calm ? '' : 'h-[205vh]'}>
        <div className={`flex h-[100svh] min-h-[560px] flex-col justify-center overflow-hidden bg-ground px-4 pt-[80px] sm:pt-[52px] md:px-[3vw] ${calm ? 'relative' : 'sticky top-0'}`}>
          <h2 id="eyewear-t" className="display title">Eyes Open, Case Closed</h2>
          <ul className="body grid gap-y-1 md:grid-cols-3 md:gap-x-[2vw]">{models.map((m) => <Piece key={m.sku} m={m} p={p} cased={cased} calm={calm} />)}</ul>
        </div>
      </div>
    </section>
  )
}
