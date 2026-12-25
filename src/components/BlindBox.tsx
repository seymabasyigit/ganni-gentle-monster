import { cuts } from '../data/media'
import { image } from '../lib/assets'
import { href } from '../lib/route'
import { FilmScene } from './FilmScene'
const marks = [0, 0.1, 0.41, 0.76]
export const BlindBox = () => (
  <FilmScene
    id="blind-box" title="What’s In The Box?" cut={cuts.blindboxUnbox} stage="#cfcbc0" marks={marks} className="bg-white" tall="h-[200vh]"
    describe="Film: a sealed black box opens, a silver pouch comes out and tears, and inside are a mirror charm and the card that names it, Aurora."
    link={{ href: href('box'), label: 'See The Blind Box' }}
    over={<>
      <img src={image('card-nova')} alt="" className="absolute left-[-2%] md:left-[-6%] top-[-7%] md:top-[9%] h-[36%] md:h-[45%] -rotate-[13deg] drop-shadow-lg" />
      <img src={image('card-stella')} alt="" className="absolute bottom-[12%] md:bottom-[14%] right-[-2%] md:right-[-9%] h-[36%] md:h-[45%] rotate-[17deg] drop-shadow-lg" />
      <img src={image('card-solar')} alt="" className="absolute bottom-[-8%] right-[8%] md:right-[2%] h-[36%] md:h-[45%] -rotate-[6deg] drop-shadow-lg" />
    </>}
  />
)
