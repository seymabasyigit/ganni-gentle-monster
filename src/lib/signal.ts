import { useRef, useSyncExternalStore } from 'react'
/** Tiny observable for per-frame values (angle, scroll progress) that must not re-render the tree. */
export class Signal {
  private subs = new Set<() => void>()
  value: number
  constructor(v = 0) { this.value = v }
  set = (v: number) => { if (v !== this.value) { this.value = v; this.subs.forEach((f) => f()) } }
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f) } }
}
export function useSignal(initial = 0) {
  const r = useRef<Signal | null>(null)
  if (!r.current) r.current = new Signal(initial)
  return r.current
}
/** Re-render only when `select(value)` changes. */
export const useSelected = <T extends string | number>(s: Signal, select: (v: number) => T) =>
  useSyncExternalStore(s.subscribe, () => select(s.value))

/* ---------- motion preference: follows the device until the visitor chooses ---------- */
const KEY = 'gmg-motion', mq = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')
let choice: 'on' | 'off' | null = null
try { const v = localStorage.getItem(KEY); if (v === 'on' || v === 'off') choice = v } catch { /* storage blocked */ }
const watchers = new Set<() => void>()
export const reducedMotion = () => (choice ? choice === 'off' : !!mq?.matches)
const publish = () => { document.documentElement.dataset.motion = reducedMotion() ? 'off' : 'on'; watchers.forEach((f) => f()) }
export function setMotion(on: boolean) { choice = on ? 'on' : 'off'; try { localStorage.setItem(KEY, choice) } catch { /* lasts for this visit */ } publish() }
mq?.addEventListener('change', publish)
if (typeof document !== 'undefined') publish()
export const useReducedMotion = () => useSyncExternalStore((f) => { watchers.add(f); return () => { watchers.delete(f) } }, reducedMotion)
