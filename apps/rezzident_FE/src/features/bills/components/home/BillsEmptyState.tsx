import type { ReactNode } from 'react'
import type { BillTab } from '../../types/bills.types'

export type BillsEmptyReason = 'search' | 'filter' | 'tab'

export interface BillsEmptyStateProps {
  reason: BillsEmptyReason
  tab: BillTab
}

interface EmptyStateCopy {
  title: string
  subtitle: string
}

const TAB_EMPTY_COPY: Record<BillTab, EmptyStateCopy> = {
  all: {
    title: 'No bills to pay right now',
    subtitle: "You're all caught up. We'll let you know when a new bill arrives.",
  },
  new: {
    title: 'No new bills',
    subtitle: "You don't have any new bills at the moment.",
  },
  due: {
    title: 'No bills due',
    subtitle: "You don't have any bills due at the moment.",
  },
  overdue: {
    title: 'No overdue bills',
    subtitle: "You're all caught up—there are no overdue bills.",
  },
  paid: {
    title: 'No paid bills yet',
    subtitle: 'Paid bills will appear here once a payment is completed.',
  },
}

function resolveCopy(reason: BillsEmptyReason, tab: BillTab): EmptyStateCopy {
  if (reason === 'search') {
    return {
      title: 'No results found',
      subtitle: 'Try adjusting your filters or search query.',
    }
  }
  if (reason === 'filter') {
    return {
      title: 'No matching bills',
      subtitle: 'No bills match your selected filters. Try adjusting or clearing them.',
    }
  }
  return TAB_EMPTY_COPY[tab]
}

export function BillsEmptyState({ reason, tab }: BillsEmptyStateProps): ReactNode {
  const { title, subtitle } = resolveCopy(reason, tab)

  return (
    <div
      role="status"
      className="flex flex-1 flex-col items-center justify-center px-8 py-24 text-center"
    >
      <span className="material-symbols-outlined text-mutedOlive text-[32px]" aria-hidden="true">
        payments
      </span>
      <h2 className="font-dmsans text-actionDark mt-3 text-[18px] leading-6 font-semibold">
        {title}
      </h2>
      <p className="font-dmsans text-slateGray mt-1.5 max-w-[280px] text-[14px] leading-5">
        {subtitle}
      </p>
    </div>
  )
}
