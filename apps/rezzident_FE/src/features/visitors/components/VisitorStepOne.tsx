import * as React from 'react'
import { RecentVisitsList } from './RecentVisitsList'
import type { RecentVisitor, VisitorEntry } from '../types/visitors.types'
import { Button, Input, Switch } from '#/shared/components/ui'

interface VisitorStepOneProps {
  headline: string
  description: string
  firstName: string
  lastName: string
  visitors: VisitorEntry[]
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onAddVisitor: () => boolean
  onRemoveVisitor: (id: string) => void
  onContinue: () => void
  showEventToggle?: boolean
  isEventMode?: boolean
  onToggleEventMode?: (checked: boolean) => void
  recentVisitors?: RecentVisitor[]
  onReinviteRecent?: (visitor: RecentVisitor) => void
}

export function VisitorStepOne({
  headline,
  description,
  firstName,
  lastName,
  visitors,
  onFirstNameChange,
  onLastNameChange,
  onAddVisitor,
  onRemoveVisitor,
  onContinue,
  showEventToggle = false,
  isEventMode = false,
  onToggleEventMode,
  recentVisitors = [],
  onReinviteRecent,
}: VisitorStepOneProps) {
  const [validationError, setValidationError] = React.useState<string | null>(null)

  const hasDraftVisitor = firstName.trim().length > 0 && lastName.trim().length > 0
  const hasPartialDraft =
    (firstName.trim().length > 0 || lastName.trim().length > 0) && !hasDraftVisitor
  const totalCount = visitors.length + (hasDraftVisitor ? 1 : 0)
  const canContinue = totalCount > 0 && !hasPartialDraft

  const handleAddClick = () => {
    if (!hasDraftVisitor) {
      setValidationError('Enter both first and last name to add a visitor.')
      return
    }
    setValidationError(null)
    onAddVisitor()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canContinue) {
      setValidationError(
        hasPartialDraft
          ? 'Please complete both first and last name.'
          : 'Please enter at least one visitor name.',
      )
      return
    }
    setValidationError(null)
    onContinue()
  }

  const ctaLabel = totalCount > 1 ? `Continue with ${totalCount} Visitors` : 'Continue'

  return (
    <div className="font-dmsans flex flex-col gap-[28px]">
      {/* Headline & supporting description — exact Figma Header Section */}
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
          {headline}
        </h2>
        <p className="text-[14px] leading-[20px] font-normal text-[#8A8578]">{description}</p>
      </div>

      {/* Multi-visitor section directly on #FFFFFC canvas */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]" noValidate>
        {visitors.length > 0 && (
          <div className="flex flex-col gap-[12px]">
            <p className="text-[13px] leading-[17px] font-medium text-[#8A8578]">
              {visitors.length} {visitors.length === 1 ? 'visitor added' : 'visitors added'}
            </p>

            <div className="flex flex-wrap gap-[8px]">
              {visitors.map((v) => {
                const name = `${v.firstName} ${v.lastName}`.trim()
                return (
                  <span
                    key={v.id}
                    className="inline-flex h-[32px] items-center gap-[4px] rounded-full border border-[#ECEAE2] bg-[#FAFAF5] pr-[6px] pl-[12px] text-[13px] font-medium text-[#1A1A1A]"
                  >
                    <span>{name}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveVisitor(v.id)}
                      aria-label={`Remove ${name}`}
                      className="inline-flex size-[22px] cursor-pointer items-center justify-center rounded-full text-[#8A8578] transition-colors hover:bg-[#ECEAE2] hover:text-[#1A1A1A]"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        close_small
                      </span>
                    </button>
                  </span>
                )
              })}
            </div>
          </div>
        )}

        {/* Stacked First Name & Last Name underline inputs */}
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="visitor-first-name"
              className="text-[14px] font-medium tracking-[0.02em] text-[#8A8578]"
            >
              First Name
            </label>
            <Input
              id="visitor-first-name"
              placeholder="e.g. Adewale"
              value={firstName}
              error={Boolean(validationError && !firstName.trim())}
              onChange={(e) => {
                onFirstNameChange(e.target.value)
                if (validationError) setValidationError(null)
              }}
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="visitor-last-name"
              className="text-[14px] font-medium tracking-[0.02em] text-[#8A8578]"
            >
              Last Name
            </label>
            <Input
              id="visitor-last-name"
              placeholder="e.g. Johnson"
              value={lastName}
              error={Boolean(validationError && !lastName.trim())}
              onChange={(e) => {
                onLastNameChange(e.target.value)
                if (validationError) setValidationError(null)
              }}
            />
          </div>

          {validationError && (
            <p role="alert" className="text-[13px] text-[#C24444]">
              {validationError}
            </p>
          )}
        </div>

        {/* + Add another visitor */}
        <button
          type="button"
          onClick={handleAddClick}
          className="inline-flex w-fit cursor-pointer items-center gap-[4px] text-[14px] leading-[18px] font-semibold text-[#1A1A1A] transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span>Add another visitor</span>
        </button>

        {/* Hosting an event? Toggle Row with exact Figma celebration icon */}
        {showEventToggle && onToggleEventMode && (
          <div className="flex flex-col gap-[6px]">
            <div className="flex items-center justify-between gap-[16px]">
              <label
                htmlFor="hosting-event-switch"
                className="inline-flex cursor-pointer items-center gap-[8px] text-[14px] leading-[18px] font-semibold text-[#1A1A1A]"
              >
                <span
                  className="material-symbols-outlined text-[20px] text-[#1A1A1A]"
                  aria-hidden="true"
                >
                  celebration
                </span>
                <span>Hosting an event?</span>
              </label>

              <Switch
                id="hosting-event-switch"
                checked={isEventMode}
                onCheckedChange={onToggleEventMode}
              />
            </div>

            <p className="text-[12px] leading-[16px] font-normal text-[#8A8578]">
              Generate a single shared code for large gatherings
            </p>
          </div>
        )}

        <Button type="submit" variant="primary" disabled={!canContinue} className="mt-[4px] w-full">
          {ctaLabel}
        </Button>
      </form>

      {/* Recent Visits List */}
      {onReinviteRecent && recentVisitors.length > 0 && (
        <RecentVisitsList visitors={recentVisitors} onReinvite={onReinviteRecent} />
      )}
    </div>
  )
}
