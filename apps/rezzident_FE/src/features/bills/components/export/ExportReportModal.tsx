import { useState } from 'react'
import { formatPickerDate } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import type { DatePreset, GenerateReportParams, ReportCategory } from '../../types/bills.types'
import { Button, DatePicker, Modal, ServerDowntimeError } from '#/shared/components/ui'
import { cn } from '#/shared/utils/cn'

export interface ExportReportModalProps {
  open: boolean
  params: GenerateReportParams
  matchingBillCount: number
  hasGenerateError: boolean
  isSubmitting: boolean
  onSelectCategory: (category: ReportCategory) => void
  onSelectPreset: (preset: DatePreset) => void
  onChangeCustomRange: (from?: string, to?: string) => void
  onGenerate: () => void
  onDismissError: () => void
  onClose: () => void
}

const CATEGORIES: readonly { id: ReportCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'due', label: 'Due' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'paid', label: 'Paid' },
]

const DATE_PRESETS: readonly { value: DatePreset; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'last-7-days', label: 'Last 7 days' },
  { value: 'last-30-days', label: 'Last 30 days' },
  { value: 'custom', label: 'Custom' },
]

const GENERATE_BTN_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

export function ExportReportModal({
  open,
  params,
  matchingBillCount,
  hasGenerateError,
  isSubmitting,
  onSelectCategory,
  onSelectPreset,
  onChangeCustomRange,
  onGenerate,
  onDismissError,
  onClose,
}: ExportReportModalProps): ReactNode {
  const [activeDateField, setActiveDateField] = useState<'from' | 'to' | null>(null)

  const isCustom = params.datePreset === 'custom'
  const hasBothCustomDates = Boolean(params.from && params.to)
  const isCustomRangeInvalid = Boolean(params.from && params.to && params.from > params.to)
  const showNoBillsWarning =
    (!isCustom || (hasBothCustomDates && !isCustomRangeInvalid)) && matchingBillCount === 0
  const isGenerateDisabled =
    isSubmitting ||
    (isCustom && (!hasBothCustomDates || isCustomRangeInvalid)) ||
    matchingBillCount === 0

  function handleApplyDate(isoDate: string): void {
    if (activeDateField === 'from') {
      onChangeCustomRange(isoDate, params.to)
    } else if (activeDateField === 'to') {
      onChangeCustomRange(params.from, isoDate)
    }
    setActiveDateField(null)
  }

  function handleModalClose(): void {
    if (activeDateField) {
      setActiveDateField(null)
      return
    }
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleModalClose}
      titleId="export-report-title"
      className="max-w-[360px]"
    >
      <div className="flex flex-col gap-3">
        {hasGenerateError && !activeDateField && (
          <ServerDowntimeError
            title="Report generation failed"
            description="We couldn't generate the Bills report for the selected date range. Please try again or contact support if the issue persists."
            buttonText="Retry"
            buttonTextColor="dark"
            onRetry={onGenerate}
            onClose={onDismissError}
          />
        )}

        <div className="flex flex-col rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h2
              id="export-report-title"
              className="font-dmsans text-actionDark text-[20px] leading-7 font-bold"
            >
              Export Bill Report
            </h2>
            <button
              type="button"
              onClick={handleModalClose}
              aria-label="Close"
              className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {activeDateField ? (
            <DatePicker
              value={activeDateField === 'from' ? params.from : params.to}
              onApply={handleApplyDate}
              className="mt-4"
            />
          ) : (
            <>
              <p className="font-dmsans text-warmGray mt-1.5 text-[14px] leading-5">
                Select a bill category and date range to generate your report.
              </p>

              <div
                role="tablist"
                aria-label="Report bill category"
                className="mt-4 flex items-center justify-between gap-1"
              >
                {CATEGORIES.map((cat) => {
                  const isSelected = params.category === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => onSelectCategory(cat.id)}
                      className={cn(
                        'font-dmsans focus-visible:ring-actionDark inline-flex h-8 cursor-pointer items-center justify-center rounded-[8px] px-2.5 text-[13px] transition-colors focus-visible:ring-2 focus-visible:outline-none',
                        isSelected
                          ? 'bg-black font-semibold text-white'
                          : 'text-warmGray hover:text-actionDark font-medium',
                      )}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              <fieldset className="mt-4 flex flex-col gap-3">
                <legend className="sr-only">Report date range</legend>
                {DATE_PRESETS.map((opt) => {
                  const isSelected = params.datePreset === opt.value
                  return (
                    <label
                      key={opt.value}
                      className="font-dmsans text-actionDark flex cursor-pointer items-center gap-3 text-[15px]"
                    >
                      <input
                        type="radio"
                        name="export-date-preset"
                        value={opt.value}
                        checked={isSelected}
                        onChange={() => onSelectPreset(opt.value)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                          isSelected ? 'border-actionDark' : 'border-actionDark/70',
                        )}
                      >
                        {isSelected && <span className="bg-actionDark h-2.5 w-2.5 rounded-full" />}
                      </span>
                      <span>{opt.label}</span>
                    </label>
                  )
                })}
              </fieldset>

              {isCustom && (
                <div className="mt-4 flex flex-col gap-3">
                  {[
                    {
                      key: 'from' as const,
                      label: 'From',
                      placeholder: 'Select start date',
                      value: params.from,
                    },
                    {
                      key: 'to' as const,
                      label: 'To',
                      placeholder: 'Select end date',
                      value: params.to,
                    },
                  ].map((field) => (
                    <div key={field.key} className="flex flex-col gap-1">
                      <span className="font-dmsans text-warmGray text-[13px]">{field.label}</span>
                      <button
                        type="button"
                        onClick={() => setActiveDateField(field.key)}
                        aria-label={
                          field.label === 'From' ? 'Select start date' : 'Select end date'
                        }
                        className="border-mutedOlive focus-visible:border-actionYellow flex h-11 w-full cursor-pointer items-center justify-between border-b bg-transparent text-left outline-none"
                      >
                        <span
                          className={cn(
                            'font-dmsans text-[15px]',
                            field.value ? 'text-actionDark font-medium' : 'text-slateGray',
                          )}
                        >
                          {field.value ? formatPickerDate(field.value) : field.placeholder}
                        </span>
                        <span
                          className="material-symbols-outlined text-actionDark text-[20px]"
                          aria-hidden="true"
                        >
                          calendar_today
                        </span>
                      </button>
                    </div>
                  ))}
                  {isCustomRangeInvalid && (
                    <p role="alert" className="font-dmsans text-errorRed text-[13px] leading-5">
                      End date must be on or after the start date.
                    </p>
                  )}
                </div>
              )}

              {showNoBillsWarning && (
                <p
                  role="status"
                  className="font-dmsans text-warningGold mt-4 text-[13px] leading-5"
                >
                  There are no bills for the selected duration. Please try a different date range.
                </p>
              )}

              <Button
                variant="primary"
                disabled={isGenerateDisabled}
                aria-disabled={isGenerateDisabled}
                onClick={onGenerate}
                className="mt-5 w-full"
                buttonStyle={GENERATE_BTN_STYLE}
              >
                Generate Report
              </Button>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
