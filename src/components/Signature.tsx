import { bySku, type Sku } from '../data/products'
import { image } from '../lib/assets'
import { href } from '../lib/route'
const looks: [Sku, string][] = [['liquid', 'liquid-7'], ['classic', 'classic-6'], ['fold', 'fold-7']]
export function Signature() {
  return (
    <section id="worn" aria-labelledby="worn-t" className="bg-ink band px-4 text-white md:px-[4vw]">
      <h2 id="worn-t" className="display title">Face Card</h2>
      <p className="lead text-ash">Charmed, folded or tied up in steel. Choose who looks back.</p>
      <ul className="body grid gap-4 md:grid-cols-3 md:gap-[2vw]">
        {looks.map(([s, f]) => (
          <li key={s}>
            <a href={href(s)} className="group relative block overflow-hidden">
              <img src={image(f)} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 ease-taut group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-[linear-gradient(transparent_60%,rgb(17_17_17/0.72))]" aria-hidden="true" />
              <span className="display absolute bottom-4 left-5 text-2xl md:text-[clamp(1.0625rem,2.1vw,1.5rem)] transition-colors group-hover:text-fuchsia">{bySku[s].name}</span>
              <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" className="absolute bottom-5 right-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true"><path d="M5 23 23 5M8 5h15v15" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
