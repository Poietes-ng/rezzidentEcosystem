import {
  ACTIVE_BILLS_STATE,
  MOCK_BILLS_ERROR,
  MOCK_BILLS_REFERENCE_DATE,
} from '../mocks/bills.mocks'
import { MAX_BILL_AMOUNT } from '../types/bills.types'
import { readBillsStore } from './billsStore'
import type {
  BillFilterState,
  BillsListResult,
  DatePreset,
  ResidentBill,
} from '../types/bills.types'

const DEFAULT_DELAY_MS = 600
let queryDelayMs = DEFAULT_DELAY_MS

export function setBillsQueryDelayMs(ms: number): void {
  queryDelayMs = ms
}

export function resetBillsQueryDelayMs(): void {
  queryDelayMs = DEFAULT_DELAY_MS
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

function matchesDateFilter(
  bill: ResidentBill,
  datePreset?: DatePreset,
  from?: string,
  to?: string,
): boolean {
  if (!datePreset) return true

  const billTime = parseIsoDayUtc(bill.initiationDate)
  const refTime = parseIsoDayUtc(MOCK_BILLS_REFERENCE_DATE)
  const dayMs = 86_400_000

  if (datePreset === 'today') {
    return billTime === refTime
  }
  if (datePreset === 'last-7-days') {
    return billTime >= refTime - 7 * dayMs && billTime <= refTime
  }
  if (datePreset === 'last-30-days') {
    return billTime >= refTime - 30 * dayMs && billTime <= refTime
  }

  // Custom range
  const fromTime = from ? parseIsoDayUtc(from) : null
  const toTime = to ? parseIsoDayUtc(to) : null
  if (fromTime && billTime < fromTime) return false
  if (toTime && billTime > toTime) return false
  return true
}

export async function getBills(filters: BillFilterState): Promise<BillsListResult> {
  await wait(queryDelayMs)

  if (MOCK_BILLS_ERROR) {
    throw new Error('Failed to fetch bills')
  }

  if (ACTIVE_BILLS_STATE === 'empty') {
    return { bills: [], newCount: 0, totalCount: 0 }
  }

  const allBills = readBillsStore()
  const newCount = allBills.filter((bill) => bill.status === 'new').length
  const searchTerm = filters.q.trim().toLowerCase()
  const maxAmount = filters.maxAmount ?? MAX_BILL_AMOUNT

  const filtered = allBills.filter((bill) => {
    if (filters.tab !== 'all' && bill.status !== filters.tab) return false
    if (searchTerm && !bill.name.toLowerCase().includes(searchTerm)) return false
    if (!matchesDateFilter(bill, filters.datePreset, filters.from, filters.to)) return false
    if (bill.amount > maxAmount) return false
    return true
  })

  return {
    bills: filtered,
    newCount,
    totalCount: allBills.length,
  }
}
