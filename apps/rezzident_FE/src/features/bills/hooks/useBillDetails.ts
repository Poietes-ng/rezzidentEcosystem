import { useQuery } from '@tanstack/react-query'
import { billsKeys } from '../api/billsKeys'
import { getBillById } from '../api/billsQueries'
import type { ResidentBill } from '../types/bills.types'

export interface UseBillDetailsReturn {
  data: ResidentBill | null | undefined
  isLoading: boolean
  isError: boolean
  notFound: boolean
  refetch: () => Promise<unknown>
}

export function useBillDetails(billId: string): UseBillDetailsReturn {
  const query = useQuery({
    queryKey: billsKeys.detail(billId),
    queryFn: () => getBillById(billId),
    enabled: Boolean(billId),
  })

  const notFound = !query.isLoading && !query.isError && query.data === null

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    notFound,
    refetch: query.refetch,
  }
}
