import { useCallback, useEffect, useState } from 'react'
import type { ToastVariant } from '#/shared/components/ui'

export interface UseToastStateOptions {
  consumeQueued?: boolean
}

export interface UseToastStateReturn {
  open: boolean
  isOpen: boolean
  message: string
  variant: ToastVariant
  resetKey: number
  show: (message: string, variant?: ToastVariant) => void
  close: () => void
  hide: () => void
}

let queuedToast: { message: string; variant: ToastVariant } | null = null

export function queuePendingToast(message: string, variant: ToastVariant = 'success'): void {
  queuedToast = { message, variant }
}

export function clearQueuedToast(): void {
  queuedToast = null
}

export function useToastState(options?: UseToastStateOptions): UseToastStateReturn {
  const [open, setOpen] = useState<boolean>(false)
  const [message, setMessage] = useState<string>('')
  const [variant, setVariant] = useState<ToastVariant>('success')
  const [resetKey, setResetKey] = useState<number>(0)

  const show = useCallback((msg: string, v: ToastVariant = 'success'): void => {
    setMessage(msg)
    setVariant(v)
    setOpen(true)
    setResetKey((prev) => prev + 1)
  }, [])

  const close = useCallback((): void => {
    setOpen(false)
  }, [])

  useEffect(() => {
    if (options?.consumeQueued && queuedToast) {
      const pending = queuedToast
      queuedToast = null
      setMessage(pending.message)
      setVariant(pending.variant)
      setOpen(true)
      setResetKey((prev) => prev + 1)
    }
  }, [options?.consumeQueued])

  return {
    open,
    isOpen: open,
    message,
    variant,
    resetKey,
    show,
    close,
    hide: close,
  }
}
