/**
 * Asset slots. Vite resolves these globs at build time: replace a file in src/assets
 * with another of the same name and it is picked up. A missing file is not in the map,
 * so there is no broken request; the component shows its still or placeholder instead.
 */
const images = import.meta.glob(['../assets/*.{jpg,jpeg,png,webp,avif}', '!../assets/{liquid,fold}-[1-5].jpg', '!../assets/classic-[1-4].jpg', '!../assets/mirror-[1-3].jpg', '!../assets/charm-*.jpg', '!../assets/case-{liquid,fold,classic}.jpg'], // these are served as flat-*
  { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const byName = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k.split('/').pop()!.replace(/\.\w+$/, ''), v]))
const img = byName(images)

export const image = (name: string): string | undefined => img[name]
/** Product photo on the page's own grey when that version exists, else the original. */
export const still = (name: string) => img[`flat-${name}`] ?? img[name]
