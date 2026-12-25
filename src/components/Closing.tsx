import { variants } from '../data/products'
import { image } from '../lib/assets'
export const Closing = () => (
  <section aria-labelledby="closing-t" className="band bg-white px-4">
    <div className="mx-auto mb-[var(--gap-body)] flex max-w-[1080px] items-center justify-center gap-[1.6%]" aria-hidden="true">{variants.map((v) => <img key={v.id} src={image(`cut-charm-${v.id}`)} alt="" loading="lazy" className="min-w-0 flex-1" />)}</div>
    <h2 id="closing-t" className="display title mx-auto max-w-[18ch]">Made Up, Down To The Last Charm</h2>
    <p className="lead text-graphite">No drop date. No waiting list. Just a daydream with very good lenses.</p>
  </section>
)
export const Footer = () => (
  <footer className="bg-ink px-4 py-14 text-center text-white md:px-6 md:py-20">
    <p className="display text-[clamp(1.8rem,5.5vw,5.5rem)]">This Never Happened</p>
    <p className="mx-auto mt-6 max-w-[62ch] text-ash">GANNI × GENTLE MONSTER is a fictional concept made as a design exercise. It isn’t affiliated with, endorsed by or connected to either brand. The products, prices and measurements are invented, and nothing can be bought here.</p>
    <p className="mt-8 inline-block bg-fuchsia px-3.5 py-2 text-xs font-semibold text-ink">Concept design idea by <span lang="tr">Şeyma Başyiğit</span></p>
  </footer>
)
