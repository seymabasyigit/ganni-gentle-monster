import { useState } from 'react'
import { variants } from '../data/products'
import { still } from '../lib/assets'
import { NameCard } from './NameCard'

export function Seven() {
  const [i, setI] = useState(0), [front, setFront] = useState(true), v = variants[i]
  return (
    <section id="seven" aria-labelledby="seven-t" className="flex flex-col bg-ground px-4 py-10 md:h-[calc(100svh-52px)] md:min-h-[560px] md:px-[4vw] md:pb-7 md:pt-9">
      <h2 id="seven-t" className="display title">Which One Finds You?</h2>
      {/* Title, mirror, card and choices share one screen, so the picture takes only the height that is left. */}
      <div className="mt-6 flex min-h-0 items-center justify-center gap-[4%] md:flex-1 md:gap-[5%]">
        <img src={still(`charm-${v.id}`)} alt={`${v.name} mirror charm: ${v.note.toLowerCase()}.`} className="fade-edges aspect-[1000/1040] min-w-0 object-contain max-md:w-[58%] md:h-full" />
        <div className="flex shrink-0 flex-col items-center max-md:w-[36%] md:w-[min(23vw,calc((100svh-430px)*0.62))] md:min-w-[150px]">
          <NameCard id={v.id} name={v.name} front={front} className="w-full" />
          <button type="button" className="grid size-12 place-items-center hover:text-graphite" aria-label={front ? 'Turn card to its back' : 'Turn card to its front'} title={front ? 'See back' : 'See front'} onClick={() => setFront(!front)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.900M20 3.500v4h-4" /></svg>
          </button>
          <p role="status" className="sr-only">{v.name}: {v.note}</p>
        </div>
      </div>
      <div role="group" aria-label="Choose a mirror" className="mx-auto mt-3 flex w-full max-w-[880px] shrink-0 flex-wrap justify-center gap-y-3">
        {variants.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === i} onClick={() => { setI(k); setFront(true) }} className="group w-1/4 px-1 text-center text-[0.9375rem] md:w-[14.28%]">
            <img src={still(`charm-${x.id}`)} alt="" loading="lazy" className="fade-edges mx-auto aspect-square w-full max-w-[min(100px,11svh)] object-contain transition-transform duration-300 ease-taut group-hover:-translate-y-1.5" />
            <span className="block">{x.name}</span>
            <span className={`mx-auto mt-1.5 block h-0.5 w-10 transition-colors ${k === i ? 'bg-fuchsia' : 'group-hover:bg-ash'}`} />
          </button>
        ))}
      </div>
    </section>
  )
}
