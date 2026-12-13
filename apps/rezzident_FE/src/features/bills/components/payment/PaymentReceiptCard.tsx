import { colors } from '@rezzident/design-tokens'
import { formatBillAmount } from '../../utils/formatBillAmount'
import { formatBillDate, formatBillTime } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import type { ResidentBill } from '../../types/bills.types'
import { Button } from '#/shared/components/ui'

export interface PaymentReceiptCardProps {
  bill: ResidentBill
  onBack: () => void
  onShare?: () => void
  showShareAction?: boolean
}

const SHARE_BUTTON_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  bgColor: colors.actionYellow,
  hoverBgColor: colors.actionYellowHover,
  pressedBgColor: colors.actionYellowPressed,
  textColor: colors.actionDark,
  borderColor: 'transparent',
  fontSize: '15px',
  fontWeight: '600',
}

export function PaymentReceiptCard({
  bill,
  onBack,
  onShare,
  showShareAction = true,
}: PaymentReceiptCardProps): ReactNode {
  const formattedAmount = formatBillAmount(bill.amount)
  const paidDate = formatBillDate(bill.paidAt ?? bill.initiationDate)
  const paidTime = bill.paidAt ? formatBillTime(bill.paidAt) : '—'

  const rows = [
    { label: 'Transaction ID', value: bill.transactionId ?? '—' },
    { label: 'Date', value: paidDate },
    { label: 'Time', value: paidTime },
    { label: 'Payment Method', value: bill.paymentMethod ?? 'Bank Transfer' },
    { label: 'Estate', value: bill.estateName },
    { label: 'Unit', value: bill.unit },
  ]

  return (
    <div className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-black">
      <div className="relative flex min-h-dvh w-full max-w-[768px] flex-col overflow-hidden bg-black px-6 pt-3 pb-8">
        {/* Branded geometric wave backdrop using inputBg token */}
        <svg
          aria-hidden="true"
          viewBox="0 0 393 852"
          preserveAspectRatio="none"
          className="text-inputBg pointer-events-none absolute inset-0 h-full w-full"
        >
          <path d="M0 0 H120 C95 85 55 150 0 185 Z" fill="currentColor" />
          <path d="M235 0 H393 V130 C325 90 275 45 235 0 Z" fill="currentColor" />
          <path d="M0 310 C42 380 42 520 0 610 Z" fill="currentColor" />
          <path d="M393 260 C330 330 330 470 393 540 Z" fill="currentColor" />
          <path d="M165 852 C170 765 250 715 393 740 V852 Z" fill="currentColor" />
        </svg>

        <header className="relative z-10 flex h-14 w-full items-center justify-center">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="text-actionDark hover:bg-actionDark/10 focus-visible:ring-actionYellow absolute left-0 flex h-10 w-11 cursor-pointer items-center justify-start rounded-full pr-3 pl-2 transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
          </button>

          <div className="flex items-center gap-2">
            <img
              src="/assets/logo.svg"
              alt=""
              aria-hidden="true"
              className="h-6 w-6 object-contain"
            />
            <span className="font-dmsans text-[22px] leading-none font-bold tracking-tight text-white">
              rezzident
            </span>
          </div>
        </header>

        <main className="relative z-10 mt-4 flex flex-1 flex-col items-center justify-between gap-6">
          <section
            aria-label="Payment receipt"
            className="flex w-full max-w-[345px] flex-col items-center rounded-[24px] bg-white px-6 py-7 shadow-xl"
          >
            <div
              aria-hidden="true"
              className="bg-successGreen/15 flex h-20 w-20 items-center justify-center rounded-full"
            >
              <div className="bg-successGreen flex h-14 w-14 items-center justify-center rounded-full">
                <span className="material-symbols-outlined text-[30px] text-white">check</span>
              </div>
            </div>

            <p className="font-dmsans text-successGreen mt-4 text-[12px] leading-4 font-semibold tracking-wider uppercase">
              PAYMENT SUCCESSFUL
            </p>

            <h1 className="font-dmsans text-actionDark mt-2 text-[32px] leading-9 font-bold">
              {formattedAmount}
            </h1>

            <p className="font-dmsans text-warmGray mt-1.5 text-[15px] leading-5 font-medium">
              {bill.name}
            </p>

            <dl className="divide-stoneEdge/30 mt-6 flex w-full flex-col divide-y">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="font-dmsans flex items-center justify-between gap-4 py-3 text-[13px] leading-5"
                >
                  <dt className="text-slateGray shrink-0">{row.label}</dt>
                  <dd className="text-actionDark truncate text-right font-semibold">{row.value}</dd>
                </div>
              ))}
              <div className="font-dmsans flex items-center justify-between gap-4 pt-3 text-[13px] leading-5">
                <dt className="text-slateGray shrink-0">Status</dt>
                <dd className="text-successGreen text-right font-semibold">Successful</dd>
              </div>
            </dl>
          </section>

          {showShareAction && onShare && (
            <div className="w-full max-w-[345px]">
              <Button
                variant="primary"
                onClick={onShare}
                className="w-full"
                buttonStyle={SHARE_BUTTON_STYLE}
              >
                Share Receipt
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
