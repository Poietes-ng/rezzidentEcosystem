import { describe, expect, it } from 'vitest'
import {
  createEventAccessCode,
  generateVisitorCode,
  scheduleVisitorAccess,
} from '../api/visitorsApi'
import {
  formatPickerDate,
  formatPickerDuration,
  formatPickerTime,
  getDurationMinutes,
} from '../types/visitors.types'

describe('Visitor picker formatters', () => {
  it('formats picker date, time, and duration cleanly', () => {
    expect(formatPickerDate({ day: 19, month: 7, year: 2026 })).toBe('19 Jul 2026')
    expect(formatPickerTime({ hour: 2, minute: 5, period: 'PM' })).toBe('02:05 PM')
    expect(formatPickerDuration({ days: 1, hours: 3, minutes: 15 })).toBe('1 day 3 hrs 15 min')
    expect(getDurationMinutes({ days: 1, hours: 2, minutes: 30 })).toBe(1590)
  })
})

describe('Visitor code generation APIs', () => {
  it('generates instant multi-visitor access code', async () => {
    const pass = await generateVisitorCode({
      visitors: [
        { id: '1', firstName: 'Adewale', lastName: 'Johnson' },
        { id: '2', firstName: 'Chioma', lastName: 'Okafor' },
      ],
      reasonForVisit: 'Personal Guest / Family Visit',
      durationLabel: '24 hours',
      durationMinutes: 1440,
    })

    expect(pass.code).toMatch(/^RZD-\d{4}$/)
    expect(pass.mode).toBe('visitor')
    expect(pass.visitorNames).toEqual(['Adewale Johnson', 'Chioma Okafor'])
  })

  it('creates guest-capped shared event code', async () => {
    const pass = await createEventAccessCode({
      eventName: 'Birthday Dinner',
      eventDate: { day: 19, month: 7, year: 2026 },
      eventStarts: { hour: 6, minute: 0, period: 'PM' },
      eventEnds: { hour: 11, minute: 30, period: 'PM' },
      guestCount: 50,
    })

    expect(pass.code).toMatch(/^EVT-\d{4}$/)
    expect(pass.mode).toBe('event')
    expect(pass.guestLimit).toBe(50)
    expect(pass.visitDateLabel).toBe('19 Jul 2026')
    expect(pass.timeWindowLabel).toBe('06:00 PM – 11:30 PM')
  })

  it('schedules a future visit', async () => {
    const pass = await scheduleVisitorAccess({
      visitors: [{ id: '1', firstName: 'Emeka', lastName: 'Njoku' }],
      reasonForVisit: 'Home Service',
      visitDate: { day: 25, month: 8, year: 2026 },
      durationLabel: '5 hours',
      durationMinutes: 300,
    })

    expect(pass.code).toMatch(/^SCH-\d{4}$/)
    expect(pass.mode).toBe('scheduled')
    expect(pass.visitDateLabel).toBe('25 Aug 2026')
  })
})
