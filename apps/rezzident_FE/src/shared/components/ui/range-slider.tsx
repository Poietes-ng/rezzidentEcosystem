import type { ReactNode } from 'react'
import { cn } from '#/shared/utils/cn'

export interface RangeSliderProps {
  id?: string
  min: number
  max: number
  step?: number
  value: number
  onChange: (value: number) => void
  minLabel?: string
  maxLabel?: string
  valueText?: string
  ariaLabel?: string
  disabled?: boolean
  className?: string
}

export function RangeSlider({
  id,
  min,
  max,
  step = 1,
  value,
  onChange,
  minLabel,
  maxLabel,
  valueText,
  ariaLabel = 'Range slider',
  disabled = false,
  className,
}: RangeSliderProps): ReactNode {
  const safeSpan = max > min ? max - min : 1
  const clampedValue = Math.min(max, Math.max(min, value))
  const percentage = ((clampedValue - min) / safeSpan) * 100

  return (
    <div className={cn('w-full', disabled && 'opacity-50', className)}>
      <div className="relative flex h-7 w-full items-center">
        {/* Track background */}
        <div
          className="bg-stoneEdge relative h-[5px] w-full overflow-hidden rounded-full"
          aria-hidden="true"
        >
          {/* Active track fill */}
          <div className="bg-actionDark h-full rounded-full" style={{ width: `${percentage}%` }} />
        </div>

        {/* Visual thumb */}
        <div
          aria-hidden="true"
          className="border-actionDark pointer-events-none absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white shadow-xs"
          style={{ left: `${percentage}%` }}
        />

        {/* Native accessible range input */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={clampedValue}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clampedValue}
          aria-valuetext={valueText}
          onChange={(event) => onChange(Number(event.target.value))}
          className={cn(
            'focus-visible:ring-actionDark absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:outline-none',
            disabled && 'cursor-not-allowed',
          )}
        />
      </div>

      {(minLabel !== undefined || maxLabel !== undefined) && (
        <div className="font-dmsans text-actionDark mt-2 flex items-center justify-between text-[14px] font-bold">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  )
}
