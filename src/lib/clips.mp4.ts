import { FPS, media, type ClipId } from '../data/media'
import type { Source, SourceEvents } from './source'

const url = (id: ClipId) => import.meta.env.BASE_URL + media[id].src

/** Read each file into memory once, so seeking works on hosts without range requests. */
const cache = new Map<ClipId, Promise<string>>()
function load(id: ClipId): Promise<string> {
  let p = cache.get(id)
  if (!p) {
    p = fetch(url(id)).then(
      async (r) => {
        const type = r.headers.get('content-type') ?? ''
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        if (type.startsWith('text/html')) throw new Error('file not found, the server sent a web page instead')
        return URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'video/mp4' }))
      },
      () => url(id), // fetch itself is blocked: let the video element try the address
    )
    p.catch(() => cache.delete(id))
    cache.set(id, p)
  }
  return p
}

/** Address for playing a clip straight through. */
export const filmUrl: ((id: ClipId) => Promise<string>) | null = load

export function openSource(id: ClipId, on: SourceEvents): Source {
  const v = document.createElement('video'), last = media[id].frames - 1
  let at = -1, open = true
  v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1
  v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.dataset.clip = id
  // Kept in the page (Safari won't decode a detached video), but never seen: stages show copies of its frame.
  v.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none'
  document.body.append(v)
  const ready = () => v.readyState >= 2 && Number.isFinite(v.duration) && v.duration > 0
  const landed = () => { if (!open || !ready() || v.seeking) return; at = Math.min(last, Math.floor(v.currentTime * FPS + 0.01)); on.change() }
  v.addEventListener('loadeddata', () => {
    // Safari paints nothing until a clip has played once, so give it a silent nudge.
    v.play().then(() => v.pause()).catch(() => {}).finally(landed)
  })
  v.addEventListener('seeked', landed); v.addEventListener('canplay', landed)
  v.addEventListener('error', () => { if (open) on.fail(v.error?.message || `media error ${v.error?.code ?? ''}`) })
  load(id).then((s) => { if (open) { v.src = s; v.load() } }, (e: Error) => { if (open) on.fail(e.message) })
  return {
    get ready() { return at >= 0 && ready() },
    get busy() { return v.seeking || !v.paused },
    get at() { return at },
    picture: v,
    get size(): [number, number] { return [v.videoWidth, v.videoHeight] },
    go(progress) { if (ready() && !v.seeking) v.currentTime = Math.min(progress * v.duration + 0.001, v.duration - 0.5 / FPS) },
    close() { open = false; v.removeAttribute('src'); v.load(); v.remove() }, // hands the decoder back
  }
}
