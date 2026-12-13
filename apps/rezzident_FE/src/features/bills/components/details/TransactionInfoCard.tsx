import { formatBillDate, formatBillTime } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'

export interface TransactionInfoCardProps {
  bill: ResidentBill
  onCopyTransactionId: (transactionId: string) => void
}

export function TransactionInfoCard({
  bill,
  onCopyTransactionId,
}: TransactionInfoCardProps): ReactNode {
  const transactionId = bill.transactionId ?? '—'
  const paymentMethod = bill.paymentMethod ?? 'Bank Transfer'
  const paidDate = formatBillDate(bill.paidAt ?? bill.initiationDate)
  const paidTime = bill.paidAt ? formatBillTime(bill.paidAt) : '—'

  return (
    <section
      aria-labelledby="transaction-info-heading"
      className="bg-offWhite flex w-full flex-col rounded-2xl p-5"
    >
      <h2
        id="transaction-info-heading"
        className="font-dmsans text-actionDark text-[16px] leading-6 font-bold"
      >
        Transaction information
      </h2>

      <dl className="mt-4 flex flex-col gap-3.5">
        <div className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5">
          <dt className="text-slateGray shrink-0">Payment Status:</dt>
          <dd className="text-successGreen text-right font-semibold">Successful</dd>
        </div>

        <div className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5">
          <dt className="text-slateGray shrink-0">Transaction ID:</dt>
          <dd className="text-actionDark flex min-w-0 items-center justify-end gap-1.5 font-medium">
            <span className="truncate">{transactionId}</span>
            {bill.transactionId && (
              <button
                type="button"
                onClick={() => onCopyTransactionId(transactionId)}
                aria-label="Copy transaction ID"
                className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  content_copy
                </span>
              </button>
            )}
          </dd>
        </div>

        <div className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5">
          <dt className="text-slateGray shrink-0">Payment Method:</dt>
          <dd className="text-actionDark text-right font-medium">{paymentMethod}</dd>
        </div>

        <div className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5">
          <dt className="text-slateGray shrink-0">Date:</dt>
          <dd className="text-actionDark text-right font-medium">{paidDate}</dd>
        </div>

        <div className="font-dmsans flex items-center justify-between gap-4 text-[14px] leading-5">
          <dt className="text-slateGray shrink-0">Time:</dt>
          <dd className="text-actionDark text-right font-medium">{paidTime}</dd>
        </div>
      </dl>
    </section>
  )
}
