import { StepProgress } from '#/shared/components/ui'

interface VisitorAccessHeaderProps {
  title: 'Visitor Code' | 'Schedule Visit'
  currentStep: number
  totalSteps: number
  onBack: () => void
  rightAction?: {
    icon: string
    label: string
    onClick: () => void
  }
}

export function VisitorAccessHeader({
  title,
  currentStep,
  totalSteps,
  onBack,
  rightAction,
}: VisitorAccessHeaderProps) {
  return (
    <div className="font-dmsans flex flex-col">
      {/* Top navigation bar — exact 56px Figma Navigation Row */}
      <header className="relative flex h-[56px] items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="-ml-[8px] inline-flex size-[40px] cursor-pointer items-center justify-center rounded-[10px] text-[#1A1A1A] transition-colors hover:bg-[#FAFAF5] focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back_ios_new
          </span>
        </button>

        <h1 className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[16px] leading-normal font-semibold text-[#1A1A1A]">
          {title}
        </h1>

        {rightAction ? (
          <button
            type="button"
            onClick={rightAction.onClick}
            aria-label={rightAction.label}
            title={rightAction.label}
            className="-mr-[8px] inline-flex size-[40px] cursor-pointer items-center justify-center rounded-[10px] text-[#1A1A1A] transition-colors hover:bg-[#FAFAF5] focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {rightAction.icon}
            </span>
          </button>
        ) : (
          <div className="-mr-[8px] size-[40px]" aria-hidden="true" />
        )}
      </header>

      {/* Branded dark Rezzident VISITOR ACCESS card — exact 100px Figma Frame 1000008524 */}
      <div className="relative mt-[16px] flex h-[100px] w-full flex-col items-center justify-center overflow-hidden rounded-[12px] bg-[#1A1A1A]">
        {/* Crisp decorative corner ellipses (Ellipse 2 bottom-left, Ellipse 3 top-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[74px] -left-[50px] size-[100px] rounded-full bg-[#44401B]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[78px] -right-[44px] size-[100px] rounded-full bg-[#4A4A4A]"
        />

        {/* Centered stacked logo + VISITOR ACCESS subtitle */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-[30px] items-center justify-center gap-[7px]">
            <img src="/assets/logo.svg" alt="Rezzident" className="h-[20px] w-[22px] shrink-0" />
            <span className="font-dmsans text-[28px] leading-[30px] font-bold tracking-[-0.03em] text-white">
              rezzident
            </span>
          </div>

          <span className="font-dmsans mt-[8px] text-[13px] font-semibold tracking-[0.04em] text-[#8A8578] uppercase">
            VISITOR ACCESS
          </span>
        </div>
      </div>

      {/* Step indicator — 32px below dark card per Figma Header Section */}
      <StepProgress
        currentStep={currentStep}
        totalSteps={totalSteps}
        showBar={false}
        className="mt-[32px]"
      />
    </div>
  )
}
