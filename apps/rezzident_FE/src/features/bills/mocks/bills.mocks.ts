import type { BillsListState, ResidentBill } from '../types/bills.types'

/**
 * Deterministic reference date ("today") for mock date-preset filtering.
 * Avoids calling Date.now() at module load while keeping "Today" and "Last 7 days"
 * consistent with the Figma mock bill dates.
 */
export const MOCK_BILLS_REFERENCE_DATE = '2026-07-20'

export const MOCK_BILLS: ResidentBill[] = [
  {
    id: 'bill-1',
    estateId: 'estate-1',
    name: 'Estate Security Fee',
    amount: 12500,
    status: 'overdue',
    initiationDate: '2026-07-15',
    dueDate: '2026-07-15',
    graceDurationDays: 3,
    overdueDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-2',
    estateId: 'estate-1',
    name: 'Estate Maintenance Fee',
    amount: 1500,
    status: 'new',
    initiationDate: '2026-07-15',
    dueDate: '2026-07-25',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-3',
    estateId: 'estate-1',
    name: 'Service Charge',
    amount: 45000,
    status: 'paid',
    initiationDate: '2026-04-13',
    dueDate: '2026-04-20',
    graceDurationDays: 3,
    paidAt: '2026-04-13T14:22:00Z',
    transactionId: 'TXN-1762324973037',
    paymentMethod: 'Bank Transfer',
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-4',
    estateId: 'estate-1',
    name: 'Service Charge',
    amount: 45000,
    status: 'due',
    initiationDate: '2026-04-13',
    dueDate: '2026-04-20',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-5',
    estateId: 'estate-1',
    name: 'Estate Security Fee',
    amount: 12500,
    status: 'new',
    initiationDate: '2026-07-15',
    dueDate: '2026-07-28',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-6',
    estateId: 'estate-1',
    name: 'Service Charge',
    amount: 45000,
    status: 'new',
    initiationDate: '2026-07-18',
    dueDate: '2026-07-30',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-7',
    estateId: 'estate-1',
    name: 'Waste Disposal Levy',
    amount: 5000,
    status: 'new',
    initiationDate: '2026-07-19',
    dueDate: '2026-07-31',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-8',
    estateId: 'estate-1',
    name: 'Water Supply Fee',
    amount: 8500,
    status: 'new',
    initiationDate: '2026-07-20',
    dueDate: '2026-08-01',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-9',
    estateId: 'estate-1',
    name: 'Estate Maintenance Fee',
    amount: 1500,
    status: 'overdue',
    initiationDate: '2026-07-15',
    dueDate: '2026-07-15',
    graceDurationDays: 3,
    overdueDays: 9,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-10',
    estateId: 'estate-1',
    name: 'Estate Security Fee',
    amount: 12500,
    status: 'due',
    initiationDate: '2026-07-15',
    dueDate: '2026-07-22',
    graceDurationDays: 3,
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-11',
    estateId: 'estate-1',
    name: 'Resident Association Fee',
    amount: 30000,
    status: 'paid',
    initiationDate: '2026-04-15',
    dueDate: '2026-04-22',
    graceDurationDays: 3,
    paidAt: '2026-04-15T10:15:00Z',
    transactionId: 'TXN-1762324973041',
    paymentMethod: 'Bank Transfer',
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-12',
    estateId: 'estate-1',
    name: 'Maintenance Fee',
    amount: 25000,
    status: 'paid',
    initiationDate: '2026-04-20',
    dueDate: '2026-04-27',
    graceDurationDays: 3,
    paidAt: '2026-04-20T16:40:00Z',
    transactionId: 'TXN-1762324973055',
    paymentMethod: 'Card',
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
  {
    id: 'bill-13',
    estateId: 'estate-1',
    name: 'Subscription Fee',
    amount: 10000,
    status: 'paid',
    initiationDate: '2026-04-22',
    dueDate: '2026-04-29',
    graceDurationDays: 3,
    paidAt: '2026-04-22T09:05:00Z',
    transactionId: 'TXN-1762324973068',
    paymentMethod: 'Bank Transfer',
    estateName: 'Lekki Gardens Phase 2',
    unit: 'Block C, Unit 12',
  },
]

/** Preview switch: 'populated' (default) or 'empty' (no bills). */
export let ACTIVE_BILLS_STATE: BillsListState = 'populated'

/** true = getBills rejects so the error state with Retry renders. */
export let MOCK_BILLS_ERROR = false

export function setActiveBillsState(state: BillsListState): void {
  ACTIVE_BILLS_STATE = state
}

export function setMockBillsError(hasError: boolean): void {
  MOCK_BILLS_ERROR = hasError
}

export function resetBillsMocks(): void {
  ACTIVE_BILLS_STATE = 'populated'
  MOCK_BILLS_ERROR = false
}
