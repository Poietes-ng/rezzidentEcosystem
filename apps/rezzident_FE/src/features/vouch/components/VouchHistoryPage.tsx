import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { paginateVouchHistory } from '../api/vouchApi'
import { useVouch } from '../context/VouchContext'
import { VouchStatusBadge } from './VouchStatusBadge'
import type { VouchApprovalStatus } from '../types/vouch.types'
import { Button, Input } from '#/shared/components/ui'

const PAGE_SIZE = 5

const FILTER_OPTIONS: Array<{
  label: string
  value: VouchApprovalStatus | 'all'
}> = [
  { label: 'All', value: 'all' },
  { label: 'Approved', value: 'approved' },
  { label: 'Pending', value: 'pending' },
  { label: 'Not Approved', value: 'rejected' },
]

export function VouchHistoryPage() {
  const { records } = useVouch()
  const [page, setPage] = React.useState(1)
  const [statusFilter, setStatusFilter] = React.useState<VouchApprovalStatus | 'all'>('all')
  const [searchQuery, setSearchQuery] = React.useState('')

  const paginated = React.useMemo(
    () =>
      paginateVouchHistory(records, {
        page,
        pageSize: PAGE_SIZE,
        status: statusFilter,
        query: searchQuery,
      }),
    [records, page, statusFilter, searchQuery],
  )

  const handleStatusChange = (next: VouchApprovalStatus | 'all') => {
    setStatusFilter(next)
    setPage(1)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setPage(1)
  }

  const isCompletelyEmpty = records.length === 0
  const startItem = paginated.total === 0 ? 0 : (paginated.page - 1) * paginated.pageSize + 1
  const endItem = Math.min(paginated.page * paginated.pageSize, paginated.total)

  return (
    <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC]">
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-[24px] px-[16px] py-[24px] sm:px-[24px] sm:py-[32px]">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-[12px]">
          <Link
            to="/vouch"
            className="inline-flex items-center gap-[6px] rounded-[8px] py-[6px] pr-[10px] text-[14px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#FAFAF5]"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
            <span>Back to Vouch</span>
          </Link>

          <h1 className="text-[20px] font-semibold text-[#1A1A1A] sm:text-[22px]">Vouch history</h1>

          <div className="hidden w-[120px] sm:block" aria-hidden="true" />
        </header>

        {isCompletelyEmpty ? (
          /* Empty State matching Figma "Vouch: History- Empty" */
          <section
            aria-label="Empty vouch history"
            className="flex min-h-[460px] flex-col items-center justify-center gap-[24px] rounded-[12px] bg-[#FFFFFC] px-[24px] py-[48px] text-center"
          >
            <div className="flex size-[120px] items-center justify-center rounded-full bg-[#FAFAF5]">
              <img
                src="/assets/vouch/handshake.svg"
                alt=""
                aria-hidden="true"
                width={64}
                height={64}
                className="size-[64px]"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <h2 className="text-[28px] leading-tight font-semibold text-[#1A1A1A]">
                No vouches yet
              </h2>
              <p className="text-[16px] text-[#8A8578]">Your recent vouches will appear here.</p>
            </div>

            <Link to="/vouch">
              <Button type="button" variant="primary" size="sm">
                Vouch for a Neighbor
              </Button>
            </Link>
          </section>
        ) : (
          <section className="flex flex-col gap-[20px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]">
            {/* Subtitle & Controls */}
            <div className="flex flex-col justify-between gap-[16px] md:flex-row md:items-end">
              <div className="flex flex-col gap-[4px]">
                <p className="text-[15px] text-[#8A8578]">
                  See the residents you&apos;ve recently helped onboard.
                </p>
                <div
                  role="tablist"
                  aria-label="Filter vouches by approval status"
                  className="mt-[8px] flex flex-wrap items-center gap-[8px]"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const active = statusFilter === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleStatusChange(option.value)}
                        className={
                          active
                            ? 'cursor-pointer rounded-full bg-[#1A1A1A] px-[14px] py-[6px] text-[13px] font-semibold text-[#FAFAF5] transition-colors'
                            : 'cursor-pointer rounded-full bg-[#F2F1EC] px-[14px] py-[6px] text-[13px] font-medium text-[#5C584F] transition-colors hover:bg-[#E8E6DF]'
                        }
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="w-full md:w-[260px]">
                <label htmlFor="vouch-history-search" className="sr-only">
                  Search vouched residents
                </label>
                <Input
                  id="vouch-history-search"
                  type="search"
                  placeholder="Search name, phone, or code..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div>
            </div>

            {paginated.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-[8px] py-[48px] text-center">
                <p className="text-[16px] font-semibold text-[#1A1A1A]">No matching vouches</p>
                <p className="text-[14px] text-[#8A8578]">
                  Try adjusting your filter or search query.
                </p>
              </div>
            ) : (
              <>
                {/* Desktop Data Table */}
                <div className="hidden overflow-x-auto rounded-[10px] border border-[#ECEAE2] bg-white md:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#ECEAE2] bg-[#FAFAF5] text-[12px] font-semibold tracking-[0.04em] text-[#8A8578] uppercase">
                        <th className="px-[16px] py-[12px]">Resident</th>
                        <th className="px-[16px] py-[12px]">Vouch Code</th>
                        <th className="px-[16px] py-[12px]">Date</th>
                        <th className="px-[16px] py-[12px]">Approval Status</th>
                        <th className="px-[16px] py-[12px] text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE2]">
                      {paginated.items.map((record) => (
                        <tr key={record.id} className="transition-colors hover:bg-[#FAFAF5]/80">
                          <td className="px-[16px] py-[14px]">
                            <Link
                              to="/vouch/$vouchId"
                              params={{ vouchId: record.id }}
                              className="flex items-center gap-[12px]"
                            >
                              <div className="h-[40px] w-[32px] shrink-0 overflow-hidden rounded-[4px] bg-[#E8E6DF]">
                                <img
                                  src={record.vouchee.avatarUrl}
                                  alt={record.vouchee.fullName}
                                  className="size-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-semibold text-[#1A1A1A]">
                                  {record.vouchee.fullName}
                                </p>
                                <p className="truncate text-[13px] text-[#9A9488]">
                                  {record.vouchee.phone}
                                </p>
                              </div>
                            </Link>
                          </td>
                          <td className="px-[16px] py-[14px] text-[14px] font-medium text-[#1A1A1A]">
                            {record.code}
                          </td>
                          <td className="px-[16px] py-[14px] text-[14px] text-[#5C584F]">
                            <div>{record.dateLabel}</div>
                            <div className="text-[12px] text-[#9A9488]">
                              {record.timestampLabel}
                            </div>
                          </td>
                          <td className="px-[16px] py-[14px]">
                            <VouchStatusBadge status={record.approvalStatus} />
                          </td>
                          <td className="px-[16px] py-[14px] text-right">
                            <Link
                              to="/vouch/$vouchId"
                              params={{ vouchId: record.id }}
                              aria-label={`View vouch details for ${record.vouchee.fullName}`}
                              className="inline-flex size-[32px] items-center justify-center rounded-full text-[#8A8578] transition-colors hover:bg-[#F2F1EC] hover:text-[#1A1A1A]"
                            >
                              <span
                                className="material-symbols-outlined text-[20px]"
                                aria-hidden="true"
                              >
                                chevron_right
                              </span>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Card List */}
                <ul className="divide-y divide-[#ECEAE2] md:hidden">
                  {paginated.items.map((record) => (
                    <li key={record.id} className="first:pt-0 last:pb-0">
                      <Link
                        to="/vouch/$vouchId"
                        params={{ vouchId: record.id }}
                        className="flex items-center justify-between gap-[12px] py-[14px]"
                      >
                        <div className="flex min-w-0 items-center gap-[12px]">
                          <div className="h-[44px] w-[36px] shrink-0 overflow-hidden rounded-[4px] bg-[#E8E6DF]">
                            <img
                              src={record.vouchee.avatarUrl}
                              alt={record.vouchee.fullName}
                              className="size-full object-cover"
                            />
                          </div>
                          <div className="flex min-w-0 flex-col gap-[4px]">
                            <p className="truncate text-[14px] font-semibold text-[#1A1A1A]">
                              {record.vouchee.fullName}
                            </p>
                            <p className="truncate text-[13px] font-medium text-[#9A9488]">
                              {record.vouchee.phone}
                            </p>
                            <div className="mt-[2px]">
                              <VouchStatusBadge status={record.approvalStatus} />
                            </div>
                          </div>
                        </div>

                        <span
                          className="material-symbols-outlined shrink-0 text-[22px] text-[#8A8578]"
                          aria-hidden="true"
                        >
                          chevron_right
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Pagination Bar */}
                <nav
                  aria-label="Vouch history pagination"
                  className="flex flex-wrap items-center justify-between gap-[12px] border-t border-[#ECEAE2] pt-[16px]"
                >
                  <p className="text-[13px] text-[#8A8578]">
                    Showing{' '}
                    <span className="font-semibold text-[#1A1A1A]">
                      {startItem}–{endItem}
                    </span>{' '}
                    of <span className="font-semibold text-[#1A1A1A]">{paginated.total}</span>{' '}
                    vouches
                  </p>

                  <div className="flex items-center gap-[8px]">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={paginated.page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>

                    <div className="flex items-center gap-[4px]">
                      {Array.from({ length: paginated.totalPages }, (_, idx) => idx + 1).map(
                        (pageNum) => {
                          const isCurrent = pageNum === paginated.page
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={() => setPage(pageNum)}
                              className={
                                isCurrent
                                  ? 'size-[36px] cursor-pointer rounded-[8px] bg-[#1A1A1A] text-[13px] font-semibold text-[#FAFAF5]'
                                  : 'size-[36px] cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white text-[13px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]'
                              }
                            >
                              {pageNum}
                            </button>
                          )
                        },
                      )}
                    </div>

                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={paginated.page >= paginated.totalPages}
                      onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
                    >
                      Next
                    </Button>
                  </div>
                </nav>
              </>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
