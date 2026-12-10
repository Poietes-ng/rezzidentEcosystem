import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { useBills } from '../../hooks/useBills'
import { MAX_BILL_AMOUNT } from '../../types/bills.types'
import { ActiveFiltersBar } from './ActiveFiltersBar'
import { BillCard } from './BillCard'
import { BillFilterModal } from './BillFilterModal'
import { BillSearchBar } from './BillSearchBar'
import { BillsEmptyState } from './BillsEmptyState'
import { BillsHeader } from './BillsHeader'
import { BillsSkeletonList } from './BillsSkeletonList'
import { BillStatusTabs } from './BillStatusTabs'
import type { ReactNode } from 'react'
import type { BillFilterValues } from './BillFilterModal'
import type { BillsEmptyReason } from './BillsEmptyState'
import type { BillFilterState, BillTab } from '../../types/bills.types'
import { useDebounce } from '#/shared/hooks/useDebounce'
import { AlertCard } from '#/shared/components/ui'
import { BottomNavigation, DEFAULT_TABS } from '#/shared/components/layout'

export function BillsHomePage(): ReactNode {
  const navigate = useNavigate()
  const searchParams = useSearch({ strict: false })

  const activeTab: BillTab = searchParams.tab ?? 'all'
  const urlQuery = searchParams.q ?? ''
  const [searchInput, setSearchInput] = useState<string>(urlQuery)
  const debouncedQuery = useDebounce(searchInput, 250)
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false)

  useEffect(() => {
    setSearchInput(urlQuery)
  }, [urlQuery])

  useEffect(() => {
    if (debouncedQuery !== searchInput) return
    const trimmed = debouncedQuery.trim()
    if (trimmed === urlQuery) return
    void navigate({
      to: '/bills',
      search: { ...searchParams, q: trimmed.length > 0 ? trimmed : undefined },
      replace: true,
    })
  }, [debouncedQuery, navigate, searchInput, searchParams, urlQuery])

  const filters: BillFilterState = useMemo(
    () => ({
      tab: activeTab,
      q: urlQuery,
      datePreset: searchParams.datePreset,
      from: searchParams.from,
      to: searchParams.to,
      maxAmount: searchParams.maxAmount,
    }),
    [
      activeTab,
      searchParams.datePreset,
      searchParams.from,
      searchParams.maxAmount,
      searchParams.to,
      urlQuery,
    ],
  )

  const { data, isLoading, isError, refetch } = useBills(filters)

  const hasActiveFilters =
    Boolean(searchParams.datePreset) ||
    (searchParams.maxAmount !== undefined && searchParams.maxAmount < MAX_BILL_AMOUNT)

  const navTabs = useMemo(
    () =>
      DEFAULT_TABS.map((tab) =>
        tab.id === 'bills' ? { ...tab, badgeCount: data?.newCount ?? 0 } : tab,
      ),
    [data?.newCount],
  )

  function updateSearch(patch: Record<string, unknown>): void {
    void navigate({ to: '/bills', search: { ...searchParams, ...patch }, replace: true })
  }

  function handleSelectTab(tab: BillTab): void {
    updateSearch({ tab: tab === 'all' ? undefined : tab })
  }

  function handleClearSearch(): void {
    setSearchInput('')
    updateSearch({ q: undefined })
  }

  function handleApplyFilters(values: BillFilterValues): void {
    updateSearch({
      datePreset: values.datePreset,
      from: values.from,
      to: values.to,
      maxAmount: values.maxAmount,
    })
  }

  function handleClearFilters(): void {
    updateSearch({
      datePreset: undefined,
      from: undefined,
      to: undefined,
      maxAmount: undefined,
    })
  }

  function handleNoOp(): void {
    return
  }

  const emptyReason: BillsEmptyReason =
    urlQuery.length > 0 ? 'search' : hasActiveFilters ? 'filter' : 'tab'
  const bills = data?.bills ?? []

  return (
    <div className="bg-lightCream flex min-h-dvh w-full justify-center">
      <div className="bg-lightCream relative flex min-h-dvh w-full max-w-[768px] flex-col pb-24">
        <BillsHeader
          onOpenFilter={() => setIsFilterOpen(true)}
          onOpenExport={handleNoOp}
          hasActiveFilters={hasActiveFilters}
        />

        <BillSearchBar value={searchInput} onChange={setSearchInput} onClear={handleClearSearch} />

        <BillStatusTabs
          activeTab={activeTab}
          newCount={data?.newCount ?? 0}
          onSelectTab={handleSelectTab}
        />

        <ActiveFiltersBar
          datePreset={searchParams.datePreset}
          from={searchParams.from}
          to={searchParams.to}
          maxAmount={searchParams.maxAmount}
          onClear={handleClearFilters}
        />

        <main className="flex flex-1 flex-col gap-4 px-6 pt-4">
          {isLoading && <BillsSkeletonList />}

          {!isLoading && isError && (
            <AlertCard
              variant="error"
              title="Failed to load bills"
              description="We couldn't retrieve your bills right now. Please try again."
              action={{
                label: 'Retry',
                onClick: () => {
                  void refetch()
                },
              }}
            />
          )}

          {!isLoading && !isError && bills.length === 0 && (
            <BillsEmptyState reason={emptyReason} tab={activeTab} />
          )}

          {!isLoading && !isError && bills.length > 0 && (
            <div className="flex flex-col gap-4">
              {bills.map((bill) => (
                <BillCard key={bill.id} bill={bill} onSelectBill={handleNoOp} />
              ))}
            </div>
          )}
        </main>

        <BillFilterModal
          open={isFilterOpen}
          initialValues={{
            datePreset: searchParams.datePreset,
            from: searchParams.from,
            to: searchParams.to,
            maxAmount: searchParams.maxAmount,
          }}
          onApply={handleApplyFilters}
          onReset={handleClearFilters}
          onClose={() => setIsFilterOpen(false)}
        />

        <BottomNavigation tabs={navTabs} />
      </div>
    </div>
  )
}
