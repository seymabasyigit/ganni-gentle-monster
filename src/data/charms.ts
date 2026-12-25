import parts from './charm-parts.json'

/** Every charm that fits the LIQUID 01 arm. Cut-outs are src/assets/part-<id>.webp; `scripts/make-charms.py` makes them. */
export const charms = [
  { id: 'puppy', name: 'Puppy', note: 'Brown spaniel with a blue bow' },
  { id: 'bear', name: 'Bear', note: 'Bear hugging a red heart' },
  { id: 'bow', name: 'Bow', note: 'Dotted blue bow' },
  { id: 'clover-red', name: 'Red Clover', note: 'Red enamel clover' },
  { id: 'clover-plum', name: 'Plum Clover', note: 'Plum enamel clover' },
  { id: 'heart-red', name: 'Red Heart', note: 'Red heart on a chain' },
  { id: 'heart-leopard', name: 'Leopard Heart', note: 'Leopard-print heart on a hoop' },
  { id: 'drop', name: 'Pink Drop', note: 'Pink crystal drop' },
  { id: 'star', name: 'Star', note: 'Crystal-set star' },
  { id: 'crystal', name: 'Round Crystal', note: 'Clear round crystal' },
  { id: 'marquise', name: 'Marquise', note: 'Pointed clear crystal' },
] as const
export type CharmId = (typeof charms)[number]['id']

/** arm: the stretch it takes up on the arm. low: the stretch it takes up below, where neighbours could collide. */
interface Part { x: number; y: number; w: number; h: number; arm: [number, number]; low: [number, number] | null }
export const part = (id: CharmId) => parts[id] as unknown as Part
const line = parts.arm as [number, number][], FROM = 177, TO = 706, GAP = 5
/** height of the arm's centre line at x */
const armY = (x: number) => { const i = Math.min(line.length - 2, Math.max(0, line.findIndex(([a]) => a > x) - 1)), [a, p] = line[i], [b, q] = line[i + 1]; return p + ((x - a) / (b - a)) * (q - p) }

/** Slides charms on from the hinge, in the order picked. Returns null when they don't all fit. */
export function arrange(ids: CharmId[]): { id: CharmId; dx: number; dy: number }[] | null {
  let arm = FROM, low = FROM - 60
  const out = []
  for (const id of ids) {
    const { arm: a, low: l } = part(id), dx = Math.max(arm - a[0], l ? low - l[0] : -1e9), mid = (a[0] + a[1]) / 2
    if (a[1] + dx > TO) return null
    arm = a[1] + dx + GAP; if (l) low = l[1] + dx + GAP
    out.push({ id, dx, dy: armY(mid + dx) - armY(mid) })
  }
  return out
}
