import type { ReactNode } from 'react'

export interface ShareReceiptOverlayProps {
  open: boolean
}

export function ShareReceiptOverlay({ open }: ShareReceiptOverlayProps): ReactNode {
  if (!open) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Preparing receipt"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-6"
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md">
        <span
          aria-hidden="true"
          className="border-actionYellow/35 border-t-actionYellow absolute inset-1 animate-spin rounded-full border-4 motion-reduce:animate-none"
        />
        <img
          src="/assets/logo.svg"
          alt=""
          aria-hidden="true"
          className="relative h-5 w-5 object-contain"
        />
      </div>
      <span className="sr-only">Preparing receipt</span>
    </div>
  )
}
