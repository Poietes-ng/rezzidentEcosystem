import {
  ACTIVE_BILLS_STATE,
  MOCK_BILLS_REFERENCE_DATE,
  MOCK_EMAIL_UNVERIFIED,
  MOCK_REPORT_DOWNLOAD_ERROR,
  MOCK_REPORT_EMAIL_ERROR,
  MOCK_REPORT_GENERATE_ERROR,
} from '../mocks/bills.mocks'
import { formatPickerDate } from '../utils/formatBillDate'
import { readBillsStore } from './billsStore'
import type {
  DatePreset,
  GeneratedBillReport,
  GenerateReportParams,
  ResidentBill,
} from '../types/bills.types'

const DEFAULT_REPORT_DELAY_MS = 600
let reportDelayMs = DEFAULT_REPORT_DELAY_MS
let reportSequence = 100

export function setBillsReportDelayMs(ms: number): void {
  reportDelayMs = ms
}

export function resetBillsReportDelayMs(): void {
  reportDelayMs = DEFAULT_REPORT_DELAY_MS
}

function wait(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function parseIsoDayUtc(isoDate: string): number {
  const timestamp = Date.parse(`${isoDate}T00:00:00Z`)
  return Number.isNaN(timestamp) ? 0 : timestamp
}

function matchesReportDate(
  bill: ResidentBill,
  datePreset: DatePreset,
  from?: string,
  to?: string,
): boolean {
  const billTime = parseIsoDayUtc(bill.initiationDate)
  const refTime = parseIsoDayUtc(MOCK_BILLS_REFERENCE_DATE)
  const dayMs = 86_400_000

  if (datePreset === 'today') return billTime === refTime
  if (datePreset === 'last-7-days') return billTime >= refTime - 7 * dayMs && billTime <= refTime
  if (datePreset === 'last-30-days') return billTime >= refTime - 30 * dayMs && billTime <= refTime

  const fromTime = from ? parseIsoDayUtc(from) : null
  const toTime = to ? parseIsoDayUtc(to) : null
  if (fromTime && billTime < fromTime) return false
  if (toTime && billTime > toTime) return false
  return true
}

function formatReportDateRange(params: GenerateReportParams): string {
  const refTime = parseIsoDayUtc(MOCK_BILLS_REFERENCE_DATE)
  const dayMs = 86_400_000
  const toIso = (ms: number): string => new Date(ms).toISOString().slice(0, 10)

  if (params.datePreset === 'today') {
    return formatPickerDate(MOCK_BILLS_REFERENCE_DATE)
  }
  if (params.datePreset === 'last-7-days') {
    return `${formatPickerDate(toIso(refTime - 7 * dayMs))} – ${formatPickerDate(MOCK_BILLS_REFERENCE_DATE)}`
  }
  if (params.datePreset === 'last-30-days') {
    return `${formatPickerDate(toIso(refTime - 30 * dayMs))} – ${formatPickerDate(MOCK_BILLS_REFERENCE_DATE)}`
  }
  if (params.from && params.to) {
    return `${formatPickerDate(params.from)} – ${formatPickerDate(params.to)}`
  }
  return formatPickerDate(MOCK_BILLS_REFERENCE_DATE)
}

export function isReportEmailUnverified(): boolean {
  return MOCK_EMAIL_UNVERIFIED
}

export function countMatchingBillsForReport(params: GenerateReportParams): number {
  if (ACTIVE_BILLS_STATE === 'empty') return 0
  if (params.datePreset === 'custom' && (!params.from || !params.to)) return 0
  if (params.datePreset === 'custom' && params.from && params.to && params.from > params.to) {
    return 0
  }

  return readBillsStore().filter((bill) => {
    if (params.category !== 'all' && bill.status !== params.category) return false
    return matchesReportDate(bill, params.datePreset, params.from, params.to)
  }).length
}

export async function generateBillReport(
  params: GenerateReportParams,
): Promise<GeneratedBillReport> {
  await wait(reportDelayMs)

  if (MOCK_REPORT_GENERATE_ERROR) {
    throw new Error('Report generation failed')
  }

  const billCount = countMatchingBillsForReport(params)
  reportSequence += 1
  const fileSizeKb = Math.max(128, 220 + billCount * 7)

  return {
    id: `rpt-${reportSequence}`,
    category: params.category,
    dateRangeLabel: formatReportDateRange(params),
    fileSizeLabel: `${fileSizeKb} KB`,
    billCount,
    generatedAt: new Date().toISOString(),
  }
}

export async function downloadBillReport(reportId: string): Promise<{ reportId: string }> {
  await wait(reportDelayMs)

  if (MOCK_REPORT_DOWNLOAD_ERROR || !reportId) {
    throw new Error('Download failed')
  }

  return { reportId }
}

export async function sendBillReportEmail(reportId: string): Promise<{ reportId: string }> {
  await wait(reportDelayMs)

  if (MOCK_REPORT_EMAIL_ERROR || !reportId) {
    throw new Error('Email delivery failed')
  }

  return { reportId }
}
