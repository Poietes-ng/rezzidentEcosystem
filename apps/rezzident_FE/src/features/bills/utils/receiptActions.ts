import { copyTextToClipboard } from './copyText'
import { formatBillAmount } from './formatBillAmount'
import { formatBillDate, formatBillTime } from './formatBillDate'
import type { ResidentBill } from '../types/bills.types'

export type ShareReceiptResult = 'shared' | 'copied' | 'aborted' | 'failed'

export function formatReceiptText(bill: ResidentBill): string {
  const paidDate = formatBillDate(bill.paidAt ?? bill.initiationDate)
  const paidTime = bill.paidAt ? formatBillTime(bill.paidAt) : '—'

  return [
    'Rezzident Payment Receipt',
    `Bill: ${bill.name}`,
    `Amount: ${formatBillAmount(bill.amount)}`,
    `Transaction ID: ${bill.transactionId ?? '—'}`,
    `Date: ${paidDate}`,
    `Time: ${paidTime}`,
    `Payment Method: ${bill.paymentMethod ?? 'Bank Transfer'}`,
    `Estate: ${bill.estateName}`,
    `Unit: ${bill.unit}`,
    'Status: Successful',
  ].join('\n')
}

export async function shareBillReceipt(bill: ResidentBill): Promise<ShareReceiptResult> {
  const receiptText = formatReceiptText(bill)
  const receiptTitle = `${bill.name} Receipt`

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: receiptTitle,
        text: receiptText,
      })
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'aborted'
      }
      if (
        typeof error === 'object' &&
        error !== null &&
        'name' in error &&
        (error as { name?: string }).name === 'AbortError'
      ) {
        return 'aborted'
      }
    }
  }

  const copied = await copyTextToClipboard(receiptText)
  return copied ? 'copied' : 'failed'
}

export function downloadBillReceipt(bill: ResidentBill): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return false
  }

  try {
    const content = formatReceiptText(bill)
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = `rezzident-receipt-${bill.transactionId ?? bill.id}.txt`
    link.className = 'sr-only'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(objectUrl)
    return true
  } catch {
    return false
  }
}
