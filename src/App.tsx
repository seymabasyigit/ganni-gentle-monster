import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { BlindBox } from './components/BlindBox'
import { Closing, Footer } from './components/Closing'
import { HandMirror } from './components/HandMirror'
import { Signature } from './components/Signature'
import { Bag, MAX_QTY, type Line } from './components/Bag'
import { Frames } from './components/Frames'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductPage } from './components/ProductPage'
import { Seven } from './components/Seven'
import { defaultBuild, isBuild, products, type Build, type Sku } from './data/products'
import { image } from './lib/assets'
import { href, useRoute } from './lib/route'

const STORE = 'gmg-bag'
const loadBag = (): Line[] => { try { const v = JSON.parse(localStorage.getItem(STORE) || '[]'); return Array.isArray(v) ? v.filter((l) => products.some((p) => p.id === l.sku) && l.qty > 0 && (!l.build || isBuild(l.build))) : [] } catch { return [] } }
type Panel = null | 'bag'

export default function App() {
  const { page, go } = useRoute()
  const [panel, setPanel] = useState<Panel>(null), [lines, setLines] = useState<Line[]>(loadBag), [build, setBuild] = useState<Build>(defaultBuild)
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(lines)) } catch { /* private mode: the bag lasts for this visit */ } }, [lines])
  const jump = (id: string) => { setPanel(null); go(null, id) }
  // In-page and product links move by script, so they also work inside sandboxed previews.
  const nav = useRef<(e: MouseEvent) => void>(() => {})
  nav.current = (e) => {
    const h = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')
    if (!h || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    const p = products.find((x) => href(x.id) === h)
    if (p) return go(p.id)
    if (h === '#home') { go(null); return window.scrollTo({ top: 0, behavior: 'instant' }) }
    const t = document.getElementById(h.slice(1))
    if (page && h !== '#main') return go(null, h.slice(1))
    if (t) { t.scrollIntoView(); if (!t.hasAttribute('tabindex')) t.tabIndex = -1; t.focus({ preventScroll: true }) }
  }
  useEffect(() => { const f = (e: MouseEvent) => nav.current(e); document.addEventListener('click', f); return () => document.removeEventListener('click', f) }, [])
  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines])
  const add = (sku: Sku, b?: Build) => setLines((ls) => {
    const key = b ? `${sku}:${b.charms.join('+')}|${b.tip}` : sku
    return ls.some((l) => l.key === key) ? ls.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l)) : [...ls, { key, sku, qty: 1, build: b }]
  })
  const close = (p: Panel) => () => setPanel((c) => (c === p ? null : c))
  const wall = image('concrete')
  return (
    <div style={{ '--concrete-img': wall ? `url("${wall}")` : 'none' } as CSSProperties}>
      <Header count={count} onBag={() => setPanel('bag')} />
      {/* The campaign stays mounted behind a product page, so Back returns to the same spot. */}
      <main id={page ? undefined : 'main'} tabIndex={-1} className="outline-none" hidden={!!page}>
        <Hero />
        <Frames />
        <BlindBox />
        <Seven />
        <HandMirror />
        <Signature />
        <Closing />
      </main>
      {page && <ProductPage key={page} sku={page} build={build} setBuild={setBuild} onAdd={add} onBag={() => setPanel('bag')} onBack={() => go(null)} />}
      <Footer />
      <Bag open={panel === 'bag'} lines={lines} onClose={close('bag')} onBrowse={() => jump('eyewear')} clear={() => setLines([])} setQty={(key, q) => setLines((ls) => (q < 1 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: q } : l))))} />
    </div>
  )
}
