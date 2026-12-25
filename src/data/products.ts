import { charms, type CharmId } from './charms'
import { cuts, type Cut } from './media'

export type Sku = 'liquid' | 'fold' | 'classic' | 'box' | 'mirror'
export type TipId = 'burgundy' | 'brown' | 'blue' | 'pink'

/** A clip that is scrubbed by hand. Positions are frame numbers counted from the start of its cut. */
export interface TurnClip {
  cut: Cut
  start: number
  /** true when the last frame meets the first, so dragging can go round and round */
  loop: boolean
  /** last clean frame before a splice in the file: presets travel the plain way, and auto-orbit swings back here */
  splice?: number
  /** +1 if dragging right should play forward, -1 if left should */
  dir: 1 | -1
  presets: [label: string, frame: number][]
  /** frames before the turning starts; described by preset name instead of an angle */
  intro?: number
  /** frame → degrees, for the spoken value */
  degrees?: [frame: number, deg: number][]
  /** brightens a studio backdrop to white, which then takes the product page's grey; leave out for films shot on a set */
  lift?: number
  /** colour the clip's edges fade into */
  bg: string
}
export interface Product {
  id: Sku; /** address of the product page: #slug */ slug: string; /** picture used in grids */ cover: string; code: string; name: string; edition: string; group: 'frames' | 'objects'; price: number
  summary: string
  turn: TurnClip
  /** second clip, shown from its own button beside auto-orbit */
  action?: { name: string; clip: TurnClip }
  film: { cut: Cut; bg: string; note: string }
  caseName: string; caseNote: string; caseImage: string; caseAlt: string
  photos: [file: string, alt: string][]
  specs: [string, string][]
  compatibility: string
}

