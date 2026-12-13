import { copyTextToClipboard } from './copyText'
import type { GeneratedBillReport, ReportCategory } from '../types/bills.types'

export type ShareReportResult = 'shared' | 'copied' | 'aborted' | 'failed'

export const REPORT_CATEGORY_LABELS: Record<ReportCategory, string> = {
  all: 'All Bills',
  new: 'New Bills',
  due: 'Due Bills',
  overdue: 'Overdue Bills',
  paid: 'Paid Bills',
}

export function formatReportSummary(report: GeneratedBillReport): string {
  const label = REPORT_CATEGORY_LABELS[report.category]
  return [
    'Rezzident Bill Report',
    `Category: ${label}`,
    `Period: ${report.dateRangeLabel}`,
    `Bills Included: ${report.billCount}`,
    `Size: ${report.fileSizeLabel}`,
  ].join('\n')
}

export function triggerReportFileDownload(report: GeneratedBillReport): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return false
  }
  try {
    const content = formatReportSummary(report)
    const blob = new Blob([content], { type: 'application/pdf' })
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = `rezzident-${report.category}-bills-report.pdf`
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

export async function shareReportDocument(report: GeneratedBillReport): Promise<ShareReportResult> {
  const text = formatReportSummary(report)
  const title = `${REPORT_CATEGORY_LABELS[report.category]} Report`

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text })
      return 'shared'
    } catch (error) {
      if (
        (error instanceof DOMException && error.name === 'AbortError') ||
        (typeof error === 'object' &&
          error !== null &&
          'name' in error &&
          (error as { name?: string }).name === 'AbortError')
      ) {
        return 'aborted'
      }
    }
  }

  const copied = await copyTextToClipboard(text)
  return copied ? 'copied' : 'failed'
}
