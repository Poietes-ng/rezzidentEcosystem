import type { VouchQuota } from '../types/vouch.types'
import type { ProgressTone } from '#/shared/components/ui'
import { Progress } from '#/shared/components/ui'

interface VouchQuotaCardProps {
  quota: VouchQuota
}

export function VouchQuotaCard({ quota }: VouchQuotaCardProps) {
  const { remaining, total } = quota
  const isDepleted = remaining <= 0
  const isCritical = remaining === 1
  const isWarning = remaining === 2

  const tone: ProgressTone = isDepleted || isCritical ? 'danger' : isWarning ? 'warning' : 'default'

  return (
    <section
      aria-label="Vouch quota"
      className="font-dmsans flex flex-col gap-[10px] rounded-[12px] bg-[#FAFAF5] p-[20px]"
    >
      {isDepleted && (
        <p role="alert" className="text-[15px] leading-[22px] font-medium text-[#C24444]">
          You&apos;ve reached the maximum of {total} Vouches.
        </p>
      )}

      {!isDepleted && remaining <= 2 && (
        <p className="text-[13px] leading-[18px] font-medium text-[#A67C22]">
          {remaining === 1
            ? 'Only 1 vouch remaining in your quota.'
            : `Low quota: ${remaining} vouches remaining.`}
        </p>
      )}

      <div className="flex items-center justify-between text-[14px]">
        <span className="font-semibold text-[#1A1A1A]">Vouches remaining</span>
        <span className="font-bold text-[#1A1A1A]">
          {remaining} of <span className="text-[#9A9488]">{total}</span>
        </span>
      </div>

      <Progress
        value={remaining}
        max={total}
        tone={tone}
        label={`Vouches remaining: ${remaining} of ${total}`}
      />
    </section>
  )
}
