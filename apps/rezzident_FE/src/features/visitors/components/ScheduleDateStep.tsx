import * as React from 'react'
import { formatPickerDate } from '../types/visitors.types'
import { DateWheelModal } from './VisitorWheelModals'
import type { DatePickerValue } from '#/shared/components/ui'
import { Button } from '#/shared/components/ui'

interface ScheduleDateStepProps {
  selectedDate: DatePickerValue | null
  defaultDateValue: DatePickerValue
  onDateSelect: (value: DatePickerValue) => void
  onContinue: () => void
}

export function ScheduleDateStep({
  selectedDate,
  defaultDateValue,
  onDateSelect,
  onContinue,
}: ScheduleDateStepProps) {
  const [modalOpen, setModalOpen] = React.useState(false)

  const handleApplyAndContinue = (value: DatePickerValue) => {
    onDateSelect(value)
    onContinue()
  }

  return (
    <div className="font-dmsans flex flex-col gap-[28px]">
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
          When are they visiting?
        </h2>
        <p className="text-[14px] leading-[20px] font-normal text-[#8A8578]">
          Select the scheduled date for your guest&apos;s arrival
        </p>
      </div>

      {/* Date of visit — exact 48px Figma Dropdown + calendar_month */}
      <div className="flex flex-col gap-[8px]">
        <span className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]">Date of visit</span>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-left text-[15px] transition-colors hover:border-[#1A1A1A] focus-visible:border-[#1A1A1A] focus-visible:outline-none"
        >
          <span className={selectedDate ? 'font-medium text-[#1A1A1A]' : 'text-[#9A9488]'}>
            {selectedDate ? formatPickerDate(selectedDate) : 'Select date'}
          </span>
          <span className="material-symbols-outlined text-[20px] text-[#8A8578]" aria-hidden="true">
            calendar_month
          </span>
        </button>
      </div>

      <Button
        type="button"
        variant="primary"
        disabled={!selectedDate}
        onClick={onContinue}
        className="mt-[4px] w-full"
      >
        Continue
      </Button>

      <DateWheelModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Date of Visit"
        description="Choose the date your visitor is scheduled to arrive."
        initialValue={selectedDate ?? defaultDateValue}
        applyLabel="Apply & Continue"
        onApply={handleApplyAndContinue}
      />
    </div>
  )
}
