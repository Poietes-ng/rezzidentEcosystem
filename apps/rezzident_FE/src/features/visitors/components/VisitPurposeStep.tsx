import * as React from 'react'
import { FREQUENT_REASONS, PURPOSE_OPTIONS } from '../types/visitors.types'
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/shared/components/ui'

interface VisitPurposeStepProps {
  purpose: string
  customPurpose: string
  onPurposeChange: (value: string) => void
  onCustomPurposeChange: (value: string) => void
  onContinue: () => void
}

export function VisitPurposeStep({
  purpose,
  customPurpose,
  onPurposeChange,
  onCustomPurposeChange,
  onContinue,
}: VisitPurposeStepProps) {
  const [error, setError] = React.useState<string | null>(null)
  const isCustom = purpose === 'Others'
  const isValid = isCustom ? customPurpose.trim().length > 0 : purpose.trim().length > 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) {
      setError(
        isCustom
          ? 'Please enter a custom purpose for this visit.'
          : 'Please select a purpose for this visit.',
      )
      return
    }
    setError(null)
    onContinue()
  }

  return (
    <form onSubmit={handleSubmit} className="font-dmsans flex flex-col gap-[28px]" noValidate>
      {/* Headline & Description */}
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
          What&apos;s the purpose of their visit?
        </h2>
        <p className="text-[14px] leading-[20px] font-normal text-[#8A8578]">
          Select the reason for this visit
        </p>
      </div>

      {/* Purpose Dropdown — exact 48px Figma Dropdown */}
      <div className="flex flex-col gap-[24px]">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="visit-purpose-select"
            className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]"
          >
            Purpose of Visit
          </label>
          <Select
            value={purpose}
            onValueChange={(val) => {
              onPurposeChange(val)
              if (error) setError(null)
            }}
          >
            <SelectTrigger
              id="visit-purpose-select"
              error={Boolean(error && !isCustom)}
              className="h-[48px] rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-[15px] focus-visible:border-[#1A1A1A] data-[state=open]:border-[#1A1A1A]"
            >
              <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent>
              {PURPOSE_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Custom Purpose input when "Others" is selected */}
        {isCustom && (
          <div className="flex flex-col gap-[8px]">
            <label
              htmlFor="custom-purpose-input"
              className="text-[14px] leading-[18px] font-medium text-[#8A8578]"
            >
              Enter custom purpose
            </label>
            <Input
              id="custom-purpose-input"
              placeholder="e.g. Moving & Inspections, Photography"
              value={customPurpose}
              error={Boolean(error)}
              onChange={(e) => {
                onCustomPurposeChange(e.target.value)
                if (error) setError(null)
              }}
            />
          </div>
        )}

        {error && (
          <p role="alert" className="text-[13px] text-[#C24444]">
            {error}
          </p>
        )}

        {/* FREQUENT REASONS quick-select chips — exact 34px Figma Suggestion Tags */}
        <div className="flex flex-col gap-[12px]">
          <span className="text-[11px] font-semibold tracking-[0.08em] text-[#9A9488] uppercase">
            FREQUENT REASONS
          </span>
          <div className="flex flex-wrap gap-[8px]">
            {FREQUENT_REASONS.map((reason) => {
              const selected = purpose === reason
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => {
                    onPurposeChange(reason)
                    if (error) setError(null)
                  }}
                  className={
                    selected
                      ? 'h-[34px] cursor-pointer rounded-[8px] border border-[#1A1A1A] bg-[#1A1A1A] px-[14px] text-[13px] font-semibold text-[#FAFAF5] transition-colors'
                      : 'h-[34px] cursor-pointer rounded-[8px] border border-[#ECEAE2] bg-[#FAFAF5] px-[14px] text-[13px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#F2F1EC]'
                  }
                >
                  {reason}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <Button type="submit" variant="primary" disabled={!isValid} className="mt-[4px] w-full">
        Continue
      </Button>
    </form>
  )
}
