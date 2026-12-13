import { Link } from '@tanstack/react-router'
import { VouchStatusBadge } from './VouchStatusBadge'
import type { VouchRecord } from '../types/vouch.types'

interface RecentVouchesCardProps {
  records: VouchRecord[]
  maxItems?: number
}

export function RecentVouchesCard({ records, maxItems = 4 }: RecentVouchesCardProps) {
  const hasRecords = records.length > 0
  const previewRecords = records.slice(0, maxItems)

  return (
    <section
      aria-labelledby="recent-vouches-heading"
      className="font-dmsans flex flex-col gap-[20px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]"
    >
      <div className="flex items-center justify-between gap-[12px]">
        <h2
          id="recent-vouches-heading"
          className="text-[16px] leading-[20px] font-semibold text-[#1A1A1A]"
        >
          Recent Vouches
        </h2>

        {hasRecords ? (
          <Link
            to="/vouch/history"
            className="inline-flex items-center gap-[4px] text-[14px] font-medium text-[#1A1A1A] transition-opacity hover:opacity-75"
          >
            <span>View all</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        ) : (
          <Link
            to="/vouch/history"
            className="inline-flex items-center gap-[4px] text-[14px] font-medium text-[#C0BAB0] transition-colors hover:text-[#8A8578]"
          >
            <span>View all</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        )}
      </div>

      {!hasRecords ? (
        <div className="flex flex-col items-center justify-center gap-[12px] py-[40px] text-center">
          <img
            src="/assets/vouch/handshake.svg"
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className="size-[28px] opacity-80"
          />
          <div className="flex flex-col gap-[4px]">
            <p className="text-[16px] font-medium text-[#1A1A1A]">No vouches yet.</p>
            <p className="text-[14px] text-[#8A8578]">Your recent vouches will appear here.</p>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[#ECEAE2]">
          {previewRecords.map((record) => (
            <li key={record.id} className="first:pt-0 last:pb-0">
              <Link
                to="/vouch/$vouchId"
                params={{ vouchId: record.id }}
                className="group flex items-center justify-between gap-[12px] rounded-[8px] py-[14px] transition-colors hover:bg-[#F2F1EC]/70 sm:px-[8px]"
              >
                <div className="flex min-w-0 items-center gap-[12px]">
                  <div className="h-[40px] w-[32px] shrink-0 overflow-hidden rounded-[4px] bg-[#E8E6DF]">
                    <img
                      src={record.vouchee.avatarUrl}
                      alt={record.vouchee.fullName}
                      className="size-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-[4px]">
                    <p className="truncate text-[14px] leading-[18px] font-semibold text-[#1A1A1A]">
                      {record.vouchee.fullName}
                    </p>
                    <p className="truncate text-[13px] leading-[16px] font-medium text-[#9A9488]">
                      {record.vouchee.phone}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-[8px]">
                  <div className="hidden sm:block">
                    <VouchStatusBadge status={record.approvalStatus} />
                  </div>
                  <span
                    className="material-symbols-outlined text-[22px] text-[#8A8578] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1A1A1A]"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
