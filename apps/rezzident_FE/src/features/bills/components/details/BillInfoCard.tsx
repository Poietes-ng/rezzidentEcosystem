import { formatBillDate } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'

export interface BillInfoCardProps {
  bill: ResidentBill
}

export function BillInfoCard({ bill }: BillInfoCardProps): ReactNode {
  const graceLabel = `${bill.graceDurationDays} ${bill.graceDurationDays === 1 ? 'Day' : 'Days'}`

  const rows = [
    { label: 'Bill Name:', value: bill.name },
    { label: 'Initiation Date:', value: formatBillDate(bill.initiationDate) },
    { label: 'Due Date:', value: formatBillDate(bill.dueDate) },
    { label: 'Grace Duration:', value: graceLabel },
  ]

  return (
    <section
      aria-labelledby="bill-info-heading"
      className="bg-offWhite flex w-full flex-col rounded-2xl p-5"
    >
      <h2
        id="bill-info-heading"
        className="font-dmsans text-actionDark text-[16px] leading-6 font-bold"
      >
        Bill information
      </h2>

      <dl className="mt-4 flex flex-col gap-3.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5"
          >
            <dt className="text-slateGray shrink-0">{row.label}</dt>
            <dd className="text-actionDark text-right font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
