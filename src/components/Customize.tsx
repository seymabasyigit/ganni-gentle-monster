import { useEffect, useState } from 'react'
import { arrange, charms, type CharmId } from '../data/charms'
import { buildLines, bySku, isBuild, money, tips, type Build } from '../data/products'
import { image } from '../lib/assets'
import { LiquidStage } from './LiquidStage'
import { CloseButton, Sheet } from './Sheet'

const KEY = 'gmg-liquid01-build'
const read = (): Build | null => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return isBuild(v) ? { charms: v.charms, tip: v.tip } : null } catch { return null } }

/** Side panel: every charm on its own, added to the arm in the order they are picked. */
export function Customize({ open, build, setBuild, onClose, onAdd }: { open: boolean; build: Build; setBuild: (b: Build) => void; onClose: () => void; onAdd: () => void }) {
  const [say, setSay] = useState(''), p = bySku.liquid
  useEffect(() => { if (!open) setSay('') }, [open])
  const toggle = (id: CharmId, name: string) => {
    const on = build.charms.includes(id), next = on ? build.charms.filter((c) => c !== id) : [...build.charms, id]
    if (!arrange(next)) return setSay(`No room left for ${name}. Take a charm off first.`)
    setBuild({ ...build, charms: next }); setSay(`${name} ${on ? 'taken off' : 'added'}.`)
  }
  return (
    <Sheet open={open} onClose={onClose} labelledBy="customize-t" className="pdp w-[min(1180px,100%)]">
      <div className="flex h-full flex-col bg-ground wide:grid wide:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] wide:grid-rows-[minmax(0,1fr)]">
        <div className="relative flex shrink-0 items-center wide:h-full"><LiquidStage build={build} className="fade-edges lift-liquid w-full" /></div>
        <div className="flex min-h-0 flex-1 flex-col wide:h-full wide:bg-card">
          <div className="flex shrink-0 items-center justify-between pl-4 md:pl-6 wide:pt-2"><h2 id="customize-t" className="text-xl font-semibold">Customize LIQUID 01</h2><CloseButton onClose={onClose} label="Close customizer" /></div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2 md:px-6">
            <fieldset>
              <legend className="text-[0.9375rem] font-semibold">Charms</legend>
              <p className="mt-0.5 text-sm text-graphite">Tap to add or take off. They slide on in the order you pick them.</p>
              <div className="mt-3 grid grid-cols-3 gap-2 min-[480px]:max-lg:grid-cols-4">
                {charms.map((c) => {
                  const on = build.charms.includes(c.id), full = !on && !arrange([...build.charms, c.id])
                  return (
                    <label key={c.id} className="charm" data-full={full || undefined}>
                      <input type="checkbox" checked={on} aria-disabled={full || undefined} aria-label={`${c.name}: ${c.note}${full ? '. No room left' : ''}`} onChange={() => toggle(c.id, c.name)} />
                      <img src={image(`part-${c.id}`)} alt="" className="mx-auto h-16 w-full object-contain" /><span className="mt-2 block text-center text-[0.8125rem] leading-tight">{c.name}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
            <fieldset className="mt-7">
              <legend className="text-[0.9375rem] font-semibold">Arm tips <span className="font-normal text-graphite">{tips.find((t) => t.id === build.tip)!.name}</span></legend>
              <div className="mt-2 flex gap-2">{tips.map((t) => <label key={t.id} className="swatch w-14"><input type="radio" name="tip" value={t.id} checked={build.tip === t.id} onChange={() => setBuild({ ...build, tip: t.id })} aria-label={t.name} /><span className="mx-auto my-1 block size-8 rounded-full" style={{ background: t.color }} /></label>)}</div>
            </fieldset>
          </div>
          <div className="shrink-0 border-t border-ink/20 px-4 pb-4 pt-3 md:px-6">
            <div className="flex min-h-10 items-center justify-between gap-3 text-sm"><p role="status">{say || `${build.charms.length} of ${charms.length} charms on the arm`}</p>{build.charms.length > 0 && <button type="button" className="min-h-8 shrink-0 underline underline-offset-4 hover:no-underline" onClick={() => { setBuild({ ...build, charms: [] }); setSay('All charms taken off.') }}>Take All Off</button>}</div>
            <button type="button" className="btn mt-1 w-full" onClick={onAdd}>Add To Bag, {money(p.price)}</button>
            <BuildTools build={build} setBuild={setBuild} />
          </div>
        </div>
      </div>
    </Sheet>
  )
}

/** Keep or share a build. */
function BuildTools({ build, setBuild }: { build: Build; setBuild: (b: Build) => void }) {
  const [msg, setMsg] = useState(''), [saved, setSaved] = useState(read), [manual, setManual] = useState(false), p = bySku.liquid
  useEffect(() => { setManual(false); setMsg('') }, [build])
  const summary = [`LIQUID 01 custom build (${p.code})`, ...buildLines(build).map(([k, v]) => `${k}: ${v}`), `Concept price: ${money(p.price)}`, 'Fictional collaboration. Not for sale.'].join('\n')
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(build)); setSaved(build); setMsg('Build saved in this browser.') } catch { setMsg('This browser blocks saving. Copy the summary instead.') } }
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setManual(false); setMsg('Summary copied.') } catch { setManual(true); setMsg('Copying is blocked here. Select the text below and copy it.') } }
  const link = 'min-h-8 text-sm underline underline-offset-4 hover:no-underline'
  return (
    <div className="mt-3">
      <div className="flex flex-wrap justify-center gap-x-5"><button type="button" className={link} onClick={save}>Save Build</button><button type="button" className={link} onClick={copy}>Copy Summary</button>
        {saved && JSON.stringify(saved) !== JSON.stringify(build) && <button type="button" className={link} onClick={() => setBuild(saved)}>Load Saved Build</button>}</div>
      <p role="status" className={msg ? 'mt-1 text-center text-sm' : 'sr-only'}>{msg}</p>
      {manual && <textarea readOnly rows={7} value={summary} aria-label="Build summary" className="spec mt-2 w-full rounded-xl border border-[#767674] bg-white p-3" onFocus={(e) => e.currentTarget.select()} />}
    </div>
  )
}
