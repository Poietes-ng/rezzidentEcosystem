import type { ReactNode } from 'react'

export type ReportLoadingMode = 'generating' | 'downloading' | 'sending-email'

export interface ReportLoadingOverlayProps {
  mode: ReportLoadingMode | null
}

const LOADING_MESSAGES: Record<ReportLoadingMode, string> = {
  generating: 'Generating Report, Please hold on for a moment.',
  downloading: 'Processing Download.',
  'sending-email': 'Sending to email.',
}

export function ReportLoadingOverlay({ mode }: ReportLoadingOverlayProps): ReactNode {
  if (!mode) return null

  const message = LOADING_MESSAGES[mode]

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={message}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/55 px-8 text-center"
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

      <p className="font-dmsans mt-4 max-w-[260px] text-[14px] leading-5 font-medium text-white">
        {message}
      </p>
    </div>
  )
}
