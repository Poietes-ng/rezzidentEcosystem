import type { VoucheeProfile } from '../types/vouch.types'
import { Badge } from '#/shared/components/ui'

interface VoucheeProfileCardProps {
  vouchee: VoucheeProfile
}

export function VoucheeProfileCard({ vouchee }: VoucheeProfileCardProps) {
  return (
    <section
      aria-labelledby="vouchee-profile-heading"
      className="font-dmsans flex flex-col gap-[16px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]"
    >
      <h2
        id="vouchee-profile-heading"
        className="text-[16px] leading-[20px] font-semibold text-[#1A1A1A]"
      >
        Vouchee profile
      </h2>

      <div className="flex flex-col gap-[16px] sm:flex-row sm:items-start">
        <div className="h-[160px] w-[120px] shrink-0 overflow-hidden rounded-[12px] bg-[#F2F1EC]">
          <img src={vouchee.avatarUrl} alt={vouchee.fullName} className="size-full object-cover" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-[12px]">
          <Badge variant="vouchee">Vouchee</Badge>

          <p className="text-[18px] leading-snug font-semibold text-[#1A1A1A]">
            {vouchee.fullName}
          </p>

          <p className="flex items-center gap-[6px] text-[15px] font-medium text-[#1A1A1A]">
            <span
              className="material-symbols-outlined text-[18px] text-[#8A8578]"
              aria-hidden="true"
            >
              call
            </span>
            <span>{vouchee.phone}</span>
          </p>

          {(vouchee.relationship || vouchee.unitLabel) && (
            <div className="flex flex-wrap items-center gap-[8px] pt-[2px]">
              {vouchee.relationship && <Badge variant="neutral">{vouchee.relationship}</Badge>}
              {vouchee.unitLabel && <Badge variant="neutral">{vouchee.unitLabel}</Badge>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
