// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DatePicker } from '#/shared/components/ui'

describe('DatePicker', () => {
  it('renders 3-column DAY / MONTH / YEAR selector with initial value and applies ISO date', () => {
    const handleApply = vi.fn()
    render(<DatePicker value="2026-08-15" onApply={handleApply} />)

    expect(screen.getByText('DAY')).toBeDefined()
    expect(screen.getByText('MONTH')).toBeDefined()
    expect(screen.getByText('YEAR')).toBeDefined()

    const daySpin = screen.getByRole('spinbutton', { name: 'Day' })
    const monthSpin = screen.getByRole('spinbutton', { name: 'Month' })
    const yearSpin = screen.getByRole('spinbutton', { name: 'Year' })

    expect(daySpin.getAttribute('aria-valuenow')).toBe('15')
    expect(monthSpin.getAttribute('aria-valuetext')).toBe('Aug')
    expect(yearSpin.getAttribute('aria-valuenow')).toBe('2026')

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(handleApply).toHaveBeenCalledWith('2026-08-15')
  })

  it('supports button step controls and keyboard ArrowUp/ArrowDown navigation', () => {
    const handleApply = vi.fn()
    render(<DatePicker value="2026-07-19" onApply={handleApply} />)

    fireEvent.click(screen.getByRole('button', { name: 'Next day' }))
    fireEvent.keyDown(screen.getByRole('spinbutton', { name: 'Month' }), { key: 'ArrowDown' })
    fireEvent.keyDown(screen.getByRole('spinbutton', { name: 'Year' }), { key: 'ArrowUp' })

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(handleApply).toHaveBeenCalledWith('2025-08-20')
  })

  it('clamps days when switching from a 31-day month into February (non-leap and leap year)', () => {
    const handleApply = vi.fn()
    const { rerender } = render(<DatePicker value="2026-01-31" onApply={handleApply} />)

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(handleApply).toHaveBeenLastCalledWith('2026-02-28')

    rerender(<DatePicker value="2024-01-31" onApply={handleApply} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(handleApply).toHaveBeenLastCalledWith('2024-02-29')
  })
})
