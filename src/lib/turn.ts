import { length } from '../data/media'
import type { TurnClip } from '../data/products'
import { reducedMotion, Signal } from './signal'

const wrap = (v: number) => ((v % 1) + 1) % 1, clamp = (v: number) => Math.min(1, Math.max(0, v))

/** Where a product is turned to. Shared by its card, the customizer and the drawer, so they always agree. */
export class Turn {
  at: Signal
  auto = new Signal(0)
  private clip: TurnClip
  private total: number
  private raf = 0
  private watching = 0
  constructor(clip: TurnClip) { this.clip = clip; this.total = length(clip.cut); this.at = new Signal(clip.start / this.total) }
  frame = (v = this.at.value) => { const f = Math.round(v * this.total); return this.clip.loop ? f % this.total : Math.min(this.total - 1, f) }
  /** last position: a loop meets its start, a one-way clip stops on its final frame */
  private put = (v: number) => this.at.set(this.clip.loop ? wrap(v) : clamp(v))
  halt = () => { cancelAnimationFrame(this.raf); this.raf = 0; this.auto.set(0) }
  drag = (v: number) => { this.halt(); this.put(v) }
  goTo = (f: number) => {
    const to = f / this.total, d = to - this.at.value
    this.glide(this.clip.loop && !this.clip.splice ? wrap(d + 0.5) - 0.5 : d)
  }
  nudge = (d: number) => this.glide(this.clip.loop ? d : clamp(this.at.value + d) - this.at.value, 0.3)
  private glide(d: number, k = 0.16) {
    this.halt()
    const end = this.at.value + d
    if (reducedMotion()) return this.put(end)
    const step = () => { d *= 1 - k; if (Math.abs(d) < 0.001) { this.raf = 0; this.put(end) } else { this.put(end - d); this.raf = requestAnimationFrame(step) } }
    this.raf = requestAnimationFrame(step)
  }
  setAuto = (on: boolean) => {
    this.halt(); if (!on) return
    this.auto.set(1)
    const { loop, splice } = this.clip, end = splice ? splice / this.total : 1, swing = !loop || !!splice
    let then = 0, dir = this.at.value > 0.98 && !loop ? -1 : 1
    const step = (t: number) => {
      if (then && this.watching) {
        const was = this.at.value, v = was + (dir * Math.min(t - then, 60) * 24) / 1000 / this.total
        // Clips that aren't a clean circle swing back at their ends.
        if (swing && dir < 0 && v <= 0) { dir = 1; this.at.set(0) }
        else if (swing && dir > 0 && was < end && v >= end) { dir = -1; this.at.set(loop ? end : 1) }
        else this.put(v)
      }
      then = t; this.raf = requestAnimationFrame(step)
    }
    this.raf = requestAnimationFrame(step)
  }
  /** Auto-orbit only advances while some view of it is on screen. */
  see = (el: Element) => {
    let on = false
    const set = (v: boolean) => { if (v !== on) { on = v; this.watching += v ? 1 : -1 } }
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting)); io.observe(el)
    return () => { io.disconnect(); set(false); if (!this.watching) this.halt() }
  }
}
const turns = new Map<TurnClip, Turn>()
export const turnOf = (c: TurnClip) => { let t = turns.get(c); if (!t) turns.set(c, (t = new Turn(c))); return t }
