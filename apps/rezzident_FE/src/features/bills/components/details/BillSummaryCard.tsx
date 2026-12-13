import { formatBillAmount } from '../../utils/formatBillAmount'
import { formatBillDate, formatBillTime } from '../../utils/formatBillDate'
import { BillStatusBadge } from '../home/BillStatusBadge'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'

export interface BillSummaryCardProps {
  bill: ResidentBill
}

export function BillSummaryCard({ bill }: BillSummaryCardProps): ReactNode {
  const formattedAmount = formatBillAmount(bill.amount)
  const displayDate =
    bill.status === 'paid' && bill.paidAt
      ? formatBillDate(bill.paidAt)
      : formatBillDate(bill.initiationDate)
  const paidTime = bill.status === 'paid' && bill.paidAt ? formatBillTime(bill.paidAt) : null
  const overdueLabel =
    bill.status === 'overdue' && bill.overdueDays !== undefined && bill.overdueDays > 0
      ? `${bill.overdueDays} ${bill.overdueDays === 1 ? 'Day' : 'Days'}`
      : null

  return (
    <section aria-label="Bill summary" className="bg-offWhite flex w-full flex-col rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-dmsans text-actionDark text-[16px] leading-6 font-semibold">
          {bill.name}
        </h2>
        <BillStatusBadge status={bill.status} />
      </div>

      <p className="font-dmsans text-actionDark mt-1.5 text-[15px] leading-5 font-bold">
        {formattedAmount}
      </p>

      <div className="font-dmsans mt-2 flex items-center gap-2.5 text-[14px] leading-5">
        <span className="text-slateGray">{displayDate}</span>
        {bill.status === 'due' && (
          <span className="text-warningGold font-medium">Grace Period</span>
        )}
        {overdueLabel && <span className="text-errorRed font-medium">{overdueLabel}</span>}
        {paidTime && (
          <>
            <span className="text-mutedOlive" aria-hidden="true">
              |
            </span>
            <span className="text-slateGray">{paidTime}</span>
          </>
        )}
      </div>
    </section>
  )
}
