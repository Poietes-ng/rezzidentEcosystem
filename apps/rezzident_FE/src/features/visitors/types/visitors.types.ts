import type { DatePickerValue, DurationPickerValue, TimePickerValue } from '#/shared/components/ui'

export interface VisitorEntry {
  id: string
  firstName: string
  lastName: string
}

export interface RecentVisitor {
  id: string
  firstName: string
  lastName: string
  lastVisitedLabel: string
  defaultPurpose?: string
}

export const PURPOSE_OPTIONS = [
  'Personal Guest / Family Visit',
  'Delivery',
  'Home Service',
  'Contractor / Construction',
  'Others',
] as const

export const FREQUENT_REASONS = [
  'Personal Guest / Family Visit',
  'Delivery',
  'Home Service',
] as const

export type DurationPresetValue = '1h' | '5h' | '10h' | '24h' | 'custom'

export const DURATION_PRESETS: Array<{
  value: DurationPresetValue
  label: string
  minutes: number
}> = [
  { value: '1h', label: '1 hour', minutes: 60 },
  { value: '5h', label: '5 hours', minutes: 300 },
  { value: '10h', label: '10 hours', minutes: 600 },
  { value: '24h', label: '24 hours', minutes: 1440 },
  { value: 'custom', label: 'Custom duration', minutes: 0 },
]

export const EVENT_GUEST_CHIPS = [10, 20, 50, 100] as const

export interface EventDetailsData {
  eventName: string
  eventDate: DatePickerValue | null
  eventStarts: TimePickerValue | null
  eventEnds: TimePickerValue | null
  guestCount: string
}

export interface GenerateVisitorCodePayload {
  visitors: VisitorEntry[]
  reasonForVisit: string
  durationLabel: string
  durationMinutes: number
}

export interface CreateEventCodePayload {
  eventName: string
  eventDate: DatePickerValue
  eventStarts: TimePickerValue
  eventEnds: TimePickerValue
  guestCount: number
}

export interface ScheduleVisitPayload {
  visitors: VisitorEntry[]
  reasonForVisit: string
  visitDate: DatePickerValue
  durationLabel: string
  durationMinutes: number
}

export interface GeneratedVisitorPass {
  id: string
  code: string
  mode: 'visitor' | 'event' | 'scheduled'
  visitorNames: string[]
  eventName?: string
  guestLimit?: number
  reasonForVisit: string
  visitDateLabel?: string
  timeWindowLabel?: string
  durationLabel: string
  createdAt: string
}

const MONTH_SHORT = [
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
]

export function formatPickerDate(date: DatePickerValue): string {
  const monthLabel = MONTH_SHORT[date.month - 1] ?? 'Jan'
  return `${date.day} ${monthLabel} ${date.year}`
}

export function formatPickerTime(time: TimePickerValue): string {
  const hh = String(time.hour).padStart(2, '0')
  const mm = String(time.minute).padStart(2, '0')
  return `${hh}:${mm} ${time.period}`
}

export function formatPickerDuration(duration: DurationPickerValue): string {
  const parts: string[] = []
  if (duration.days > 0) {
    parts.push(`${duration.days} ${duration.days === 1 ? 'day' : 'days'}`)
  }
  if (duration.hours > 0) {
    parts.push(`${duration.hours} ${duration.hours === 1 ? 'hr' : 'hrs'}`)
  }
  if (duration.minutes > 0) {
    parts.push(`${duration.minutes} min`)
  }
  return parts.length > 0 ? parts.join(' ') : '0 min'
}

export function getDurationMinutes(duration: DurationPickerValue): number {
  return duration.days * 1440 + duration.hours * 60 + duration.minutes
}
