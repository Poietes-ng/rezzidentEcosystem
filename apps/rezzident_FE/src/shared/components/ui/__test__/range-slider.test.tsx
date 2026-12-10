// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RangeSlider } from '#/shared/components/ui'

describe('RangeSlider', () => {
  it('renders an accessible slider with min, max, value, and boundary labels', () => {
    render(
      <RangeSlider
        min={0}
        max={10_000_000}
        step={50_000}
        value={5_000_000}
        onChange={vi.fn()}
        minLabel="₦0"
        maxLabel="₦10M"
        ariaLabel="Maximum bill amount"
        valueText="₦5,000,000"
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Maximum bill amount' })
    expect(slider.getAttribute('aria-valuemin')).toBe('0')
    expect(slider.getAttribute('aria-valuemax')).toBe('10000000')
    expect(slider.getAttribute('aria-valuenow')).toBe('5000000')
    expect(slider.getAttribute('aria-valuetext')).toBe('₦5,000,000')
    expect(screen.getByText('₦0')).toBeDefined()
    expect(screen.getByText('₦10M')).toBeDefined()
  })

  it('calls onChange with a numeric value when changed', () => {
    const handleChange = vi.fn()
    render(
      <RangeSlider
        min={0}
        max={10_000_000}
        step={50_000}
        value={10_000_000}
        onChange={handleChange}
        ariaLabel="Amount"
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Amount' })
    fireEvent.change(slider, { target: { value: '900000' } })
    expect(handleChange).toHaveBeenCalledWith(900_000)
  })

  it('respects disabled state', () => {
    render(
      <RangeSlider
        min={0}
        max={100}
        value={50}
        disabled
        onChange={vi.fn()}
        ariaLabel="Disabled range"
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Disabled range' })
    expect(slider.hasAttribute('disabled')).toBe(true)
  })
})
