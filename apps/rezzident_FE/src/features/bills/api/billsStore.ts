import { MOCK_BILLS } from '../mocks/bills.mocks'
import type { ResidentBill } from '../types/bills.types'

let billsStore: ResidentBill[] | null = null

function ensureStore(): ResidentBill[] {
  if (!billsStore) {
    billsStore = MOCK_BILLS.map((bill) => ({ ...bill }))
  }
  return billsStore
}

export function readBillsStore(): ResidentBill[] {
  return ensureStore().map((bill) => ({ ...bill }))
}

export function getBillFromStore(billId: string): ResidentBill | null {
  const found = ensureStore().find((bill) => bill.id === billId)
  return found ? { ...found } : null
}

export function updateBillInStore(
  billId: string,
  updater: (bill: ResidentBill) => ResidentBill,
): ResidentBill | null {
  const store = ensureStore()
  const index = store.findIndex((bill) => bill.id === billId)
  if (index === -1) return null
  const updated = updater({ ...store[index] })
  store[index] = updated
  return { ...updated }
}

export function setBillsStore(nextBills: ResidentBill[]): void {
  billsStore = nextBills.map((bill) => ({ ...bill }))
}

export function resetBillsStore(): void {
  billsStore = null
}
