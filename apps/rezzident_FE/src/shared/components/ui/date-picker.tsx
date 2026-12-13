import { useEffect, useState } from 'react'
import { Button } from './button'
import type { KeyboardEvent, ReactNode } from 'react'
import { cn } from '#/shared/utils/cn'

export interface DatePickerProps {
  value?: string
  minYear?: number
  maxYear?: number
  onChange?: (isoDate: string) => void
  onApply: (isoDate: string) => void
  applyLabel?: string
  className?: string
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

const APPLY_BTN_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

interface DateParts {
  year: number
  month: number
  day: number
}

function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
}

function clampDay(year: number, monthIndex: number, day: number): number {
  const maxDay = getDaysInMonth(year, monthIndex)
  return Math.min(maxDay, Math.max(1, day))
}

function parseIsoOrDefault(value: string | undefined, minYear: number, maxYear: number): DateParts {
  if (value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
    if (match) {
      const year = Math.min(maxYear, Math.max(minYear, Number(match[1])))
      const month = Math.min(11, Math.max(0, Number(match[2]) - 1))
      const day = clampDay(year, month, Number(match[3]))
      return { year, month, day }
    }
  }
  const fallbackYear = Math.min(maxYear, Math.max(minYear, 2026))
  return { year: fallbackYear, month: 6, day: 15 }
}

