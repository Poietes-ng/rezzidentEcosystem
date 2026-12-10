import { formatBillAmount } from '../../utils/formatBillAmount'
import { formatBillDate } from '../../utils/formatBillDate'
import { BillStatusBadge } from './BillStatusBadge'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'
import { Button } from '#/shared/components/ui'

export interface BillCardProps {
  bill: ResidentBill
  onSelectBill?: (billId: string) => void
}

function getCtaLabel(bill: ResidentBill): string {
  if (bill.status === 'overdue') {
    return `Pay ${formatBillAmount(bill.amount)} Now`
  }
  if (bill.status === 'paid') {
    return 'View'
  }
  return 'View & Pay'
}

export function BillCard({ bill, onSelectBill }: BillCardProps): ReactNode {
  const formattedAmount = formatBillAmount(bill.amount)
  const formattedDate = formatBillDate(bill.initiationDate)
  const ctaLabel = getCtaLabel(bill)
  const overdueLabel =
    bill.status === 'overdue' && bill.overdueDays !== undefined && bill.overdueDays > 0
      ? `${bill.overdueDays} ${bill.overdueDays === 1 ? 'Day' : 'Days'}`
      : null

  return (
    <article className="bg-offWhite flex w-full flex-col rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-dmsans text-actionDark text-[16px] leading-6 font-semibold">
          {bill.name}
        </h2>
        <BillStatusBadge status={bill.status} />
      </div>

      <p className="font-dmsans text-actionDark mt-1.5 text-[15px] leading-5 font-bold">
        {formattedAmount}
      </p>

      <div className="font-dmsans mt-2 flex items-center gap-3 text-[14px] leading-5">
        <span className="text-slateGray">{formattedDate}</span>
        {overdueLabel && <span className="text-errorRed font-medium">{overdueLabel}</span>}
      </div>

      <Button
        variant="primary"
        onClick={() => onSelectBill?.(bill.id)}
        className="mt-4 w-full"
        buttonStyle={{
          height: '48px',
          minHeight: '48px',
          radius: '12px',
          fontSize: '15px',
          fontWeight: '600',
        }}
      >
        {ctaLabel}
      </Button>
    </article>
  )
}
