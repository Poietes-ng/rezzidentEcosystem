import { useNavigate } from '@tanstack/react-router'
import { useCallback, useRef, useState } from 'react'
import { downloadBillReceipt, shareBillReceipt } from '../utils/receiptActions'
import { usePayBill } from './usePayBill'
import type { ResidentBill } from '../types/bills.types'
import type { ToastVariant } from '#/shared/components/ui'

export type BillPaymentStage = 'idle' | 'redirecting' | 'success' | 'receipt' | 'sharing-receipt'

export type BillPaymentView = 'details' | 'success' | 'receipt'

const DEFAULT_SHARE_DELAY_MS = 250
let shareOverlayDelayMs = DEFAULT_SHARE_DELAY_MS

export function setShareOverlayDelayMs(ms: number): void {
  shareOverlayDelayMs = ms
}

export function resetShareOverlayDelayMs(): void {
  shareOverlayDelayMs = DEFAULT_SHARE_DELAY_MS
}

function wait(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export interface UseBillPaymentFlowParams {
  bill: ResidentBill | null | undefined
  showToast: (message: string, variant: ToastVariant) => void
}

export interface UseBillPaymentFlowReturn {
  stage: BillPaymentStage
  activeView: BillPaymentView
  receiptBill: ResidentBill | null
  isPaying: boolean
  handlePay: () => void
  handleViewReceipt: () => void
  handleCloseReceipt: () => void
  handleDone: () => void
  handleShareReceipt: () => void
  handleDownloadReceipt: () => void
}

export function useBillPaymentFlow({
  bill,
  showToast,
}: UseBillPaymentFlowParams): UseBillPaymentFlowReturn {
  const navigate = useNavigate()
  const { pay, isPending } = usePayBill()
  const [stage, setStage] = useState<BillPaymentStage>('idle')
  const [paidBill, setPaidBill] = useState<ResidentBill | null>(null)
  const [shareOriginView, setShareOriginView] = useState<BillPaymentView>('details')
  const returnStageRef = useRef<'idle' | 'success' | 'receipt'>('idle')
  const isSharingRef = useRef<boolean>(false)

  const receiptBill = paidBill ?? bill ?? null
  const activeView: BillPaymentView =
    stage === 'receipt'
      ? 'receipt'
      : stage === 'success'
        ? 'success'
        : stage === 'sharing-receipt'
          ? shareOriginView
          : 'details'

  const handlePay = useCallback((): void => {
    if (!bill || bill.status === 'paid' || isPending || stage === 'redirecting') return
    setStage('redirecting')

    void pay(bill.id)
      .then((updated) => {
        if (!updated) {
          setStage('idle')
          return
        }
        setPaidBill(updated)
        setStage('success')
      })
      .catch(() => {
        setStage('idle')
        showToast('Payment failed. Please try again.', 'error')
      })
  }, [bill, isPending, pay, showToast, stage])

  const handleViewReceipt = useCallback((): void => {
    returnStageRef.current = stage === 'success' ? 'success' : 'idle'
    setStage('receipt')
  }, [stage])

  const handleCloseReceipt = useCallback((): void => {
    setStage(returnStageRef.current === 'success' ? 'success' : 'idle')
  }, [])

  const handleDone = useCallback((): void => {
    void navigate({ to: '/bills' })
  }, [navigate])

  const handleShareReceipt = useCallback((): void => {
    const targetBill = paidBill ?? bill
    if (!targetBill || isSharingRef.current) return
    isSharingRef.current = true
    const prevStage = stage === 'receipt' ? 'receipt' : 'idle'
    setShareOriginView(stage === 'receipt' ? 'receipt' : 'details')
    setStage('sharing-receipt')

    void (async () => {
      try {
        await wait(shareOverlayDelayMs)
        const result = await shareBillReceipt(targetBill)
        setStage(prevStage)
        if (result === 'shared') {
          showToast('Receipt shared', 'success')
        } else if (result === 'copied') {
          showToast('Receipt link copied', 'success')
        } else if (result === 'failed') {
          showToast('Share failed', 'error')
        }
      } finally {
        isSharingRef.current = false
      }
    })()
  }, [bill, paidBill, showToast, stage])

  const handleDownloadReceipt = useCallback((): void => {
    const targetBill = paidBill ?? bill
    if (!targetBill) return
    const ok = downloadBillReceipt(targetBill)
    if (ok) {
      showToast('Receipt downloaded', 'success')
    } else {
      showToast('Download failed. Please try again.', 'error')
    }
  }, [bill, paidBill, showToast])

  return {
    stage,
    activeView,
    receiptBill,
    isPaying: isPending || stage === 'redirecting',
    handlePay,
    handleViewReceipt,
    handleCloseReceipt,
    handleDone,
    handleShareReceipt,
    handleDownloadReceipt,
  }
}
