import { colors } from '@rezzident/design-tokens'
import { formatBillAmount } from '../../utils/formatBillAmount'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'
import { Button } from '#/shared/components/ui'

export interface PaymentSuccessViewProps {
  bill: ResidentBill
  onViewReceipt: () => void
  onDone: () => void
}

const BUTTON_BASE_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

const VIEW_RECEIPT_STYLE = {
  ...BUTTON_BASE_STYLE,
  bgColor: colors.lightCream,
  borderColor: colors.stoneEdge,
}

export function PaymentSuccessView({
  bill,
  onViewReceipt,
  onDone,
}: PaymentSuccessViewProps): ReactNode {
  const formattedAmount = formatBillAmount(bill.amount)

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <div
        aria-hidden="true"
        className="bg-successGreen/15 flex h-28 w-28 items-center justify-center rounded-full"
      >
        <div className="bg-successGreen flex h-20 w-20 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-[42px] text-white">check</span>
        </div>
      </div>

      <h1 className="font-dmsans text-actionDark mt-7 text-[26px] leading-8 font-bold">
        Payment Successful
      </h1>

      <p className="font-dmsans text-warmGray mt-3 max-w-[320px] text-[14px] leading-6">
        Your payment of {formattedAmount} for {bill.name} has been successfully processed. A receipt
        has been sent to your email.
      </p>

      <div className="mt-8 grid w-full max-w-[345px] grid-cols-2 gap-3">
        <Button
          variant="secondary"
          onClick={onViewReceipt}
          className="w-full"
          buttonStyle={VIEW_RECEIPT_STYLE}
        >
          View Receipt
        </Button>
        <Button
          variant="primary"
          onClick={onDone}
          className="w-full"
          buttonStyle={BUTTON_BASE_STYLE}
        >
          Done
        </Button>
      </div>
    </main>
  )
}
