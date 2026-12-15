import { cn } from '../../utils/cn'

export interface StepProgressProps {
  currentStep: number
  totalSteps: number
  className?: string
  showLabel?: boolean
  showBar?: boolean
}

export function StepProgress({
  currentStep,
  totalSteps,
  className,
  showLabel = true,
  showBar = true,
}: StepProgressProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100)

  return (
    <div className={cn('flex w-full flex-col gap-3', className)}>
      {showBar && (
        <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-[#E5E5E5]">
          <div
            className="bg-actionDark absolute top-0 left-0 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
      {showLabel && (
        <span className="font-dmsans text-[12px] font-semibold tracking-[0.08em] text-[#8A8578] uppercase">
          Step {currentStep} of {totalSteps}
        </span>
      )}
    </div>
  )
}
