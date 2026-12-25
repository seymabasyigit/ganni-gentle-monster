import { image } from '../lib/assets'
/** The card from the box. Every back is the same; the front names the mirror. */
export function NameCard({ id, name, front, className = '' }: { id: string; name: string; front: boolean; className?: string }) {
  const face = 'absolute inset-0 h-full w-full [backface-visibility:hidden]'
  return (
    <div className={`aspect-[644/1006] [perspective:1200px] ${className}`}>
      <div className="relative h-full w-full transition-transform duration-500 ease-taut [transform-style:preserve-3d]" style={{ transform: front ? 'rotateY(0deg)' : 'rotateY(180deg)' }}>
        <img src={image(`card-${id}`)} alt={front ? `${name} card. “A reflection of you.”` : ''} aria-hidden={!front} className={face} />
        <img src={image('card-back')} alt={front ? '' : 'Back of the card: a chrome clover, a fuchsia star and the words Collectible Mirror Bag Charm, Blind Box Series.'} aria-hidden={front} className={`${face} [transform:rotateY(180deg)]`} />
      </div>
    </div>
  )
}
