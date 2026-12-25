import type { Sku } from './products'
export interface Slide { n: number; alt: string; title: string; text: string; /** piece the button opens; without one it goes to the three frames */ sku?: Sku; /** desktop crop */ focus?: string }

/** Shown in this order. Slide n uses src/assets/slider-0n.jpg, and slider-0n-m.jpg (square) on upright screens. */
export const slides: Slide[] = [
  { n: 6, title: 'Caught Looking', text: 'Eyewear for people who stare back.', focus: '50% 60%',
    alt: 'The three models pose on brushed steel and concrete furniture inside a raw concrete showroom with fuchsia lettering on the wall.' },
  { n: 1, title: 'Don’t Blink', text: 'They saw you the second you walked in.', focus: '50% 30%',
    alt: 'Three models stand in line against a concrete wall under fuchsia metal lettering, in a red plaid dress, a charcoal suit and a leopard dress, each in different eyewear and holding a small bag.' },
  { n: 2, title: 'Vanity, But Liquid', text: 'The ATELIER HAND MIRROR. Even your reflection makes waves.', sku: 'mirror', focus: '50% 20%',
    alt: 'A model in silver wire glasses hung with charms looks into a large, puffy chrome hand mirror engraved with both brand names.' },
  { n: 3, title: 'Bow To No One', text: 'CLASSIC 01. A black cat-eye, tied up in steel.', sku: 'classic', focus: '50% 40%',
    alt: 'A model with pink hair in black sunglasses and a lace-trimmed leopard dress holds a black bag with a jewelled chain and a wavy pink mirror charm.' },
  { n: 4, title: 'Know When To Fold', text: 'FOLD 01. Big entrance, pocket-sized exit.', sku: 'fold', focus: '50% 40%',
    alt: 'A model in a red plaid dress and slim oval glasses walks past the concrete wall carrying a black bag with a mini denim case clipped to it.' },
  { n: 5, title: 'Wear Your Secrets', text: 'LIQUID 01. A puppy, a heart, a little trouble. Slide on your mood.', sku: 'liquid', focus: '50% 45%',
    alt: 'A model in a charcoal suit and silver round glasses carries a leopard hobo bag with a black heart-shaped mirror charm on a fuchsia cord.' },
  { n: 7, title: 'Leave Them On Read', text: 'FOLD 01 in its denim pouch. Clip it on, walk away.', sku: 'fold', focus: '50% 40%',
    alt: 'A model in a red plaid dress and tinted oval glasses strides across a sunlit concrete courtyard beneath the fuchsia lettering.' },
  { n: 8, title: 'Love At First Shake', text: 'Seven mirrors, one sealed box. You’ll know yours when it looks at you.', sku: 'box', focus: '50% 40%',
    alt: 'The model with pink hair wears a charcoal blazer over the leopard dress, in black sunglasses, holding the black bag with the jewelled chain and mirror charm.' },
]
