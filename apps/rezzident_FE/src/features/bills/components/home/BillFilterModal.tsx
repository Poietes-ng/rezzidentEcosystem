import { colors } from '@rezzident/design-tokens'
import { useEffect, useState } from 'react'
import { MAX_BILL_AMOUNT } from '../../types/bills.types'
import { formatBillAmount, formatCompactNaira } from '../../utils/formatBillAmount'
import { CustomDateRangeFields } from '../export/CustomDateRangeFields'
import type { ReactNode } from 'react'
import type { CustomDateFieldKey } from '../export/CustomDateRangeFields'
import type { DatePreset } from '../../types/bills.types'
import { Button, DatePicker, Modal, RangeSlider } from '#/shared/components/ui'
import { cn } from '#/shared/utils/cn'

export interface BillFilterValues {
  datePreset?: DatePreset
  from?: string
  to?: string
  maxAmount?: number
}

export interface BillFilterModalProps {
  open: boolean
  initialValues: BillFilterValues
  onApply: (values: BillFilterValues) => void
  onReset: () => void
  onClose: () => void
}

const DATE_OPTIONS: readonly { value: DatePreset; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'last-7-days', label: 'Last 7 days' },
  { value: 'last-30-days', label: 'Last 30 days' },
  { value: 'custom', label: 'Custom' },
]

const MODAL_BTN_STYLE = {
  height: '48px',
  minHeight: '48px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

const RESET_BTN_STYLE = {
  ...MODAL_BTN_STYLE,
  bgColor: colors.lightCream,
  borderColor: colors.stoneEdge,
}

export function BillFilterModal({
  open,
  initialValues,
  onApply,
  onReset,
  onClose,
}: BillFilterModalProps): ReactNode {
  const [datePreset, setDatePreset] = useState<DatePreset | undefined>(initialValues.datePreset)
  const [from, setFrom] = useState<string>(initialValues.from ?? '')
  const [to, setTo] = useState<string>(initialValues.to ?? '')
  const [maxAmount, setMaxAmount] = useState<number>(initialValues.maxAmount ?? MAX_BILL_AMOUNT)
  const [activeDateField, setActiveDateField] = useState<CustomDateFieldKey | null>(null)

  useEffect(() => {
    if (open) {
      setDatePreset(initialValues.datePreset)
      setFrom(initialValues.from ?? '')
      setTo(initialValues.to ?? '')
      setMaxAmount(initialValues.maxAmount ?? MAX_BILL_AMOUNT)
      setActiveDateField(null)
    }
  }, [
    open,
    initialValues.datePreset,
    initialValues.from,
    initialValues.to,
    initialValues.maxAmount,
  ])

  function handleApplyCustomDate(isoDate: string): void {
    if (activeDateField === 'from') setFrom(isoDate)
    else if (activeDateField === 'to') setTo(isoDate)
    setActiveDateField(null)
  }

  function handleModalClose(): void {
    if (activeDateField) {
      setActiveDateField(null)
      return
    }
    onClose()
  }

  function handleReset(): void {
    setDatePreset(undefined)
    setFrom('')
    setTo('')
    setMaxAmount(MAX_BILL_AMOUNT)
    onReset()
    onClose()
  }

  function handleApply(): void {
    const next: BillFilterValues = {}
    if (datePreset) {
      next.datePreset = datePreset
      if (datePreset === 'custom') {
        if (from) next.from = from
        if (to) next.to = to
      }
    }
    if (maxAmount < MAX_BILL_AMOUNT) {
      next.maxAmount = maxAmount
    }
    onApply(next)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleModalClose}
      titleId="bill-filter-modal-title"
      className="max-w-[360px]"
    >
      <div className="flex flex-col rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2
            id="bill-filter-modal-title"
            className="font-dmsans text-actionDark text-[20px] leading-7 font-bold"
          >
            Filter by Date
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
            value={activeDateField === 'from' ? from : to}
            onApply={handleApplyCustomDate}
            className="mt-4"
          />
        ) : (
          <>
            <fieldset className="mt-4 flex flex-col gap-3">
              <legend className="sr-only">Filter by Date</legend>
              {DATE_OPTIONS.map((option) => {
                const isSelected = datePreset === option.value
                return (
                  <label
                    key={option.value}
                    className="font-dmsans text-actionDark flex cursor-pointer items-center gap-3 text-[15px]"
                  >
                    <input
                      type="radio"
                      name="bill-date-preset"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => setDatePreset(option.value)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                        isSelected ? 'border-actionDark' : 'border-actionDark/70',
                      )}
                    >
                      {isSelected && <span className="bg-actionDark h-2.5 w-2.5 rounded-full" />}
                    </span>
                    <span>{option.label}</span>
                  </label>
                )
              })}
            </fieldset>

            {datePreset === 'custom' && (
              <CustomDateRangeFields
                from={from || undefined}
                to={to || undefined}
                isRangeInvalid={Boolean(from && to && from > to)}
                onSelectField={setActiveDateField}
              />
            )}

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-dmsans text-actionDark text-[18px] leading-6 font-bold">
                  Amount
                </h3>
                {maxAmount < MAX_BILL_AMOUNT && (
                  <span className="font-dmsans text-warmGray text-[13px] font-medium">
                    Up to {formatBillAmount(maxAmount)}
                  </span>
                )}
              </div>
              <RangeSlider
                id="bill-amount-slider"
                min={0}
                max={MAX_BILL_AMOUNT}
                step={50_000}
                value={maxAmount}
                onChange={setMaxAmount}
                minLabel={formatCompactNaira(0)}
                maxLabel={formatCompactNaira(MAX_BILL_AMOUNT)}
                ariaLabel="Maximum bill amount"
                valueText={formatBillAmount(maxAmount)}
                className="mt-3"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                variant="secondary"
                onClick={handleReset}
                className="w-full"
                buttonStyle={RESET_BTN_STYLE}
              >
                Reset
              </Button>
              <Button
                variant="primary"
                onClick={handleApply}
                className="w-full"
                buttonStyle={MODAL_BTN_STYLE}
              >
                Apply
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
