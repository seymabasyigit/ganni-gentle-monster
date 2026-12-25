import { useEffect, useRef, useState } from 'react'
import { buildLines, bySku, money, type Build, type Sku } from '../data/products'
import { still } from '../lib/assets'
import { LiquidStage } from './LiquidStage'
import { CloseButton, Sheet } from './Sheet'

export interface Line { key: string; sku: Sku; qty: number; build?: Build }
export const linePrice = (l: Line) => bySku[l.sku].price
export const MAX_QTY = 9

export function Bag({ open, lines, setQty, clear, onClose, onBrowse }: { open: boolean; lines: Line[]; setQty: (key: string, q: number) => void; clear: () => void; onClose: () => void; onBrowse: () => void }) {
  const [step, setStep] = useState<'bag' | 'review' | 'done'>('bag'), head = useRef<HTMLHeadingElement>(null), moved = useRef(false)
  const total = lines.reduce((s, l) => s + l.qty * linePrice(l), 0)
  useEffect(() => { if (!open) setStep('bag') }, [open])
  useEffect(() => { if (moved.current) head.current?.focus(); moved.current = true }, [step])
  const go = (s: typeof step) => setStep(s)
  return (
    <Sheet open={open} onClose={onClose} labelledBy="bag-t" className="w-[min(520px,100%)]">
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-ink pl-4 md:pl-6">
          <h2 id="bag-t" ref={head} tabIndex={-1} className="py-2 text-lg font-bold">{step === 'bag' ? 'Bag' : step === 'review' ? 'Mock checkout' : 'Concept order'}</h2><CloseButton onClose={onClose} label="Close bag" />
        </div>
        {step === 'done' ? (
          <div className="flex flex-1 flex-col justify-end bg-ink p-4 text-white md:p-6">
            <span className="mb-6 block size-16 bg-fuchsia" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M18 18l28 28M46 18L18 46" stroke="#111" strokeWidth="5" /></svg></span>
            <p className="display text-[clamp(1.9rem,8vw,2.75rem)]">Concept / Fictional Collab — No Real Purchase</p>
            <p className="mt-5 max-w-[44ch] text-ash">Nothing was ordered, charged or sent. This collaboration doesn’t exist, and this page isn’t run by GANNI or Gentle Monster.</p>
            <button type="button" className="btn btn-inv mt-8" onClick={onClose}>Back To The Campaign</button>
          </div>
        ) : lines.length === 0 ? (
          <div className="wall flex flex-1 flex-col justify-end p-4 md:p-6"><p className="display text-4xl">Nothing In Here Yet</p><p className="mt-3 text-graphite">Add a frame, a blind box or the hand mirror.</p><button type="button" className="btn mt-6" onClick={onBrowse}>See The Frames</button></div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto px-4 md:px-6" tabIndex={0} aria-label="Items in bag">
              {lines.map((l) => {
                const p = bySku[l.sku], name = l.build ? `${p.name}, custom` : p.name
                return (
                  <li key={l.key} className="border-b border-ink/30 py-5">
                    <div className="flex items-start justify-between gap-4"><span className="flex items-center gap-3">{l.build ? <LiquidStage build={l.build} className="h-16 w-24 shrink-0 bg-[#eee]" /> : <img src={still(p.group === 'objects' ? p.photos[0][0] : p.photos[1][0])} alt="" className="size-16 shrink-0 bg-[#eee] object-cover" />}<h3 className="font-bold leading-snug">{name}</h3></span><span className="spec">{money(linePrice(l) * l.qty)}</span></div>
                    <dl className="spec mt-2 grid gap-1">{(l.build ? buildLines(l.build) : [[p.group === 'objects' ? 'Box' : 'Case', p.caseName]]).map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-graphite">{k}</dt><dd className="text-right [overflow-wrap:anywhere]">{v}</dd></div>)}</dl>
                    {step === 'bag' ? (
                      <div className="mt-3 flex items-center justify-between">
                        <div role="group" aria-label={`Quantity of ${name}`} className="flex items-center border border-ink">
                          <button type="button" className="size-10 text-lg hover:bg-ink hover:text-white" aria-label={`One fewer ${name}`} onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                          <span className="spec w-9 text-center" aria-live="polite">{l.qty}</span>
                          <button type="button" className="size-10 text-lg hover:bg-ink hover:text-white disabled:text-graphite disabled:hover:bg-concrete" aria-label={`One more ${name}`} disabled={l.qty >= MAX_QTY} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                        </div>
                        <button type="button" className="min-h-10 text-sm font-semibold underline underline-offset-4" onClick={() => setQty(l.key, 0)}>Remove<span className="sr-only"> {name}</span></button>
                      </div>
                    ) : <p className="spec mt-2">Quantity {l.qty}</p>}
                  </li>
                )
              })}
            </ul>
            <div className="shrink-0 border-t border-ink px-4 py-5 md:px-6">
              <p className="spec flex justify-between text-base"><span>Concept total</span><span>{money(total)}</span></p>
              <p className="mt-2 text-sm text-graphite">{step === 'bag' ? 'A walkthrough only. You won’t be asked for payment or personal details.' : 'This last step ends on a confirmation that no purchase was made.'}</p>
              {step === 'bag' ? <button type="button" className="btn mt-4 w-full" onClick={() => go('review')}>Go To Mock Checkout</button>
                : <div className="mt-4 grid grid-cols-[auto_1fr] gap-2"><button type="button" className="btn btn-line" onClick={() => go('bag')}>Back</button><button type="button" className="btn" onClick={() => { go('done'); clear() }}>Finish Mock Checkout</button></div>}
            </div>
          </>
        )}
      </div>
    </Sheet>
  )
}