function toIsoDate(parts: DateParts): string {
  const y = String(parts.year).padStart(4, '0')
  const m = String(parts.month + 1).padStart(2, '0')
  const d = String(parts.day).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function wrapValue(val: number, min: number, max: number): number {
  const span = max - min + 1
  return ((((val - min) % span) + span) % span) + min
}

export function DatePicker({
  value,
  minYear = 2020,
  maxYear = 2035,
  onChange,
  onApply,
  applyLabel = 'Apply',
  className,
}: DatePickerProps): ReactNode {
  const [parts, setParts] = useState<DateParts>(() => parseIsoOrDefault(value, minYear, maxYear))

  useEffect(() => {
    if (value) {
      setParts(parseIsoOrDefault(value, minYear, maxYear))
    }
  }, [value, minYear, maxYear])

  const maxDay = getDaysInMonth(parts.year, parts.month)

  function updateParts(next: DateParts): void {
    const clamped: DateParts = {
      year: Math.min(maxYear, Math.max(minYear, next.year)),
      month: wrapValue(next.month, 0, 11),
      day: clampDay(
        Math.min(maxYear, Math.max(minYear, next.year)),
        wrapValue(next.month, 0, 11),
        next.day,
      ),
    }
    setParts(clamped)
    onChange?.(toIsoDate(clamped))
  }

  function stepDay(delta: number): void {
    updateParts({ ...parts, day: wrapValue(parts.day + delta, 1, maxDay) })
  }

  function stepMonth(delta: number): void {
    const nextMonth = wrapValue(parts.month + delta, 0, 11)
    updateParts({ ...parts, month: nextMonth, day: clampDay(parts.year, nextMonth, parts.day) })
  }

  function stepYear(delta: number): void {
    const nextYear = Math.min(maxYear, Math.max(minYear, parts.year + delta))
    updateParts({ ...parts, year: nextYear, day: clampDay(nextYear, parts.month, parts.day) })
  }

  function handleColumnKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
    stepper: (delta: number) => void,
  ): void {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      stepper(-1)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      stepper(1)
    }
  }

  const prevDay = wrapValue(parts.day - 1, 1, maxDay)
  const prevDay2 = wrapValue(parts.day - 2, 1, maxDay)
  const nextDay = wrapValue(parts.day + 1, 1, maxDay)
  const nextDay2 = wrapValue(parts.day + 2, 1, maxDay)

  const prevMonth = wrapValue(parts.month - 1, 0, 11)
  const prevMonth2 = wrapValue(parts.month - 2, 0, 11)
  const nextMonth = wrapValue(parts.month + 1, 0, 11)
  const nextMonth2 = wrapValue(parts.month + 2, 0, 11)

  const prevYear = parts.year > minYear ? parts.year - 1 : null
  const prevYear2 = parts.year - 1 > minYear ? parts.year - 2 : null
  const nextYear = parts.year < maxYear ? parts.year + 1 : null
  const nextYear2 = parts.year + 1 < maxYear ? parts.year + 2 : null

  return (
    <div className={cn('flex w-full flex-col', className)}>
      <div className="font-dmsans text-warmGray grid grid-cols-3 text-center text-[11px] font-semibold tracking-wider uppercase">
        <span>DAY</span>
        <span>MONTH</span>
        <span>YEAR</span>
      </div>

      <div className="relative mt-3 grid grid-cols-3 items-center py-2 text-center select-none">
        {/* Highlight band for selected center row */}
        <div
          aria-hidden="true"
          className="bg-offWhite pointer-events-none absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 rounded-xl"
        />

        {/* Day Column */}
        <div
          role="spinbutton"
          tabIndex={0}
          aria-label="Day"
          aria-valuemin={1}
          aria-valuemax={maxDay}
          aria-valuenow={parts.day}
          onKeyDown={(e) => handleColumnKeyDown(e, stepDay)}
          className="focus-visible:ring-actionDark relative z-10 flex flex-col items-center gap-1.5 rounded-lg py-1 focus-visible:ring-2 focus-visible:outline-none"
        >
          <button
            type="button"
            onClick={() => stepDay(-2)}
            className="text-mutedOlive/60 cursor-pointer text-[13px]"
          >
            {prevDay2}
          </button>
          <button
            type="button"
            onClick={() => stepDay(-1)}
            aria-label="Previous day"
            className="text-mutedOlive cursor-pointer text-[16px]"
          >
            {prevDay}
          </button>
          <span className="font-dmsans text-actionDark py-1 text-[22px] leading-7 font-bold">
            {parts.day}
          </span>
          <button
            type="button"
            onClick={() => stepDay(1)}
            aria-label="Next day"
            className="text-mutedOlive cursor-pointer text-[16px]"
          >
            {nextDay}
          </button>
          <button
            type="button"
            onClick={() => stepDay(2)}
            className="text-mutedOlive/60 cursor-pointer text-[13px]"
          >
            {nextDay2}
          </button>
        </div>

        {/* Month Column */}
        <div
          role="spinbutton"
          tabIndex={0}
          aria-label="Month"
          aria-valuemin={1}
          aria-valuemax={12}
          aria-valuenow={parts.month + 1}
          aria-valuetext={MONTHS[parts.month]}
          onKeyDown={(e) => handleColumnKeyDown(e, stepMonth)}
          className="focus-visible:ring-actionDark relative z-10 flex flex-col items-center gap-1.5 rounded-lg py-1 focus-visible:ring-2 focus-visible:outline-none"
        >
          <button
            type="button"
            onClick={() => stepMonth(-2)}
            className="text-mutedOlive/60 cursor-pointer text-[13px]"
          >
            {MONTHS[prevMonth2]}
          </button>
          <button
            type="button"
            onClick={() => stepMonth(-1)}
            aria-label="Previous month"
            className="text-mutedOlive cursor-pointer text-[16px]"
          >
            {MONTHS[prevMonth]}
          </button>
          <span className="font-dmsans text-actionDark py-1 text-[22px] leading-7 font-bold">
            {MONTHS[parts.month]}
          </span>
          <button
            type="button"
            onClick={() => stepMonth(1)}
            aria-label="Next month"
            className="text-mutedOlive cursor-pointer text-[16px]"
          >
            {MONTHS[nextMonth]}
          </button>
          <button
            type="button"
            onClick={() => stepMonth(2)}
            className="text-mutedOlive/60 cursor-pointer text-[13px]"
          >
            {MONTHS[nextMonth2]}
          </button>
        </div>

        {/* Year Column */}
        <div
          role="spinbutton"
          tabIndex={0}
          aria-label="Year"
          aria-valuemin={minYear}
          aria-valuemax={maxYear}
          aria-valuenow={parts.year}
          onKeyDown={(e) => handleColumnKeyDown(e, stepYear)}
          className="focus-visible:ring-actionDark relative z-10 flex flex-col items-center gap-1.5 rounded-lg py-1 focus-visible:ring-2 focus-visible:outline-none"
        >
          <button
            type="button"
            disabled={!prevYear2}
            onClick={() => stepYear(-2)}
            className="text-mutedOlive/60 min-h-[20px] cursor-pointer text-[13px] disabled:cursor-default"
          >
            {prevYear2 ?? ''}
          </button>
          <button
            type="button"
            disabled={!prevYear}
            onClick={() => stepYear(-1)}
            aria-label="Previous year"
            className="text-mutedOlive min-h-[24px] cursor-pointer text-[16px] disabled:cursor-default"
          >
            {prevYear ?? ''}
          </button>
          <span className="font-dmsans text-actionDark py-1 text-[22px] leading-7 font-bold">
            {parts.year}
          </span>
          <button
            type="button"
            disabled={!nextYear}
            onClick={() => stepYear(1)}
            aria-label="Next year"
            className="text-mutedOlive min-h-[24px] cursor-pointer text-[16px] disabled:cursor-default"
          >
            {nextYear ?? ''}
          </button>
          <button
            type="button"
            disabled={!nextYear2}
            onClick={() => stepYear(2)}
            className="text-mutedOlive/60 min-h-[20px] cursor-pointer text-[13px] disabled:cursor-default"
          >
            {nextYear2 ?? ''}
          </button>
        </div>
      </div>

      <Button
        variant="primary"
        onClick={() => onApply(toIsoDate(parts))}
        className="mt-5 w-full"
        buttonStyle={APPLY_BTN_STYLE}
      >
        {applyLabel}
      </Button>
    </div>
  )
}
