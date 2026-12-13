import * as React from 'react'
import { cn } from '../../utils/cn'

export interface WheelOption<T extends string | number = string | number> {
  value: T
  label: string
}

export interface WheelColumnProps<T extends string | number = string | number> {
  label: string
  options: Array<WheelOption<T>>
  value: T
  onChange: (value: T) => void
  className?: string
}

const ITEM_HEIGHT = 40

export function WheelColumn<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: WheelColumnProps<T>) {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const scrollTimeoutRef = React.useRef<number | null>(null)
  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  )

  React.useEffect(() => {
    const el = listRef.current
    if (!el) return
    const targetTop = selectedIndex * ITEM_HEIGHT
    if (Math.abs(el.scrollTop - targetTop) > 2) {
      el.scrollTo({ top: targetTop, behavior: 'smooth' })
    }
  }, [selectedIndex])

  React.useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  const handleScroll = () => {
    if (scrollTimeoutRef.current !== null) {
      window.clearTimeout(scrollTimeoutRef.current)
    }
    scrollTimeoutRef.current = window.setTimeout(() => {
      const el = listRef.current
      if (!el) return
      const idx = Math.round(el.scrollTop / ITEM_HEIGHT)
      const clamped = Math.min(Math.max(idx, 0), options.length - 1)
      const next = options.at(clamped)
      if (next && next.value !== value) {
        onChange(next.value)
      }
    }, 80)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = options.at(Math.min(selectedIndex + 1, options.length - 1))
      if (next) onChange(next.value)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = options.at(Math.max(selectedIndex - 1, 0))
      if (prev) onChange(prev.value)
    }
  }

  return (
    <div className={cn('flex flex-1 flex-col items-center gap-[8px]', className)}>
      <span className="font-dmsans text-[11px] font-semibold tracking-[0.08em] text-[#8A8578] uppercase">
        {label}
      </span>

      <div className="relative h-[160px] w-full overflow-hidden rounded-[12px] bg-[#FAFAF5]">
        {/* Center selection highlight band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[6px] top-1/2 z-10 h-[40px] -translate-y-1/2 rounded-[8px] border border-[#E5E2DC] bg-white/90 shadow-xs"
        />

        {/* Top & bottom fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[48px] bg-gradient-to-b from-[#FAFAF5] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[48px] bg-gradient-to-t from-[#FAFAF5] to-transparent"
        />

        <div
          ref={listRef}
          role="listbox"
          tabIndex={0}
          aria-label={label}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          className="hide-scrollbar relative z-10 h-full snap-y snap-mandatory overflow-y-auto py-[60px] focus:outline-none"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value
            return (
              <button
                key={String(opt.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onChange(opt.value)}
                className={cn(
                  'font-dmsans flex h-[40px] w-full cursor-pointer snap-center items-center justify-center text-[16px] transition-colors',
                  isSelected
                    ? 'font-bold text-[#1A1A1A]'
                    : 'font-medium text-[#9A9488] hover:text-[#5C584F]',
                )}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ── DatePicker (DAY | MONTH | YEAR) ── */

export interface DatePickerValue {
  day: number
  month: number // 1-12
  year: number
}

export interface DatePickerProps {
  value: DatePickerValue
  onChange: (value: DatePickerValue) => void
  minYear?: number
  maxYear?: number
  className?: string
}

const MONTHS = [
  { value: 1, label: 'Jan' },
  { value: 2, label: 'Feb' },
  { value: 3, label: 'Mar' },
  { value: 4, label: 'Apr' },
  { value: 5, label: 'May' },
  { value: 6, label: 'Jun' },
  { value: 7, label: 'Jul' },
  { value: 8, label: 'Aug' },
  { value: 9, label: 'Sep' },
  { value: 10, label: 'Oct' },
  { value: 11, label: 'Nov' },
  { value: 12, label: 'Dec' },
]

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function DatePicker({
  value,
  onChange,
  minYear = new Date().getFullYear(),
  maxYear = new Date().getFullYear() + 3,
  className,
}: DatePickerProps) {
  const daysCount = getDaysInMonth(value.year, value.month)
  const dayOptions = React.useMemo(
    () =>
      Array.from({ length: daysCount }, (_, i) => {
        const d = i + 1
        return { value: d, label: String(d).padStart(2, '0') }
      }),
    [daysCount],
  )

  const yearOptions = React.useMemo(() => {
    const years: Array<WheelOption<number>> = []
    for (let y = minYear; y <= maxYear; y += 1) {
      years.push({ value: y, label: String(y) })
    }
    return years
  }, [minYear, maxYear])

  const updateDate = (patch: Partial<DatePickerValue>) => {
    const nextYear = patch.year ?? value.year
    const nextMonth = patch.month ?? value.month
    const maxDay = getDaysInMonth(nextYear, nextMonth)
    const nextDay = Math.min(patch.day ?? value.day, maxDay)
    onChange({ day: nextDay, month: nextMonth, year: nextYear })
  }

  return (
    <div className={cn('flex items-start gap-[10px]', className)}>
      <WheelColumn
        label="DAY"
        options={dayOptions}
        value={Math.min(value.day, daysCount)}
        onChange={(day) => updateDate({ day })}
      />
      <WheelColumn
        label="MONTH"
        options={MONTHS}
        value={value.month}
        onChange={(month) => updateDate({ month })}
      />
      <WheelColumn
        label="YEAR"
        options={yearOptions}
        value={value.year}
        onChange={(year) => updateDate({ year })}
      />
    </div>
  )
}

/* ── TimePicker (HOUR | MINUTE | AM/PM) ── */

export interface TimePickerValue {
  hour: number // 1-12
  minute: number // 0-59
  period: 'AM' | 'PM'
}

export interface TimePickerProps {
  value: TimePickerValue
  onChange: (value: TimePickerValue) => void
  minuteStep?: number
  className?: string
}

const HOURS: Array<WheelOption<number>> = Array.from({ length: 12 }, (_, i) => ({
  value: i + 1,
  label: String(i + 1).padStart(2, '0'),
}))

const PERIODS: Array<WheelOption<'AM' | 'PM'>> = [
  { value: 'AM', label: 'AM' },
  { value: 'PM', label: 'PM' },
]

export function TimePicker({ value, onChange, minuteStep = 5, className }: TimePickerProps) {
  const minutes = React.useMemo(() => {
    const list: Array<WheelOption<number>> = []
    for (let m = 0; m < 60; m += minuteStep) {
      list.push({ value: m, label: String(m).padStart(2, '0') })
    }
    return list
  }, [minuteStep])

  return (
    <div className={cn('flex items-start gap-[10px]', className)}>
      <WheelColumn
        label="HOUR"
        options={HOURS}
        value={value.hour}
        onChange={(hour) => onChange({ ...value, hour })}
      />
      <WheelColumn
        label="MINUTE"
        options={minutes}
        value={value.minute}
        onChange={(minute) => onChange({ ...value, minute })}
      />
      <WheelColumn
        label="AM/PM"
        options={PERIODS}
        value={value.period}
        onChange={(period) => onChange({ ...value, period })}
      />
    </div>
  )
}

/* ── DurationPicker (DAYS | HOURS | MINUTES) ── */

export interface DurationPickerValue {
  days: number
  hours: number
  minutes: number
}

export interface DurationPickerProps {
  value: DurationPickerValue
  onChange: (value: DurationPickerValue) => void
  maxDays?: number
  className?: string
}

export function DurationPicker({ value, onChange, maxDays = 14, className }: DurationPickerProps) {
  const dayOptions = React.useMemo(
    () =>
      Array.from({ length: maxDays + 1 }, (_, i) => ({
        value: i,
        label: String(i).padStart(2, '0'),
      })),
    [maxDays],
  )

  const hourOptions = React.useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        value: i,
        label: String(i).padStart(2, '0'),
      })),
    [],
  )

  const minuteOptions = React.useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        value: i * 5,
        label: String(i * 5).padStart(2, '0'),
      })),
    [],
  )

  return (
    <div className={cn('flex items-start gap-[10px]', className)}>
      <WheelColumn
        label="DAYS"
        options={dayOptions}
        value={value.days}
        onChange={(days) => onChange({ ...value, days })}
      />
      <WheelColumn
        label="HOURS"
        options={hourOptions}
        value={value.hours}
        onChange={(hours) => onChange({ ...value, hours })}
      />
      <WheelColumn
        label="MINUTES"
        options={minuteOptions}
        value={value.minutes}
        onChange={(minutes) => onChange({ ...value, minutes })}
      />
    </div>
  )
}
