// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resetBillsQueryDelayMs, setBillsQueryDelayMs } from '../api/billsQueries'
import { resetBillsStore } from '../api/billsStore'
import { BillDetailsPage } from '../components/details/BillDetailsPage'
import { resetBillsMocks, setMockBillsError } from '../mocks/bills.mocks'
import { createBillsTestQueryClient, createBillsTestQueryWrapper } from './testUtils'

let mockBillId = 'bill-1'
const mockHistoryBack = vi.fn()
const mockNavigate = vi.fn()

vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({
    history: { back: mockHistoryBack },
  }),
  useNavigate: () => mockNavigate,
  useParams: () => ({ billId: mockBillId }),
}))

describe('BillDetailsPage', () => {
  let queryClient: ReturnType<typeof createBillsTestQueryClient>

  beforeEach(() => {
    queryClient = createBillsTestQueryClient()
    mockBillId = 'bill-1'
    resetBillsMocks()
    resetBillsStore()
    setBillsQueryDelayMs(0)
    vi.clearAllMocks()
  })

  afterEach(() => {
    queryClient.clear()
    resetBillsMocks()
    resetBillsStore()
    resetBillsQueryDelayMs()
  })

  it('shows loading skeleton while fetching and renders header and back button immediately', () => {
    setBillsQueryDelayMs(200)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    expect(screen.getByRole('heading', { name: 'Bill Details' })).toBeDefined()
    const backBtn = screen.getByRole('button', { name: 'Back' })
    expect(backBtn.textContent).toContain('arrow_back_ios_new')

    const skeleton = screen.getByLabelText('Loading bill details')
    expect(skeleton.getAttribute('aria-busy')).toBe('true')
  })

  it('renders New bill with Pay CTA, Bill information card, and no Transaction information card', async () => {
    mockBillId = 'bill-2'
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦1,500' })).toBeDefined()
    })

    expect(screen.getAllByText('Estate Maintenance Fee')).toHaveLength(2)
    expect(screen.getByText('New')).toBeDefined()
    expect(screen.getByText('₦1,500')).toBeDefined()
    expect(screen.getByText('Bill information')).toBeDefined()
    expect(screen.getByText('25 Jul, 2026')).toBeDefined()
    expect(screen.getByText('3 Days')).toBeDefined()
    expect(screen.queryByText('Transaction information')).toBeNull()
  })

  it('renders Due bill with Grace Period indicator and Pay CTA', async () => {
    mockBillId = 'bill-4'
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦45,000' })).toBeDefined()
    })

    expect(screen.getByText('Due')).toBeDefined()
    expect(screen.getByText('Grace Period')).toBeDefined()
    expect(screen.getByText('20 Apr, 2026')).toBeDefined()
    expect(screen.queryByText('Transaction information')).toBeNull()
  })

  it('renders Overdue bill with overdue days indicator and Pay CTA', async () => {
    mockBillId = 'bill-1'
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })

    expect(screen.getByText('Overdue')).toBeDefined()
    expect(screen.getAllByText('3 Days').length).toBeGreaterThan(0)
    expect(screen.queryByText('Transaction information')).toBeNull()
  })

  it('renders Paid bill with Share Receipt, Download Receipt, and Transaction information card', async () => {
    mockBillId = 'bill-3'
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Share Receipt' })).toBeDefined()
    })

    expect(screen.getByRole('button', { name: 'Download Receipt' })).toBeDefined()
    expect(screen.queryByRole('button', { name: /^Pay / })).toBeNull()
    expect(screen.getByText('Paid')).toBeDefined()
    expect(screen.getByText('Transaction information')).toBeDefined()
    expect(screen.getByText('Successful')).toBeDefined()
    expect(screen.getByText('TXN-1762324973037')).toBeDefined()
    expect(screen.getByText('Bank Transfer')).toBeDefined()
    expect(screen.getAllByText('2:22 PM')).toHaveLength(2)
  })

  it('copies Transaction ID and shows green "Copied" toast on success', async () => {
    mockBillId = 'bill-3'
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      writable: true,
      configurable: true,
    })

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Copy transaction ID' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Copy transaction ID' }))

    await waitFor(() => {
      const toast = screen.getByRole('status')
      expect(toast.textContent).toContain('Copied')
    })
    expect(writeText).toHaveBeenCalledWith('TXN-1762324973037')
  })

  it('shows red "Copy Failed" toast when clipboard copy fails', async () => {
    mockBillId = 'bill-3'
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'))
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      writable: true,
      configurable: true,
    })
    const originalExecCommand = document.execCommand
    document.execCommand = vi.fn().mockReturnValue(false)

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Copy transaction ID' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Copy transaction ID' }))

    await waitFor(() => {
      const toast = screen.getByRole('alert')
      expect(toast.textContent).toContain('Copy Failed')
    })

    document.execCommand = originalExecCommand
  })

  it('shows error AlertCard on fetch failure and recovers on Retry', async () => {
    setMockBillsError(true)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Failed to load bill details')).toBeDefined()
    })

    setMockBillsError(false)
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })
  })

  it('renders Bill not found state for unknown ID and navigates back to /bills', async () => {
    mockBillId = 'unknown-bill-id'
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Bill not found')).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Back to Bills' }))
    expect(mockNavigate).toHaveBeenCalledWith({ to: '/bills' })
  })

  it('navigates back using router history when prior history exists and falls back to /bills otherwise', async () => {
    window.history.pushState({}, 'Bills', '/bills?tab=overdue&q=Estate&datePreset=last-7-days')
    window.history.pushState({}, 'Bill Details', '/bills/bill-1')

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(mockHistoryBack).toHaveBeenCalledTimes(1)

    const originalLength = window.history.length
    Object.defineProperty(window.history, 'length', { value: 1, configurable: true })

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(mockNavigate).toHaveBeenCalledWith({ to: '/bills' })

    Object.defineProperty(window.history, 'length', { value: originalLength, configurable: true })
  })
})
