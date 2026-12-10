import { useQuery } from '@tanstack/react-query'
import { billsKeys } from '../api/billsKeys'
import { getBills } from '../api/billsQueries'
import type { BillFilterState, BillsListResult } from '../types/bills.types'

export interface UseBillsReturn {
  data: BillsListResult | undefined
  isLoading: boolean
  isError: boolean
  refetch: () => Promise<unknown>
}

export function useBills(filters: BillFilterState): UseBillsReturn {
  const query = useQuery({
    queryKey: billsKeys.list(filters),
    queryFn: () => getBills(filters),
  })

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  }
}
