import type { Bill } from '@rezzident/shared-types'

export type BillStatus = 'new' | 'due' | 'overdue' | 'paid'

export type BillTab = 'all' | BillStatus

export type DatePreset = 'today' | 'last-7-days' | 'last-30-days' | 'custom'

export type BillsListState = 'populated' | 'empty'

export const MAX_BILL_AMOUNT = 10_000_000

export interface ResidentBill extends Omit<Bill, 'status'> {
  name: string
  status: BillStatus
  initiationDate: string
  graceDurationDays: number
  overdueDays?: number
  paidAt?: string
  transactionId?: string
  paymentMethod?: string
  estateName: string
  unit: string
}

export interface BillFilterState {
  tab: BillTab
  q: string
  datePreset?: DatePreset
  from?: string
  to?: string
  maxAmount?: number
}

export interface BillsSearchParams {
  tab?: BillTab
  q?: string
  datePreset?: DatePreset
  from?: string
  to?: string
  maxAmount?: number
}

export interface BillsListResult {
  bills: ResidentBill[]
  newCount: number
  totalCount: number
}
