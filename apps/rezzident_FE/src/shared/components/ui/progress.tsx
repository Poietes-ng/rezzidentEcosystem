import * as React from 'react'
import { cn } from '../../utils/cn'

export type ProgressTone = 'default' | 'warning' | 'danger' | 'success'

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  tone?: ProgressTone
  label?: string
}

const toneClasses: Record<ProgressTone, string> = {
  default: 'bg-[#FFE022]',
  warning: 'bg-[#D4A520]',
  danger: 'bg-[#C24444]',
  success: 'bg-[#239A4E]',
}

export function Progress({
  value,
  max = 100,
  tone = 'default',
  label,
  className,
  ...props
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const percentage = (clamped / safeMax) * 100

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={cn('h-[6px] w-full overflow-hidden rounded-full bg-[#F2F1EC]', className)}
      {...props}
    >
      <div
        className={cn(
          'h-full rounded-full transition-all duration-300 ease-out',
          toneClasses[tone],
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
