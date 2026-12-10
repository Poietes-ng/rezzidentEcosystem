import type { ReactNode } from 'react'
import type { BillStatus } from '../../types/bills.types'
import { cn } from '#/shared/utils/cn'

export interface BillStatusBadgeProps {
  status: BillStatus
  className?: string
}

const STATUS_LABELS: Record<BillStatus, string> = {
  overdue: 'Overdue',
  new: 'New',
  due: 'Due',
  paid: 'Paid',
}

export function BillStatusBadge({ status, className }: BillStatusBadgeProps): ReactNode {
  return (
    <span
      className={cn(
        'font-dmsans inline-flex h-[26px] shrink-0 items-center justify-center rounded-[6px] px-2.5 text-[13px] leading-none font-semibold',
        status === 'overdue' && 'bg-errorRed/15 text-errorRed',
        status === 'new' && 'bg-actionYellow text-actionDark',
        status === 'due' && 'bg-warningGold text-white',
        status === 'paid' && 'bg-successGreen text-white',
        className,
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
