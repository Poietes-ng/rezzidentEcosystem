import { MAX_BILL_AMOUNT } from '../types/bills.types'
import type { BillsSearchParams, BillTab, DatePreset } from '../types/bills.types'

const VALID_TABS: readonly BillTab[] = ['all', 'new', 'due', 'overdue', 'paid']
const VALID_PRESETS: readonly DatePreset[] = ['today', 'last-7-days', 'last-30-days', 'custom']

function isValidTab(value: unknown): value is BillTab {
  return typeof value === 'string' && (VALID_TABS as readonly string[]).includes(value)
}

function isValidPreset(value: unknown): value is DatePreset {
  return typeof value === 'string' && (VALID_PRESETS as readonly string[]).includes(value)
}

export function validateBillsSearch(search: Record<string, unknown>): BillsSearchParams {
  const result: BillsSearchParams = {}

  if (isValidTab(search.tab)) {
    result.tab = search.tab
  }
  if (typeof search.q === 'string' && search.q.length > 0) {
    result.q = search.q
  }
  if (isValidPreset(search.datePreset)) {
    result.datePreset = search.datePreset
  }
  if (typeof search.from === 'string' && search.from.length > 0) {
    result.from = search.from
  }
  if (typeof search.to === 'string' && search.to.length > 0) {
    result.to = search.to
  }
  if (search.maxAmount !== undefined) {
    const parsed = Number(search.maxAmount)
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= MAX_BILL_AMOUNT) {
      result.maxAmount = parsed
    }
  }

  return result
}
