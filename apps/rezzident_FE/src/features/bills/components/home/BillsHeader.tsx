import type { ReactNode } from 'react'

export interface BillsHeaderProps {
  onOpenFilter: () => void
  onOpenExport: () => void
  hasActiveFilters?: boolean
}

export function BillsHeader({
  onOpenFilter,
  onOpenExport,
  hasActiveFilters = false,
}: BillsHeaderProps): ReactNode {
  return (
    <header className="relative flex min-h-[40px] w-full items-center justify-center px-6">
      <h1 className="font-dmsans text-actionDark text-[18px] leading-6 font-bold">Bills</h1>

      <div className="absolute right-4 flex items-center gap-1">
        <button
          type="button"
          onClick={onOpenExport}
          aria-label="Export bill report"
          className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            download
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenFilter}
          aria-label="Filter bills"
          aria-pressed={hasActiveFilters}
          className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            filter_list
          </span>
        </button>
      </div>
    </header>
  )
}
