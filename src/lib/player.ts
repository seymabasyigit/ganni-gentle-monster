import { openSource } from '#clips'
import { media, type ClipId } from '../data/media'
import type { Source } from './source'

/** A canvas that wants to show a clip at some position. */
export interface View { canvas: HTMLCanvasElement; progress: () => number; shown: () => void; fail: (why: string) => void }

/**
 * One decoder per file, however many places show it. Views copy its frame to their own canvas, which keeps
 * the last picture until the next one is ready, so there is never a black flash.
 * Work happens in one animation-frame loop: never two seeks at once, and always towards the newest position.
 */
class Player {
  private views = new Set<View>()
  /** views whose picture is out of date, newest request last */
  private due = new Set<View>()
  /** who the seek in flight is for */
  private serving?: View
  private raf = 0
  private src: Source
  private broken = ''
  private id: ClipId
  constructor(id: ClipId) {
    this.id = id
    this.src = openSource(id, {
      change: () => this.wake(),
      fail: (why) => { this.broken = why; console.error(`[media] public/${media[id].src}: ${why}`); this.views.forEach((v) => v.fail(why)) },
    })
  }
  private frame = (v: View) => Math.min(media[this.id].frames - 1, Math.floor(v.progress() * media[this.id].frames + 0.01))
  private wake = () => { if (!this.raf) this.raf = requestAnimationFrame(this.tick) }
  private tick = () => {
    this.raf = 0
    const s = this.src
    if (!s.ready || s.busy) return // the source wakes the loop when it lands
    // Show the frame that just landed even if the target has moved on; otherwise a fast scroll would show nothing.
    if (this.serving && this.due.has(this.serving) && s.at >= 0) {
      const want = this.frame(this.serving)
      for (const v of this.due) if (this.frame(v) === want) this.paint(v) // others at the same position stay in step
    }
    let next: View | undefined
    for (const v of this.due) if (this.frame(v) !== s.at) next = v; else { this.paint(v); this.due.delete(v) }
    this.serving = next
    if (next) s.go(next.progress())
  }
  private paint(v: View) {
    const c = v.canvas, g = c.getContext('2d'), [w, h] = this.src.size
    if (w && c.width !== w) { c.width = w; c.height = h }
    g?.drawImage(this.src.picture, 0, 0, c.width, c.height); c.dataset.frame = String(this.src.at)
    v.shown()
  }
  add(v: View) { this.views.add(v); if (this.broken) v.fail(this.broken); else this.ask(v) }
  ask = (v: View) => { this.due.delete(v); this.due.add(v); this.wake() }
  remove(v: View) {
    this.views.delete(v); this.due.delete(v); if (this.serving === v) this.serving = undefined
    if (!this.views.size) { cancelAnimationFrame(this.raf); this.src.close(); players.delete(this.id) }
  }
}
const players = new Map<ClipId, Player>()

export function watch(id: ClipId, view: View) {
  let p = players.get(id)
  if (!p) players.set(id, (p = new Player(id)))
  const player = p
  player.add(view)
  return { ask: () => player.ask(view), stop: () => player.remove(view) }
}
