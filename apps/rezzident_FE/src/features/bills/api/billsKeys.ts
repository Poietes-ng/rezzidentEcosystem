import type { BillFilterState } from '../types/bills.types'

export const billsKeys = {
  all: ['bills'] as const,
  lists: () => [...billsKeys.all, 'list'] as const,
  list: (filters: BillFilterState) => [...billsKeys.lists(), filters] as const,
  details: () => [...billsKeys.all, 'detail'] as const,
  detail: (billId: string) => [...billsKeys.details(), billId] as const,
}
