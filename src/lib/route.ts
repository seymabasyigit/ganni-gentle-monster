import { useLayoutEffect, useRef, useState } from 'react'
import { products, type Sku } from '../data/products'

/** Product pages live at #slug, so they can be linked, reloaded and left with Back on any static host. */
export const href = (s: Sku) => `#${products.find((p) => p.id === s)!.slug}`
/** Older links end in -case; they open the same page. */
const read = (hash = location.hash): Sku | null => products.find((p) => `#${p.slug}` === hash.replace(/-case$/, ''))?.id ?? null

export function useRoute() {
  const [page, setPage] = useState<Sku | null>(() => read()), homeY = useRef(0), then = useRef<string | null>(null), first = useRef(true)
  const go = (to: Sku | null, anchor: string | null = null) => {
    if (page === null) homeY.current = window.scrollY
    then.current = anchor
    try { location.hash = to ? href(to) : '#home' } catch { /* sandboxed preview: the page still changes */ }
    if (to === page) land(to, anchor); else setPage(to)
  }
  const land = (to: Sku | null, anchor: string | null) => {
    const el = anchor && document.getElementById(anchor)
    if (el) { el.scrollIntoView({ behavior: 'instant' }); if (!el.hasAttribute('tabindex')) el.tabIndex = -1; el.focus({ preventScroll: true }) }
    else { window.scrollTo({ top: to ? 0 : homeY.current, behavior: 'instant' }); if (to) document.getElementById('product-t')?.focus({ preventScroll: true }) }
  }
  useLayoutEffect(() => {
    if (first.current) { first.current = false; if (!page) return }
    land(page, then.current); then.current = null
  }, [page])
  useLayoutEffect(() => {
    // Remember where the campaign was scrolled to: by the time Back fires, the browser may have moved already.
    const keep = () => { if (page === null && document.documentElement.scrollHeight > innerHeight * 3) homeY.current = window.scrollY }
    const back = () => setPage(read())
    try { history.scrollRestoration = 'manual' } catch { /* not available */ }
    window.addEventListener('scroll', keep, { passive: true }); window.addEventListener('hashchange', back)
    return () => { window.removeEventListener('scroll', keep); window.removeEventListener('hashchange', back) }
  }, [page])
  return { page, go }
}
