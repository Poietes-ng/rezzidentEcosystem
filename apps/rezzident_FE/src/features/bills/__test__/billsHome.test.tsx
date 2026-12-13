// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resetBillsQueryDelayMs, setBillsQueryDelayMs } from '../api/billsQueries'
import { resetBillsStore } from '../api/billsStore'
import { BillsHomePage } from '../components/home/BillsHomePage'
import { resetBillsMocks, setActiveBillsState, setMockBillsError } from '../mocks/bills.mocks'
import { createBillsTestQueryClient, createBillsTestQueryWrapper } from './testUtils'
import type { ReactNode } from 'react'
import type { BillsSearchParams } from '../types/bills.types'

let mockSearchState: BillsSearchParams = {}
let setMockSearchListener: ((next: BillsSearchParams) => void) | null = null
const mockNavigateSpy = vi.fn()

vi.mock('@tanstack/react-router', () => ({
  useRouterState: () => ({
    location: { pathname: '/bills' },
  }),
  useSearch: () => mockSearchState,
  useNavigate: () => {
    return (opts: { to?: string; params?: Record<string, string>; search?: BillsSearchParams }) => {
      mockNavigateSpy(opts)
      if (opts.search) {
        mockSearchState = { ...opts.search }
        setMockSearchListener?.(mockSearchState)
      }
    }
  },
  Link: ({
    children,
    to,
    onClick,
    className,
    ...props
  }: {
    children: ReactNode
    to: string
    onClick?: () => void
    className?: string
    [key: string]: unknown
  }) => (
    <a href={to} onClick={onClick} className={className} {...props}>
      {children}
    </a>
  ),
}))

function StatefulBillsHomeHarness(): ReactNode {
  const [, setVersion] = useState<number>(0)
  setMockSearchListener = () => setVersion((v) => v + 1)
  return <BillsHomePage />
}

