import { describe, expect, it } from 'vitest'
import { INITIAL_VOUCH_RECORDS, paginateVouchHistory } from '../api/vouchApi'
import { formatVouchCode, isValidVouchCodeFormat } from '../utils/formatVouchCode'

describe('Vouch code formatting and validation', () => {
  it('auto-uppercases and formats VCH-#### codes', () => {
    expect(formatVouchCode('vch2321')).toBe('VCH-2321')
    expect(formatVouchCode('2321')).toBe('VCH-2321')
    expect(formatVouchCode('vch-232199')).toBe('VCH-2321')
    expect(formatVouchCode('vch')).toBe('VCH')
    expect(formatVouchCode('')).toBe('')
  })

  it('validates complete VCH-XXXX format', () => {
    expect(isValidVouchCodeFormat('VCH-2321')).toBe(true)
    expect(isValidVouchCodeFormat('VCH-AB12')).toBe(true)
    expect(isValidVouchCodeFormat('VCH-231')).toBe(false)
    expect(isValidVouchCodeFormat('2321')).toBe(false)
    expect(isValidVouchCodeFormat('')).toBe(false)
  })
})

describe('Vouch history pagination and filtering', () => {
  it('paginates records cleanly', () => {
    const page1 = paginateVouchHistory(INITIAL_VOUCH_RECORDS, {
      page: 1,
      pageSize: 5,
    })
    expect(page1.items).toHaveLength(5)
    expect(page1.total).toBe(INITIAL_VOUCH_RECORDS.length)
    expect(page1.totalPages).toBe(2)

    const page2 = paginateVouchHistory(INITIAL_VOUCH_RECORDS, {
      page: 2,
      pageSize: 5,
    })
    expect(page2.items).toHaveLength(INITIAL_VOUCH_RECORDS.length - 5)
  })

  it('filters by approval status and search query', () => {
    const rejected = paginateVouchHistory(INITIAL_VOUCH_RECORDS, {
      page: 1,
      pageSize: 10,
      status: 'rejected',
    })
    expect(rejected.items.length).toBeGreaterThan(0)
    expect(rejected.items.every((item) => item.approvalStatus === 'rejected')).toBe(true)

    const byCode = paginateVouchHistory(INITIAL_VOUCH_RECORDS, {
      page: 1,
      pageSize: 10,
      query: 'VCH-4102',
    })
    expect(byCode.items).toHaveLength(1)
    expect(byCode.items[0]?.vouchee.fullName).toBe('Mamah Ifeoma Clara')
  })
})
