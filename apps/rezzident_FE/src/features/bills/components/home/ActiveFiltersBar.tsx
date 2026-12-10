import { MAX_BILL_AMOUNT } from '../../types/bills.types'
import { formatAmountRange } from '../../utils/formatBillAmount'
import { formatDatePresetLabel } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import type { DatePreset } from '../../types/bills.types'

export interface ActiveFiltersBarProps {
  datePreset?: DatePreset
  from?: string
  to?: string
  maxAmount?: number
  onClear: () => void
}

export function ActiveFiltersBar({
  datePreset,
  from,
  to,
  maxAmount,
  onClear,
}: ActiveFiltersBarProps): ReactNode {
  const hasDateFilter = Boolean(datePreset)
  const hasAmountFilter = maxAmount !== undefined && maxAmount < MAX_BILL_AMOUNT

  if (!hasDateFilter && !hasAmountFilter) {
    return null
  }

  const dateLabel = datePreset ? formatDatePresetLabel(datePreset, from, to) : null
  const amountLabel = hasAmountFilter ? formatAmountRange(maxAmount) : null

  return (
    <div
      role="status"
      aria-label="Active bill filters"
      className="font-dmsans text-actionDark flex w-full flex-wrap items-center justify-end gap-x-2.5 gap-y-1 px-6 pt-3 text-[13px]"
    >
      <span className="text-actionDark font-normal">Filter applied:</span>
      {dateLabel && <span className="font-medium underline underline-offset-4">{dateLabel}</span>}
      {amountLabel && (
        <span className="font-medium underline underline-offset-4">{amountLabel}</span>
      )}
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear filters"
        className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  )
}
