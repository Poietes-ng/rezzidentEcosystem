import { useCallback, useState } from 'react'
import type { ToastVariant } from '#/shared/components/ui'

export interface UseBillsToastReturn {
  open: boolean
  message: string
  variant: ToastVariant
  resetKey: number
  show: (message: string, variant?: ToastVariant) => void
  close: () => void
}

export function useBillsToast(): UseBillsToastReturn {
  const [open, setOpen] = useState<boolean>(false)
  const [message, setMessage] = useState<string>('')
  const [variant, setVariant] = useState<ToastVariant>('success')
  const [resetKey, setResetKey] = useState<number>(0)

  const show = useCallback((msg: string, nextVariant: ToastVariant = 'success'): void => {
    setMessage(msg)
    setVariant(nextVariant)
    setOpen(true)
    setResetKey((prev) => prev + 1)
  }, [])

  const close = useCallback((): void => {
    setOpen(false)
  }, [])

  return { open, message, variant, resetKey, show, close }
}
