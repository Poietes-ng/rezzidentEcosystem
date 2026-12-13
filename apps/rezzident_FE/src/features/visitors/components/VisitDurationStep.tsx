import * as React from 'react'
import { DURATION_PRESETS, formatPickerDuration, getDurationMinutes } from '../types/visitors.types'
import type { DurationPresetValue } from '../types/visitors.types'
import type { DurationPickerValue } from '#/shared/components/ui'
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/shared/components/ui'

interface VisitDurationStepProps {
  durationPreset: DurationPresetValue | ''
  customDuration: DurationPickerValue
  onDurationPresetChange: (preset: DurationPresetValue) => void
  onOpenCustomModal: () => void
  onSubmit: () => void
  submitLabel: string
  isSubmitting?: boolean
}

export function VisitDurationStep({
  durationPreset,
  customDuration,
  onDurationPresetChange,
  onOpenCustomModal,
  onSubmit,
  submitLabel,
  isSubmitting = false,
}: VisitDurationStepProps) {
  const isCustom = durationPreset === 'custom'
  const customMinutes = getDurationMinutes(customDuration)
  const isValid = durationPreset !== '' && (!isCustom || customMinutes > 0)

  const handleSelectChange = (val: string) => {
    const next = val as DurationPresetValue
    onDurationPresetChange(next)
    if (next === 'custom') {
      onOpenCustomModal()
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid || isSubmitting) return
    onSubmit()
  }

  return (
    <form onSubmit={handleFormSubmit} className="font-dmsans flex flex-col gap-[28px]" noValidate>
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
          How long will they stay?
        </h2>
        <p className="text-[14px] leading-[20px] font-normal text-[#8A8578]">
          Select the duration of their visit
        </p>
      </div>

      <div className="flex flex-col gap-[16px]">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="visit-duration-select"
            className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]"
          >
            Duration of Visit
          </label>
          <Select value={durationPreset} onValueChange={handleSelectChange}>
            <SelectTrigger
              id="visit-duration-select"
              className="h-[48px] rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-[15px] focus-visible:border-[#1A1A1A] data-[state=open]:border-[#1A1A1A]"
            >
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              {DURATION_PRESETS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isCustom && (
          <div className="flex items-center justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] py-[12px]">
            <div className="flex flex-col">
              <span className="text-[12px] text-[#8A8578]">Custom duration</span>
              <span className="text-[15px] font-semibold text-[#1A1A1A]">
                {formatPickerDuration(customDuration)}
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="cursor-pointer text-[13px] font-semibold text-[#1A1A1A] underline underline-offset-2 hover:opacity-75"
            >
              Edit
            </button>
          </div>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={!isValid}
        loading={isSubmitting}
        className="mt-[4px] w-full"
      >
        {submitLabel}
      </Button>
    </form>
  )
}
