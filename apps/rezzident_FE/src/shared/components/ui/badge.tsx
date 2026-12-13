import * as React from 'react'
import { cn } from '../../utils/cn'

export type BadgeVariant = 'vouchee' | 'approved' | 'pending' | 'rejected' | 'neutral'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const badgeVariants: Record<BadgeVariant, string> = {
  vouchee:
    'bg-[#FAF0D6] text-[#1A1A1A] rounded-[5px] px-[8px] py-[6px] text-[14px] leading-[16px] font-semibold',
  approved:
    'bg-[#E8F7EE] text-[#239A4E] rounded-[6px] px-[10px] py-[4px] text-[12px] leading-[16px] font-semibold',
  pending:
    'bg-[#FAF0D6] text-[#A67C22] rounded-[6px] px-[10px] py-[4px] text-[12px] leading-[16px] font-semibold',
  rejected:
    'bg-[#FDECEC] text-[#C24444] rounded-[6px] px-[10px] py-[4px] text-[12px] leading-[16px] font-semibold',
  neutral:
    'bg-[#F2F1EC] text-[#8A8578] rounded-[6px] px-[10px] py-[4px] text-[12px] leading-[16px] font-medium',
}

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'font-dmsans inline-flex items-center justify-center gap-1 whitespace-nowrap',
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  )
}
