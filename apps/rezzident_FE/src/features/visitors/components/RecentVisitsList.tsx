import type { RecentVisitor } from '../types/visitors.types'

interface RecentVisitsListProps {
  visitors: RecentVisitor[]
  onReinvite: (visitor: RecentVisitor) => void
}

export function RecentVisitsList({ visitors, onReinvite }: RecentVisitsListProps) {
  if (visitors.length === 0) return null

  return (
    <section
      aria-labelledby="recent-visits-heading"
      className="font-dmsans flex flex-col gap-[16px] rounded-[12px] bg-[#FAFAF5] p-[20px]"
    >
      <h3
        id="recent-visits-heading"
        className="text-[16px] leading-[20px] font-semibold text-[#1A1A1A]"
      >
        Recent Visits
      </h3>

      <ul className="divide-y divide-[#ECEAE2]">
        {visitors.map((visitor) => {
          const fullName = `${visitor.firstName} ${visitor.lastName}`.trim()

          return (
            <li
              key={visitor.id}
              className="flex items-center justify-between gap-[12px] py-[16px] first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 flex-col gap-[6px]">
                <p className="truncate text-[14px] leading-[16px] font-semibold text-[#1A1A1A]">
                  {fullName}
                </p>
                <p className="text-[13px] leading-[16px] font-normal text-[#9A9488]">
                  {visitor.lastVisitedLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onReinvite(visitor)}
                className="inline-flex h-[33px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#F2F1EC] px-[12px] text-[13px] leading-[17px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E8E6DF] focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
              >
                Re-invite
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
