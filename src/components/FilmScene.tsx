import { useEffect, useRef, type ReactNode } from 'react'
import type { Cut } from '../data/media'
import { useReducedMotion, type Signal } from '../lib/signal'
import { CalmControls, useClip, useTrack } from './ScrollFilm'
import { Stage } from './Stage'

/** The slider's thin lines, filled by scrolling. Each line is one part of the film; `marks` are where the parts start (0–1). */
function Lines({ signal, marks }: { signal: Signal; marks: number[] }) {
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => marks.forEach((from, i) => { const to = marks[i + 1] ?? 1, el = row.current?.children[i]?.firstElementChild as HTMLElement | undefined; if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, (signal.value - from) / (to - from)))})` })
    f(); return signal.subscribe(f)
  }, [signal, marks])
  return <div ref={row} className="flex justify-center gap-2" aria-hidden="true">{marks.map((m) => <span key={m} className="h-0.5 w-[clamp(56px,8vw,102px)] bg-ash"><span className="block h-full origin-left bg-fuchsia" style={{ transform: 'scaleX(0)' }} /></span>)}</div>
}

interface Props { id: string; title: string; cut: Cut; stage: string; marks: number[]; describe: string; link: { href: string; label: string }; className: string; tall: string; over?: ReactNode }
/** Centred title, the film, its lines and one button. The film follows the scroll. */
export function FilmScene({ id, title, cut, stage, marks, describe, link, className, tall, over }: Props) {
  const track = useRef<HTMLDivElement>(null), calm = useReducedMotion(), p = useTrack(track, calm), clip = useClip(p)
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={className}>
      <div ref={track} className={calm ? '' : tall}>
        <div className={`flex min-h-[540px] flex-col items-center justify-center overflow-hidden px-4 pt-[80px] sm:pt-13 ${calm ? 'pb-10' : 'sticky top-0 h-[100svh]'}`}>
          <h2 id={`${id}-t`} className="display title">{title}</h2>
          <p className="sr-only">{describe}</p>
          <div className="relative body aspect-[5/4] w-[max(260px,min(92vw,calc((100svh-330px)*1.25)))] md:aspect-video md:w-[max(360px,min(66vw,calc((100svh-340px)*1.778),980px))] md:portrait:w-[84vw]">
            <Stage cut={cut} signal={clip} bg={stage} fit="cover" className="h-full w-full" />
            {over}
          </div>
          <div className="mt-7">{calm ? <div className="w-[min(80vw,420px)] text-center"><CalmControls signal={p} label={`${title}: film position`} /></div> : <Lines signal={clip} marks={marks} />}</div>
          <a href={link.href} className="btn mt-6">{link.label}</a>
        </div>
      </div>
    </section>
  )
}
