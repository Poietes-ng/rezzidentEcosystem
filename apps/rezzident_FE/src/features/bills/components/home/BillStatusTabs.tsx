import type { ReactNode } from 'react'
import type { BillTab } from '../../types/bills.types'
import { cn } from '#/shared/utils/cn'

export interface BillStatusTabsProps {
  activeTab: BillTab
  newCount: number
  onSelectTab: (tab: BillTab) => void
}

const TABS: readonly { id: BillTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'due', label: 'Due' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'paid', label: 'Paid' },
]

export function BillStatusTabs({
  activeTab,
  newCount,
  onSelectTab,
}: BillStatusTabsProps): ReactNode {
  return (
    <div
      role="tablist"
      aria-label="Bill status filter"
      className="flex w-full items-center justify-between gap-1 overflow-x-auto px-6 pt-3 pb-1"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id
        const showNewBadge = tab.id === 'new' && newCount > 0 && !isActive

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTab(tab.id)}
            className={cn(
              'font-dmsans focus-visible:ring-actionDark inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-3 text-[14px] leading-none transition-colors focus-visible:ring-2 focus-visible:outline-none',
              isActive
                ? 'bg-black font-semibold text-white'
                : 'text-warmGray hover:text-actionDark bg-transparent font-medium',
            )}
          >
            <span>{tab.label}</span>
            {showNewBadge && (
              <span
                aria-label={`${newCount} new bills`}
                className="bg-errorRed font-dmsans inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[11px] leading-none font-bold text-white"
              >
                {newCount > 99 ? '99+' : newCount}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
