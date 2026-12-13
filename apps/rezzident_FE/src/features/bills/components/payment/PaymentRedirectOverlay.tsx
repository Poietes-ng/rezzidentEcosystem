import type { ReactNode } from 'react'

export interface PaymentRedirectOverlayProps {
  open: boolean
}

export function PaymentRedirectOverlay({ open }: PaymentRedirectOverlayProps): ReactNode {
  if (!open) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Redirecting to Paystack"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/55 px-6"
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

      <p className="font-dmsans mt-4 text-[14px] leading-5 font-medium text-white">
        Redirecting to Paystack
      </p>
    </div>
  )
}