describe('BillsHomePage', () => {
  let queryClient: ReturnType<typeof createBillsTestQueryClient>

  beforeEach(() => {
    queryClient = createBillsTestQueryClient()
    mockSearchState = {}
    setMockSearchListener = null
    mockNavigateSpy.mockClear()
    resetBillsMocks()
    resetBillsStore()
    setBillsQueryDelayMs(0)
  })

  afterEach(() => {
    queryClient.clear()
    resetBillsMocks()
    resetBillsStore()
    resetBillsQueryDelayMs()
  })

  it('shows loading skeletons immediately while rendering static header, search, and tabs', () => {
    setBillsQueryDelayMs(200)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    expect(screen.getByRole('heading', { name: 'Bills' })).toBeDefined()
    expect(screen.getByPlaceholderText('Search by name')).toBeDefined()
    expect(screen.getByRole('tab', { name: 'All' })).toBeDefined()

    const skeleton = screen.getByLabelText('Loading bills')
    expect(skeleton.getAttribute('aria-busy')).toBe('true')
  })

  it('renders populated bills with contextual CTAs, status badges, and unread badge count', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500 Now' })).toBeDefined()
    })

    expect(screen.getAllByText('Estate Security Fee').length).toBeGreaterThan(0)
    expect(screen.getAllByText('View & Pay').length).toBeGreaterThan(0)
    expect(screen.getAllByText('View').length).toBeGreaterThan(0)
    expect(screen.getByText('3 Days')).toBeDefined()
    expect(screen.getAllByText('5').length).toBeGreaterThan(0)
  })

  it('filters bills by status tab (New, Due, Overdue, Paid)', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500 Now' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'Paid' }))
    await waitFor(() => {
      expect(screen.getByText('Resident Association Fee')).toBeDefined()
    })
    expect(screen.queryByRole('button', { name: 'Pay ₦12,500 Now' })).toBeNull()

    fireEvent.click(screen.getByRole('tab', { name: 'Overdue' }))
    await waitFor(() => {
      expect(screen.getByText('9 Days')).toBeDefined()
    })
    expect(screen.queryByText('Resident Association Fee')).toBeNull()
  })

  it('searches bills by name, shows no-results empty state, and clears search', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500 Now' })).toBeDefined()
    })

    const searchInput = screen.getByPlaceholderText('Search by name')
    fireEvent.change(searchInput, { target: { value: 'Subscription' } })

    await waitFor(() => {
      expect(screen.getByText('Subscription Fee')).toBeDefined()
      expect(screen.queryByText('Estate Security Fee')).toBeNull()
    })

    fireEvent.change(searchInput, { target: { value: 'NonExistentBillName' } })
    await waitFor(() => {
      expect(screen.getByText('No results found')).toBeDefined()
      expect(screen.getByText('Try adjusting your filters or search query.')).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500 Now' })).toBeDefined()
    })
  })

  it('renders exact empty state copy for all 5 tabs when there are no bills', async () => {
    setActiveBillsState('empty')
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('No bills to pay right now')).toBeDefined()
    })
    expect(
      screen.getByText("You're all caught up. We'll let you know when a new bill arrives."),
    ).toBeDefined()

    fireEvent.click(screen.getByRole('tab', { name: 'New' }))
    await waitFor(() => {
      expect(screen.getByText('No new bills')).toBeDefined()
      expect(screen.getByText("You don't have any new bills at the moment.")).toBeDefined()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'Due' }))
    await waitFor(() => {
      expect(screen.getByText('No bills due')).toBeDefined()
      expect(screen.getByText("You don't have any bills due at the moment.")).toBeDefined()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'Overdue' }))
    await waitFor(() => {
      expect(screen.getByText('No overdue bills')).toBeDefined()
      expect(screen.getByText("You're all caught up—there are no overdue bills.")).toBeDefined()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'Paid' }))
    await waitFor(() => {
      expect(screen.getByText('No paid bills yet')).toBeDefined()
      expect(
        screen.getByText('Paid bills will appear here once a payment is completed.'),
      ).toBeDefined()
    })
  })

  it('applies filters, displays ActiveFiltersBar, and dismisses them', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Filter bills'))
    expect(screen.getByText('Filter by Date', { selector: 'h2' })).toBeDefined()

    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.change(screen.getByLabelText('Maximum bill amount'), { target: { value: '900000' } })
    fireEvent.click(screen.getByText('Apply'))

    await waitFor(() => {
      expect(screen.getByText('Filter applied:')).toBeDefined()
      expect(screen.getByText('Last 7 days')).toBeDefined()
      expect(screen.getByText('₦0–₦900,000')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Clear filters'))
    await waitFor(() => {
      expect(screen.queryByText('Filter applied:')).toBeNull()
    })
  })

  it('shows No matching bills when filters match zero bills and resets inside modal', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Filter bills'))
    fireEvent.change(screen.getByLabelText('Maximum bill amount'), { target: { value: '0' } })
    fireEvent.click(screen.getByText('Apply'))

    await waitFor(() => {
      expect(screen.getByText('No matching bills')).toBeDefined()
      expect(
        screen.getByText('No bills match your selected filters. Try adjusting or clearing them.'),
      ).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Filter bills'))
    fireEvent.click(screen.getByText('Reset'))
    await waitFor(() => {
      expect(screen.queryByText('Filter applied:')).toBeNull()
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })
  })

  it('shows error AlertCard on failure and recovers on Retry', async () => {
    setMockBillsError(true)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Failed to load bills')).toBeDefined()
    })

    setMockBillsError(false)
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500 Now' })).toBeDefined()
    })
  })

  it('navigates to /bills/$billId on bill CTA click while preserving current search and filter state', async () => {
    mockSearchState = { tab: 'overdue', q: 'Estate', datePreset: 'last-7-days', maxAmount: 900_000 }
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<StatefulBillsHomeHarness />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByText('Pay ₦12,500 Now'))

    expect(mockNavigateSpy).toHaveBeenCalledWith({
      to: '/bills/$billId',
      params: { billId: 'bill-1' },
    })
    expect(mockSearchState).toEqual({
      tab: 'overdue',
      q: 'Estate',
      datePreset: 'last-7-days',
      maxAmount: 900_000,
    })
  })
})
