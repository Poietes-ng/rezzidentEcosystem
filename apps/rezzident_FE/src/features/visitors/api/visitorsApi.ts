import { formatPickerDate, formatPickerTime } from '../types/visitors.types'
import type {
  CreateEventCodePayload,
  GenerateVisitorCodePayload,
  GeneratedVisitorPass,
  RecentVisitor,
  ScheduleVisitPayload,
} from '../types/visitors.types'

export const INITIAL_RECENT_VISITORS: RecentVisitor[] = [
  {
    id: 'rv-1',
    firstName: 'Mamah Ifeoma',
    lastName: 'Clara',
    lastVisitedLabel: '2 days ago',
    defaultPurpose: 'Personal Guest / Family Visit',
  },
  {
    id: 'rv-2',
    firstName: 'Ugochi',
    lastName: 'Nneoma',
    lastVisitedLabel: '2 weeks ago',
    defaultPurpose: 'Personal Guest / Family Visit',
  },
  {
    id: 'rv-3',
    firstName: 'Emeka',
    lastName: 'Njoku',
    lastVisitedLabel: '3 weeks ago',
    defaultPurpose: 'Home Service',
  },
]

function randomCode(prefix: string): string {
  const num = Math.floor(1000 + Math.random() * 9000)
  return `${prefix}-${num}`
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export async function generateVisitorCode(
  payload: GenerateVisitorCodePayload,
): Promise<GeneratedVisitorPass> {
  await delay(650)

  return {
    id: `pass-${Date.now()}`,
    code: randomCode('RZD'),
    mode: 'visitor',
    visitorNames: payload.visitors.map((v) => `${v.firstName.trim()} ${v.lastName.trim()}`.trim()),
    reasonForVisit: payload.reasonForVisit,
    durationLabel: payload.durationLabel,
    createdAt: new Date().toISOString(),
  }
}

export async function createEventAccessCode(
  payload: CreateEventCodePayload,
): Promise<GeneratedVisitorPass> {
  await delay(750)

  return {
    id: `evt-${Date.now()}`,
    code: randomCode('EVT'),
    mode: 'event',
    visitorNames: [],
    eventName: payload.eventName.trim(),
    guestLimit: payload.guestCount,
    reasonForVisit: 'Hosted Event',
    visitDateLabel: formatPickerDate(payload.eventDate),
    timeWindowLabel: `${formatPickerTime(payload.eventStarts)} – ${formatPickerTime(payload.eventEnds)}`,
    durationLabel: `${formatPickerTime(payload.eventStarts)} – ${formatPickerTime(payload.eventEnds)}`,
    createdAt: new Date().toISOString(),
  }
}

export async function scheduleVisitorAccess(
  payload: ScheduleVisitPayload,
): Promise<GeneratedVisitorPass> {
  await delay(700)

  return {
    id: `sch-${Date.now()}`,
    code: randomCode('SCH'),
    mode: 'scheduled',
    visitorNames: payload.visitors.map((v) => `${v.firstName.trim()} ${v.lastName.trim()}`.trim()),
    reasonForVisit: payload.reasonForVisit,
    visitDateLabel: formatPickerDate(payload.visitDate),
    durationLabel: payload.durationLabel,
    createdAt: new Date().toISOString(),
  }
}