export const products: Product[] = [
  {
    id: 'liquid', slug: 'liquid-01', cover: 'liquid-1', code: 'GMG-LQ01-SLV', name: 'LIQUID 01', edition: 'Customizable charm edition', group: 'frames', price: 420,
    summary: 'A fine silver oval with a double bridge. One arm carries a row of enamel charms and crystals; both end in glossy coloured tips.',
    turn: { cut: cuts.liquidOrbit, lift: 1.22, start: 184, loop: true, dir: 1, bg: 'linear-gradient(#cacaca 50%, #d3d3d3 50%)', presets: [['Front', 0], ['Three-Quarter', 184], ['Side', 164], ['Back', 108]], degrees: [[0, 0], [60, 90], [108, 180], [164, 270], [191, 325]] },
    film: { cut: cuts.liquidOrbit, bg: 'linear-gradient(#cacaca 50%, #d3d3d3 50%)', note: 'Once around, from the bare front to the charmed arm.' },
    caseName: 'Denim Clutch', caseNote: 'Padded washed denim with a fold-over flap and polished steel emblem. 190 × 105 × 40 mm.', caseImage: 'case-liquid', caseAlt: 'Blue denim clutch case with a fold-over flap, a steel emblem and the Gentle Monster name.',
    photos: [['liquid-6', 'Model in LIQUID 01, turned to show the charms along one arm.'], ['liquid-1', 'LIQUID 01 at three-quarter view with a clover, puppy, drop and leopard heart.'], ['liquid-2', 'Side view: plum clover, puppy, pink drop crystal and leopard heart charms on the arm.'], ['liquid-5', 'Front view of the silver oval frame with clear lenses.'], ['liquid-4', 'Back view with burgundy arm tips.'], ['liquid-3', 'The plain arm, engraved Gentle Monster.'], ['liquid-7', 'Model facing forward in LIQUID 01.']],
    specs: [['Front', 'Polished stainless steel'], ['Lens', 'Clear, plano'], ['Size', '50 □ 20 – 145 mm'], ['Charms', 'Enamel, crystal, steel'], ['Weight', '27 g with charms']],
    compatibility: 'Eleven charms slide onto the arm in any order, as many as it has room for. Blind box mirrors are bag charms and don’t fit it.',
  },
  {
    id: 'classic', slug: 'classic-01', cover: 'classic-1', code: 'GMG-CL01-BLK', name: 'CLASSIC 01', edition: 'Statement logo edition', group: 'frames', price: 360,
    summary: 'A thick black cat-eye tied with hardware. A steel bow wraps each hinge and trails a beaded wire under a fuchsia GANNI scrawl.',
    turn: { cut: cuts.classicOrbit, lift: 1.08, start: 36, loop: true, splice: 138, dir: -1, bg: '#ecedec', presets: [['Front', 0], ['Three-Quarter', 36], ['Side', 69], ['Back', 106]], degrees: [[0, 0], [69, 90], [106, 180], [145, 235], [146, 95], [191, 0]] },
    film: { cut: cuts.classicOrbit, bg: '#ecedec', note: 'From a plain front to the bow, the wire and the scrawl.' },
    caseName: 'Ganni Leopard', caseNote: 'Structured printed twill with a curved flap. 200 × 88 × 60 mm.', caseImage: 'case-classic', caseAlt: 'Structured leopard-print case with a curved flap and white emblem.',
    photos: [['classic-5', 'Model in CLASSIC 01, turned to show the steel bow and pink lettering.'], ['classic-1', 'CLASSIC 01 at three-quarter view.'], ['classic-3', 'Side view of the steel bow, pink GANNI lettering and beaded wire.'], ['classic-2', 'Front view of the black cat-eye with steel pins.'], ['classic-4', 'Back view of the frame.'], ['classic-6', 'Model facing forward in CLASSIC 01.']],
    specs: [['Front', 'Black acetate, 8 mm'], ['Lens', 'Grey, category 3'], ['Size', '53 □ 18 – 145 mm'], ['Hardware', 'Polished steel, enamel'], ['Weight', '43 g']],
    compatibility: 'No charm mount. The bow is fixed to the arm.',
  },
  {
    id: 'fold', slug: 'fold-01', cover: 'fold-1', code: 'GMG-FD01-TRT', name: 'FOLD 01', edition: 'Folding architecture edition', group: 'frames', price: 390,
    summary: 'A tortoiseshell oval with pink lenses. Gold hinges sit in the bridge and halfway down each arm, so the whole frame folds down to one lens.',
    turn: { cut: cuts.foldOrbit, lift: 1.17, start: 33, loop: true, dir: 1, bg: '#dadada', presets: [['Front', 0], ['Three-Quarter', 33], ['Side', 64], ['Back', 120]], degrees: [[0, 0], [64, 90], [120, 180], [165, 270], [191, 354]] },
    action: { name: 'Folding', clip: { cut: cuts.foldAction, lift: 1.07, start: 0, loop: false, dir: 1, bg: '#eeeeed', presets: [['Open', 0], ['Folding', 20], ['Folded', 85]] } },
    film: { cut: cuts.foldAction, bg: '#eeeeed', note: 'Arms fold in behind the lenses, then the bridge shuts.' },
    caseName: 'Ganni Pocket Collection', caseNote: 'Zipped denim pouch on steel rings, with a fuchsia cord pull. 105 × 70 × 45 mm.', caseImage: 'case-fold', caseAlt: 'Small oval denim pouch hanging from two steel rings, with a knotted fuchsia zip pull.',
    photos: [['fold-6', 'Model in FOLD 01, turned to show the gold script on the arm.'], ['fold-1', 'FOLD 01 open at three-quarter view, tortoiseshell with pink lenses.'], ['fold-5', 'FOLD 01 folded, both lenses stacked with gold hinges showing.'], ['fold-2', 'Front view of the tortoiseshell oval.'], ['fold-3', 'Side view with the gold Ganni script and mid-arm hinge.'], ['fold-4', 'Back view showing the gold hinges.'], ['fold-7', 'Model facing forward in FOLD 01.']],
    specs: [['Front', 'Tortoiseshell acetate'], ['Lens', 'Pink tint, category 1'], ['Hinges', 'Five, gold-plated'], ['Size', '52 □ 19 – 145 mm'], ['Weight', '31 g']],
    compatibility: 'No charm mount on the frame. The case clips to a bag ring beside any blind box mirror.',
  },
  {
    id: 'box', slug: 'mirror-charm-blind-box', cover: 'box-1', code: 'GMG-BB07-MIX', name: 'MIRROR CHARM', edition: 'One of seven mirrors', group: 'objects', price: 65,
    summary: 'A sealed black box with a foil pouch inside. In the pouch: one mirror charm for your bag, and the card that names it.',
    turn: { cut: cuts.blindboxUnbox, start: 0, loop: false, dir: 1, bg: 'linear-gradient(#d7d4cc 50%, #aca89c 50%)', presets: [['Sealed', 0], ['Open', 40], ['Pouch', 75], ['Mirror', 290]] },
    film: { cut: cuts.blindboxUnbox, bg: 'linear-gradient(#d7d4cc 50%, #aca89c 50%)', note: 'Box, pouch, mirror, card. This one is Aurora.' },
    caseName: 'Sealed Presentation Box', caseNote: 'Black card with a tear strip and fuchsia seal. 110 × 110 × 115 mm.', caseImage: 'box-1', caseAlt: 'Black cube box with a fuchsia seal on a concrete plinth.',
    photos: [['box-1', 'The sealed black blind box with its fuchsia seal.'], ['charm-aurora', 'Aurora mirror charm in chrome.'], ['charm-nova', 'Nova mirror charm in pink metal.'], ['charm-nox', 'Nox mirror charm in dark metal.'], ['charm-eclipse', 'Eclipse heart mirror in black leather with a fuchsia cord.'], ['charm-luna', 'Luna heart mirror in silver leather with a leopard cord.'], ['charm-solar', 'Solar heart mirror in leopard leather.'], ['charm-stella', 'Stella heart mirror in fuchsia leather.']],
    specs: [['Mirror', 'Acrylic, about 60 mm'], ['Frame', 'Plated resin or leather'], ['Cord', 'Braided leather'], ['Inside', 'Charm, star, name card'], ['Weight', '95 g']],
    compatibility: 'The spring ring clips to any bag. Seven mirrors to find, each with its own card.',
  },
  {
    id: 'mirror', slug: 'atelier-hand-mirror', cover: 'mirror-1', code: 'GMG-HM01-CHR', name: 'ATELIER HAND MIRROR', edition: 'Standalone edition', group: 'objects', price: 180,
    summary: 'Chrome that looks still wet. The front ripples around the glass; the back puffs up like a foil balloon, with both names pressed in.',
    turn: { cut: cuts.handMirrorTurn, start: 148, loop: false, dir: 1, bg: 'linear-gradient(#d0ccc2 50%, #b5aea3 50%)', presets: [['Closed Box', 0], ['Front', 163], ['Back', 121]], intro: 92, degrees: [[92, 10], [106, 90], [121, 180], [139, 270], [165, 352]] },
    film: { cut: cuts.handMirror, bg: 'linear-gradient(#d0ccc2 50%, #b5aea3 50%)', note: 'Seal, drawer, lift, and a full turn.' },
    caseName: 'Drawer Presentation Box', caseNote: 'Black card drawer with a velvet bed, ribbon pull and fuchsia seal. 290 × 160 × 60 mm.', caseImage: 'case-mirror', caseAlt: 'The hand mirror lying in the open velvet-lined drawer of a black box.',
    photos: [['mirror-1', 'Front of the chrome hand mirror with a star charm on its handle.'], ['mirror-2', 'Front and back side by side; the back is engraved Gentle Monster × GANNI.'], ['mirror-3', 'The hand mirror at an angle.'], ['mirror-5', 'The mirror in its open drawer box.'], ['mirror-6', 'The mirror beside its sealed black box.'], ['mirror-4', 'The sealed box with a fuchsia label.']],
    specs: [['Body', 'Chrome-plated cast resin'], ['Mirror', 'Glass, 85 mm'], ['Length', '240 mm'], ['Charm', 'Star, steel with crystal'], ['Weight', '290 g']],
    compatibility: 'The star hangs from a ring in the handle, so any blind box mirror can hang there too.',
  },
]
export const bySku = Object.fromEntries(products.map((p) => [p.id, p])) as Record<Sku, Product>

