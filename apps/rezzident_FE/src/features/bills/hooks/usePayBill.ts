import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCallback, useRef } from 'react'
import { billsKeys } from '../api/billsKeys'
import { payBill } from '../api/billsQueries'
import type { ResidentBill } from '../types/bills.types'

export interface UsePayBillReturn {
  pay: (billId: string) => Promise<ResidentBill | null>
  isPending: boolean
}

export function usePayBill(): UsePayBillReturn {
  const queryClient = useQueryClient()
  const inFlightRef = useRef<boolean>(false)

  const mutation = useMutation({
    mutationFn: (billId: string) => payBill(billId),
    onSuccess: (updatedBill, billId) => {
      queryClient.setQueryData<ResidentBill>(billsKeys.detail(billId), updatedBill)
      void queryClient.invalidateQueries({ queryKey: billsKeys.lists() })
    },
  })

  const pay = useCallback(
    async (billId: string): Promise<ResidentBill | null> => {
      if (!billId || inFlightRef.current || mutation.isPending) {
        return null
      }
      inFlightRef.current = true
      try {
        return await mutation.mutateAsync(billId)
      } finally {
        inFlightRef.current = false
      }
    },
    [mutation],
  )

  return {
    pay,
    isPending: mutation.isPending,
  }
}
