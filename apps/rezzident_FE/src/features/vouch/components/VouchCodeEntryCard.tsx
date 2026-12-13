import * as React from 'react'
import { isValidVouchCodeFormat } from '../utils/formatVouchCode'
import { Button, VouchCodeInput } from '#/shared/components/ui'

interface VouchCodeEntryCardProps {
  code: string
  onCodeChange: (value: string) => void
  onSubmit: () => void
  onOpenInfo: () => void
  inlineError: string | null
  disabled: boolean
  disabledReason?: string
  isSubmitting?: boolean
}

export function VouchCodeEntryCard({
  code,
  onCodeChange,
  onSubmit,
  onOpenInfo,
  inlineError,
  disabled,
  disabledReason,
  isSubmitting = false,
}: VouchCodeEntryCardProps) {
  const inputId = React.useId()
  const errorId = React.useId()
  const isCodeComplete = isValidVouchCodeFormat(code)
  const isSubmitDisabled = disabled || !isCodeComplete || isSubmitting

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitDisabled) return
    onSubmit()
  }

  return (
    <section
      aria-labelledby="vouch-entry-heading"
      className="font-dmsans flex flex-col gap-[20px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]"
    >
      <div className="flex items-center gap-[6px]">
        <h2
          id="vouch-entry-heading"
          className="text-[16px] leading-[20px] font-bold text-[#1A1A1A]"
        >
          Vouch for a resident
        </h2>
        <button
          type="button"
          onClick={onOpenInfo}
          aria-label="What is Vouch?"
          title="What is Vouch?"
          className="inline-flex size-[24px] cursor-pointer items-center justify-center rounded-full text-[#8A8578] transition-colors hover:bg-[#F2F1EC] hover:text-[#1A1A1A] focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            help
          </span>
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-[20px]" noValidate>
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor={inputId}
            className="text-[14px] font-medium tracking-[0.04em] text-[#8A8578]"
          >
            Enter vouch code
          </label>
          <VouchCodeInput
            id={inputId}
            value={code}
            onValueChange={onCodeChange}
            disabled={disabled || isSubmitting}
            error={Boolean(inlineError)}
            aria-invalid={Boolean(inlineError)}
            aria-describedby={inlineError ? errorId : undefined}
          />
          {inlineError ? (
            <p
              id={errorId}
              role="alert"
              className="mt-[2px] text-[13px] leading-[18px] font-normal text-[#C24444]"
            >
              {inlineError}
            </p>
          ) : disabledReason ? (
            <p className="mt-[2px] text-[13px] leading-[18px] font-normal text-[#9A9488]">
              {disabledReason}
            </p>
          ) : (
            <p className="mt-[2px] text-[12px] text-[#9A9488]">
              Format: <span className="font-medium text-[#5C584F]">VCH-XXXX</span> (auto-formatted)
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitDisabled}
          loading={isSubmitting}
          className="w-full"
        >
          Validate Code
        </Button>
      </form>
    </section>
  )
}
