import { arrange, part } from '../data/charms'
import { charmNames, tips, type Build } from '../data/products'
import { image } from '../lib/assets'

/** Photo composite of a build, in the photo's own pixels (2048 × 1152): the bare frame, recoloured tips, then each charm. */
export function LiquidStage({ build, className = '' }: { build: Build; className?: string }) {
  const tip = tips.find((t) => t.id === build.tip)!.name.toLowerCase()
  return (
    <svg viewBox="0 150 2048 890" role="img" aria-label={`LIQUID 01 with ${tip} arm tips. Charms: ${charmNames(build).toLowerCase()}.`} className={className}>
      <image href={image('liquid-bare')} width="2048" height="1152" />
      {build.tip !== 'burgundy' && <image href={image(`tips-${build.tip}`)} width="2048" height="1152" />}
      {(arrange(build.charms) ?? []).map(({ id, dx, dy }) => { const c = part(id); return <image key={id} href={image(`part-${id}`)} x={760 + c.x} y={400 + c.y} width={c.w} height={c.h} className="slide-on" style={{ transform: `translate(${dx}px, ${dy}px)` }} /> })}
    </svg>
  )
}
