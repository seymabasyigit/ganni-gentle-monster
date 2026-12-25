import { useEffect, useRef, type ReactNode } from 'react'
/** Side sheet on native <dialog>: focus trap, Esc and focus return come from the browser. */
export function Sheet({ open, onClose, labelledBy, className = '', children }: { open: boolean; onClose: () => void; labelledBy: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close() }, [open])
  return (
    <dialog ref={ref} aria-labelledby={labelledBy} className={`sheet ${className}`} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      {children}
    </dialog>
  )
}
export const CloseButton = ({ onClose, label = 'Close' }: { onClose: () => void; label?: string }) => (
  <button type="button" onClick={onClose} aria-label={label} className="m-2 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white pl-3.5 pr-5 text-sm font-medium shadow-[0_0_0_1px_rgb(17_17_17/0.18)] hover:bg-ink hover:text-white">
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" /></svg>Close
  </button>
)
