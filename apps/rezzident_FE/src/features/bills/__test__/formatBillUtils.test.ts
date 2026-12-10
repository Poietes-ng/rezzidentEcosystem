import { describe, expect, it } from 'vitest'
import { formatAmountRange, formatBillAmount, formatCompactNaira } from '../utils/formatBillAmount'
import {
  formatBillDate,
  formatBillTime,
  formatDatePresetLabel,
  formatPickerDate,
} from '../utils/formatBillDate'
import { validateBillsSearch } from '../utils/validateBillsSearch'

describe('formatBillAmount', () => {
  it('formats whole Naira amounts without trailing .00', () => {
    expect(formatBillAmount(0)).toBe('₦0')
    expect(formatBillAmount(1500)).toBe('₦1,500')
    expect(formatBillAmount(12500)).toBe('₦12,500')
    expect(formatBillAmount(45000)).toBe('₦45,000')
    expect(formatBillAmount(900000)).toBe('₦900,000')
  })

  it('formats compact slider boundary labels', () => {
    expect(formatCompactNaira(0)).toBe('₦0')
    expect(formatCompactNaira(10_000_000)).toBe('₦10M')
    expect(formatCompactNaira(500_000)).toBe('₦500K')
  })

  it('formats amount range summary with en-dash', () => {
    expect(formatAmountRange(900_000)).toBe('₦0–₦900,000')
  })
})

describe('formatBillDate', () => {
  it('formats bill dates as "15 Jul, 2026"', () => {
    expect(formatBillDate('2026-07-15')).toBe('15 Jul, 2026')
    expect(formatBillDate('2026-04-13')).toBe('13 Apr, 2026')
  })

  it('formats picker dates without comma as "19 Jul 2026"', () => {
    expect(formatPickerDate('2026-07-19')).toBe('19 Jul 2026')
  })

  it('formats UTC timestamps as "2:22 PM"', () => {
    expect(formatBillTime('2026-04-13T14:22:00Z')).toBe('2:22 PM')
    expect(formatBillTime('2026-04-13T09:05:00Z')).toBe('9:05 AM')
  })

  it('formats date preset labels including custom range', () => {
    expect(formatDatePresetLabel('today')).toBe('Today')
    expect(formatDatePresetLabel('last-7-days')).toBe('Last 7 days')
    expect(formatDatePresetLabel('last-30-days')).toBe('Last 30 days')
    expect(formatDatePresetLabel('custom', '2026-07-19', '2026-07-21')).toBe(
      '19 Jul 2026 – 21 Jul 2026',
    )
  })
})

describe('validateBillsSearch', () => {
  it('validates allowed search params and strips invalid values', () => {
    expect(
      validateBillsSearch({
        tab: 'overdue',
        q: 'Estate',
        datePreset: 'last-7-days',
        maxAmount: '900000',
      }),
    ).toEqual({
      tab: 'overdue',
      q: 'Estate',
      datePreset: 'last-7-days',
      maxAmount: 900000,
    })

    expect(
      validateBillsSearch({
        tab: 'invalid',
        q: '',
        datePreset: 'nope',
        maxAmount: -50,
      }),
    ).toEqual({})
  })
})
