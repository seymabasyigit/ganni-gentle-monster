import { media, type ClipId } from '../data/media'
import type { Source, SourceEvents } from './source'
/**
 * Single-file build: every clip travels as a pack of WebP frames instead of an MP4.
 * Sandboxed previews often block fetch and media, but allow inline images, so this plays anywhere.
 * `python3 scripts/make-frames.py` rebuilds src/frames from public/media.
 */
const files = import.meta.glob('../frames/*.txt', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>
const packs = new Map<ClipId, string[]>()
function pack(id: ClipId) {
  if (!packs.has(id)) packs.set(id, (files[`../frames/${media[id].src.slice(6, -4)}.txt`] ?? '').split('\n').filter(Boolean))
  return packs.get(id)!
}

export const filmUrl: ((id: ClipId) => Promise<string>) | null = null

export function openSource(id: ClipId, on: SourceEvents): Source {
  const p = pack(id), total = media[id].frames, step = total / p.length, recent = new Map<number, HTMLImageElement>()
  let at = -1, busy = false, open = true, picture = new Image()
  if (p.length) queueMicrotask(on.change); else queueMicrotask(() => on.fail('no frame pack in src/frames'))
  return {
    get ready() { return p.length > 0 }, get busy() { return busy }, get at() { return at }, get picture() { return picture }, get size(): [number, number] { return [picture.naturalWidth, picture.naturalHeight] },
    go(progress) {
      const f = Math.min(total - 1, Math.floor(progress * total + 0.01)), n = Math.min(p.length - 1, Math.floor(f / step))
      let im = recent.get(n)
      if (!im) { im = new Image(); im.src = 'data:image/webp;base64,' + p[n]; recent.set(n, im); if (recent.size > 16) recent.delete(recent.keys().next().value!) }
      busy = true
      im.decode().then(() => { picture = im; at = f }, () => { if (open) on.fail(`frame ${n} won’t decode`) }).finally(() => { busy = false; if (open) on.change() })
    },
    close() { open = false; recent.clear() },
  }
}
