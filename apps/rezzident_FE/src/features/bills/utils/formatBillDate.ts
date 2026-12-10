import type { DatePreset } from '../types/bills.types'

const SHORT_MONTHS = [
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

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

interface ParsedDateParts {
  year: number
  monthIndex: number
  day: number
}

function parseDateParts(dateInput: string | Date): ParsedDateParts | null {
  if (typeof dateInput === 'string') {
    const match = DATE_ONLY_PATTERN.exec(dateInput.trim())
    if (match) {
      const year = Number(match[1])
      const monthIndex = Number(match[2]) - 1
      const day = Number(match[3])
      if (monthIndex >= 0 && monthIndex < 12 && day >= 1 && day <= 31) {
        return { year, monthIndex, day }
      }
      return null
    }
  }

  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(d.getTime())) return null

  return {
    year: d.getUTCFullYear(),
    monthIndex: d.getUTCMonth(),
    day: d.getUTCDate(),
  }
}

/** Formats a date as "15 Jul, 2026" for bill cards and details. */
export function formatBillDate(dateInput: string | Date): string {
  const parts = parseDateParts(dateInput)
  if (!parts) return typeof dateInput === 'string' ? dateInput : ''
  return `${parts.day} ${SHORT_MONTHS[parts.monthIndex]}, ${parts.year}`
}

/** Formats a date as "19 Jul 2026" (without comma) for custom duration fields. */
export function formatPickerDate(dateInput: string | Date): string {
  const parts = parseDateParts(dateInput)
  if (!parts) return typeof dateInput === 'string' ? dateInput : ''
  return `${parts.day} ${SHORT_MONTHS[parts.monthIndex]} ${parts.year}`
}

/** Formats a timestamp as "2:22 PM" for paid bill details and receipts. */
export function formatBillTime(dateInput: string | Date): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(d.getTime())) return typeof dateInput === 'string' ? dateInput : ''

  let hours = d.getUTCHours()
  const minutes = String(d.getUTCMinutes()).padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'
  hours = hours % 12
  hours = hours === 0 ? 12 : hours

  return `${hours}:${minutes} ${period}`
}

export function formatDatePresetLabel(preset: DatePreset, from?: string, to?: string): string {
  if (preset === 'today') return 'Today'
  if (preset === 'last-7-days') return 'Last 7 days'
  if (preset === 'last-30-days') return 'Last 30 days'
  if (from && to) return `${formatPickerDate(from)} – ${formatPickerDate(to)}`
  if (from) return `From ${formatPickerDate(from)}`
  if (to) return `Until ${formatPickerDate(to)}`
  return 'Custom'
}
