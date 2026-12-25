import { cuts } from '../data/media'
import { href } from '../lib/route'
import { FilmScene } from './FilmScene'
const marks = [0, 0.24, 0.42, 0.7]
export const HandMirror = () => (
  <FilmScene
    id="hand-mirror" title="ATELIER HAND MIRROR" cut={cuts.handMirror} stage="#c9c5bb" marks={marks} className="bg-ground" tall="h-[200vh]"
    describe="Film: the fuchsia seal lifts off a black drawer box, the drawer opens, and the chrome hand mirror rises and turns once around."
    link={{ href: href('mirror'), label: 'See The Hand Mirror' }}
  />
)
