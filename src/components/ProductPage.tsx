import { useEffect, useState, type ReactNode } from 'react'
import { bySku, money, products, variants, type Build, type Sku } from '../data/products'
import { image, still } from '../lib/assets'
import { href } from '../lib/route'
import { CharmLoop } from './CharmLoop'
import { Customize } from './Customize'
import { Examples } from './Examples'
import { Film } from './Film'
import { Turntable } from './Turntable'

const Fold = ({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) => (
  <details className="fold" open={open}><summary><h2 className="text-[0.9375rem] font-semibold">{title}</h2></summary><div className="pb-6 text-[0.9375rem] text-graphite">{children}</div></details>
)
/** Backdrop photos melt into the page; portraits and set photos keep their edges. */
function Shot({ file, alt, id }: { file: string; alt: string; id?: string }) {
  const flat = image(`flat-${file}`), tall = /mirror|charm|case-fold/.test(file)
  return <img id={id} src={still(file)} alt={alt} loading="lazy" className={flat ? `fade-edges w-full scroll-mt-20 object-cover ${tall ? 'mx-auto aspect-square max-w-[760px] !object-contain' : 'aspect-[4/3]'}` : 'mx-auto aspect-[4/5] w-full max-w-[820px] scroll-mt-20 object-cover object-top'} />
}

interface Props { sku: Sku; build: Build; setBuild: (b: Build) => void; onAdd: (s: Sku, b?: Build) => void; onBag: () => void; onBack: () => void }
export function ProductPage({ sku, build, setBuild, onAdd, onBag, onBack }: Props) {
  const p = bySku[sku], liquid = sku === 'liquid', box = sku === 'box'
  const [added, setAdded] = useState(false), [making, setMaking] = useState(false)
  useEffect(() => { const t = document.title; document.title = `${p.name} | ${t}`; return () => { document.title = t } }, [p])
  const film = box || sku === 'mirror' ? p.film : null
  // Eyewear: the frame, then its case, then the frame on a face. Studio shots are the ones with an evened backdrop.
  const all = p.photos.filter(([f]) => f !== p.caseImage), worn = p.group === 'frames' ? all.filter(([f]) => !image(`flat-${f}`)) : [], photos = all.filter((x) => !worn.includes(x))

  return (
    <main id="main" tabIndex={-1} className="pdp bg-ground outline-none">
      <div className="sticky top-[80px] z-20 h-0 sm:top-13"><button type="button" onClick={onBack} className="m-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/85 pl-3.5 pr-5 text-sm font-medium backdrop-blur-sm hover:bg-ink hover:text-white"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M17 10H3M8.500 4.500 3 10l5.500 5.500" /></svg>Back</button></div>
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_clamp(280px,25vw,380px)] md:gap-x-[5vw] md:pl-[2vw] md:pr-[4vw]">
        <div className="md:contents">
          <div className="relative flex flex-col justify-center max-md:pt-14 md:col-start-1 md:row-start-1 md:h-[calc(100svh-52px)] md:min-h-[400px]">
            <Turntable clip={p.turn} label={p.name} still={p.group === 'frames' ? { name: 'Case', content: <div className="fade-edges absolute inset-0 overflow-hidden"><img src={still(p.caseImage)} alt={p.caseAlt} className="h-full w-full object-contain" style={{ transform: `scale(${sku === 'fold' ? 1.2 : 1.5})` }} /></div> } : undefined} extra={p.action ?? (liquid ? { name: 'Charms', content: <Examples /> } : undefined)} />
            <button type="button" aria-label="Go to the photos" className="absolute bottom-5 left-1/2 hidden size-11 -translate-x-1/2 place-items-center md:grid" onClick={() => document.getElementById('photos')?.scrollIntoView()}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 3v18M5.5 14.5 12 21l6.5-6.5" /></svg></button>
          </div>
          <div className="px-4 pb-10 pt-6 md:sticky md:top-13 md:col-start-2 md:row-span-2 md:row-start-1 md:max-h-[calc(100svh-52px)] md:self-start md:overflow-y-auto md:px-1 md:pb-12 md:pt-[clamp(1.5rem,15vh,10rem)]">
            <h1 id="product-t" tabIndex={-1} className="text-[1.375rem] font-semibold leading-tight">{p.name}</h1>
            <p className="mt-1.5">{money(p.price)} <span className="text-graphite">{p.edition}</span></p>
            {box && <div role="group" aria-label="See a mirror" className="mt-6 grid grid-cols-4 gap-x-2 gap-y-3">{variants.map((v) => <button key={v.id} type="button" aria-label={`Show ${v.name}`} title={v.name} className="group pb-1" onClick={() => document.getElementById(`shot-charm-${v.id}`)?.scrollIntoView({ block: 'center' })}><img src={image(`card-${v.id}`)} alt="" className="aspect-[644/1006] w-full transition-transform duration-200 group-hover:-translate-y-1" /></button>)}</div>}
            <div className="mt-6 grid gap-2">
              {liquid && <button type="button" className="btn btn-line" onClick={() => setMaking(true)}>Customize</button>}
              <button type="button" className="btn" onClick={() => { onAdd(sku); setAdded(true) }}>Add To Bag</button>
              {added && <button type="button" className="btn btn-line" onClick={onBag}>View Bag</button>}
            </div>
            <p role="status" className="sr-only">{added ? 'Added to your concept bag.' : ''}</p>
            <p className="mt-6 text-sm text-graphite">Fictional concept. The price is invented and nothing here is for sale.</p>
            <div className="mt-8">
              <Fold title="Details" open><p>{p.summary}</p></Fold>
              <Fold title="Specification"><dl className="grid gap-1.5">{p.specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6"><dt>{k}</dt><dd className="text-right text-ink">{v}</dd></div>)}<div className="flex justify-between gap-6"><dt>Code</dt><dd className="text-ink">{p.code}</dd></div></dl></Fold>
              <Fold title={p.group === 'objects' ? 'Box' : 'Case'}><p>{p.caseName}. {p.caseNote}</p></Fold>
              <Fold title="Charms And Variants"><p>{p.compatibility}</p></Fold>
            </div>
          </div>
        </div>
        <div id="photos" className="grid gap-[clamp(1rem,4vw,4rem)] pb-[8vw] md:col-start-1 md:row-start-2">
          {photos.map(([f, alt]) => <Shot key={f} id={`shot-${f}`} file={f} alt={alt} />)}
          <Shot file={p.caseImage} alt={p.caseAlt} />
          {worn.map(([f, alt]) => <Shot key={f} file={f} alt={alt} />)}
        </div>
      </div>
      {liquid && (
        <section aria-labelledby="parts-t" className="px-4 pb-[8vw] pt-4 md:px-[4vw]">
          <h2 id="parts-t" className="display title">Piece By Piece</h2>
          <picture>
            <source media="(width < 48rem)" srcSet={image('parts-liquid-m')} width={700} height={1400} />
            <img src={image('parts-liquid')} width={1380} height={680} loading="lazy" className="body mx-auto h-auto w-full max-w-[1380px]" alt="Technical drawing of LIQUID 01. From the front: two 50 millimetre oval lenses, 20 millimetres apart, joined by a double bridge. One arm taken apart, in order: the hinge with its steel screw, five charms that slide on in any order, the stainless steel arm, a fixed pair of crystals and the glossy arm tip. Beside them, all eleven charms and the four arm tips: burgundy, brown, pastel blue and pink." />
          </picture>
        </section>
      )}
      {film && <section aria-label="Film"><Film key={sku} cut={film.cut} label={`${p.name}. ${film.note}`} /><p className="mx-auto max-w-[46ch] px-4 py-[clamp(2.5rem,6vw,5rem)] text-center text-xl">{film.note}</p></section>}
      <section aria-labelledby="more-t" className="px-4 pb-20 pt-6 md:px-8">
        <h2 id="more-t" className="text-center text-xl font-semibold">More From The Collection</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4">
          {products.filter((x) => x.id !== sku).map((x) => <li key={x.id}><a href={href(x.id)} className="group block text-center">{x.id === 'box' ? <CharmLoop className="aspect-square w-full" /> : <img src={still(x.cover)} alt="" loading="lazy" className={`aspect-square w-full object-cover ${image(`flat-${x.cover}`) ? 'fade-edges' : ''}`} />}<span className="mt-2 block text-[1.1875rem] font-bold leading-snug transition-colors group-hover:text-fuchsia">{x.name}</span><span className="text-sm text-graphite">{money(x.price)}</span></a></li>)}
        </ul>
      </section>
      {liquid && <Customize open={making} build={build} setBuild={setBuild} onClose={() => setMaking(false)} onAdd={() => { onAdd(sku, build); setMaking(false); onBag() }} />}
    </main>
  )
}