export const tips: { id: TipId; name: string; color: string }[] = [
  { id: 'burgundy', name: 'Burgundy', color: '#5a0f1f' }, { id: 'brown', name: 'Brown', color: '#38251c' }, { id: 'blue', name: 'Pastel blue', color: '#a9c5dd' }, { id: 'pink', name: 'Pink', color: '#e6a5b6' },
]
/** Names come from the cards in the box. */
export const variants = [
  { id: 'aurora', name: 'Aurora', note: 'Chrome ripple, black cord' },
  { id: 'nova', name: 'Nova', note: 'Pink metal ripple, smoke cord' },
  { id: 'nox', name: 'Nox', note: 'Dark metal ripple, black cord' },
  { id: 'eclipse', name: 'Eclipse', note: 'Black leather heart, fuchsia cord' },
  { id: 'luna', name: 'Luna', note: 'Silver leather heart, leopard cord' },
  { id: 'solar', name: 'Solar', note: 'Leopard leather heart, black cord' },
  { id: 'stella', name: 'Stella', note: 'Fuchsia leather heart, black cord' },
]

export interface Build { charms: CharmId[]; tip: TipId }
export const defaultBuild: Build = { charms: [], tip: 'burgundy' }
export const isBuild = (v: unknown): v is Build => { const b = v as Build; return !!b && Array.isArray(b.charms) && b.charms.every((c) => charms.some((x) => x.id === c)) && tips.some((t) => t.id === b.tip) }
export const charmNames = (b: Build) => b.charms.map((c) => charms.find((x) => x.id === c)!.name).join(', ') || 'None'
export const buildLines = (b: Build): [string, string][] => [['Charms', charmNames(b)], ['Arm tips', tips.find((t) => t.id === b.tip)!.name], ['Case', bySku.liquid.caseName]]
export const money = (n: number) => '€' + n.toLocaleString('en-US')
