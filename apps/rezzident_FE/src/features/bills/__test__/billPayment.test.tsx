// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { billsKeys } from '../api/billsKeys'
import * as billsQueries from '../api/billsQueries'
import { getBillFromStore, resetBillsStore } from '../api/billsStore'
import { BillDetailsPage } from '../components/details/BillDetailsPage'
import { PaymentReceiptCard } from '../components/payment/PaymentReceiptCard'
import { resetShareOverlayDelayMs, setShareOverlayDelayMs } from '../hooks/useBillPaymentFlow'
import { MOCK_BILLS, resetBillsMocks, setMockPaymentError } from '../mocks/bills.mocks'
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

describe('BillDetailsPage — Phase 3 (Payment Flow & Branded Receipt)', () => {
  let queryClient: ReturnType<typeof createBillsTestQueryClient>

  beforeEach(() => {
    queryClient = createBillsTestQueryClient()
    mockBillId = 'bill-1'
    resetBillsMocks()
    resetBillsStore()
    billsQueries.setBillsQueryDelayMs(0)
    billsQueries.setBillsPaymentDelayMs(0)
    setShareOverlayDelayMs(0)
    vi.clearAllMocks()
  })

  afterEach(() => {
    queryClient.clear()
    resetBillsMocks()
    resetBillsStore()
    billsQueries.resetBillsQueryDelayMs()
    billsQueries.resetBillsPaymentDelayMs()
    resetShareOverlayDelayMs()
    vi.restoreAllMocks()
  })

  it('completes payment flow: redirecting overlay -> Payment Successful -> View Receipt -> Done invalidates list cache', async () => {
    billsQueries.setBillsPaymentDelayMs(60)
    queryClient.setQueryData(billsKeys.list({ tab: 'all', q: '' }), {
      bills: [],
      newCount: 5,
      totalCount: 13,
    })

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Pay ₦12,500' }))
    expect(screen.getByText('Redirecting to Paystack')).toBeDefined()

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Payment Successful' })).toBeDefined()
    })
    expect(
      screen.getByText(
        'Your payment of ₦12,500 for Estate Security Fee has been successfully processed. A receipt has been sent to your email.',
      ),
    ).toBeDefined()

    // List cache invalidated and store updated to paid
    const listState = queryClient.getQueryState(billsKeys.list({ tab: 'all', q: '' }))
    expect(listState?.isInvalidated).toBe(true)
    expect(getBillFromStore('bill-1')?.status).toBe('paid')

    // Open branded receipt
    fireEvent.click(screen.getByRole('button', { name: 'View Receipt' }))
    expect(screen.getByText('PAYMENT SUCCESSFUL')).toBeDefined()
    expect(screen.getByText('Lekki Gardens Phase 2')).toBeDefined()
    expect(screen.getByText('Block C, Unit 12')).toBeDefined()
    expect(screen.getByText('Paystack (Card)')).toBeDefined()
    expect(screen.getByRole('button', { name: 'Share Receipt' })).toBeDefined()

    // Back returns to Payment Successful, then Done goes to /bills
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByRole('heading', { name: 'Payment Successful' })).toBeDefined()

    fireEvent.click(screen.getByRole('button', { name: 'Done' }))
    expect(mockNavigate).toHaveBeenCalledWith({ to: '/bills' })
  })

  it('prevents duplicate submissions when Pay is clicked rapidly', async () => {
    billsQueries.setBillsPaymentDelayMs(80)
    const paySpy = vi.spyOn(billsQueries, 'payBill')

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })

    const payBtn = screen.getByRole('button', { name: 'Pay ₦12,500' })
    fireEvent.click(payBtn)
    fireEvent.click(payBtn)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Payment Successful' })).toBeDefined()
    })
    expect(paySpy).toHaveBeenCalledTimes(1)
  })

  it('shows red error toast on MOCK_PAYMENT_ERROR and leaves bill unpaid', async () => {
    setMockPaymentError(true)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Pay ₦12,500' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Pay ₦12,500' }))

    await waitFor(() => {
      const alert = screen.getByRole('alert')
      expect(alert.textContent).toContain('Payment failed. Please try again.')
    })
    expect(screen.queryByText('Redirecting to Paystack')).toBeNull()
    expect(getBillFromStore('bill-1')?.status).toBe('overdue')
  })

  it('Share Receipt uses Web Share API, ignores AbortError, and falls back to clipboard', async () => {
    mockBillId = 'bill-3'
    const shareMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'share', {
      value: shareMock,
      writable: true,
      configurable: true,
    })

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Share Receipt' })).toBeDefined()
    })

    // 1. Web Share API success
    fireEvent.click(screen.getByRole('button', { name: 'Share Receipt' }))
    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('Receipt shared')
    })
    expect(shareMock).toHaveBeenCalledTimes(1)

    // 2. AbortError is ignored silently (no error toast)
    shareMock.mockRejectedValueOnce(new DOMException('Cancelled', 'AbortError'))
    fireEvent.click(screen.getByRole('button', { name: 'Share Receipt' }))
    await waitFor(() => {
      expect(shareMock).toHaveBeenCalledTimes(2)
    })
    expect(screen.queryByRole('alert')).toBeNull()

    // 3. Clipboard fallback when navigator.share is unavailable
    Object.defineProperty(navigator, 'share', {
      value: undefined,
      writable: true,
      configurable: true,
    })
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      writable: true,
      configurable: true,
    })

    fireEvent.click(screen.getByRole('button', { name: 'Share Receipt' }))
    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('Receipt link copied')
    })
    expect(writeText).toHaveBeenCalledTimes(1)
  })

  it('Download Receipt triggers blob download and shows success toast', async () => {
    mockBillId = 'bill-3'
    const createUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-receipt')
    const revokeUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillDetailsPage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Download Receipt' })).toBeDefined()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Download Receipt' }))

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('Receipt downloaded')
    })
    expect(createUrlSpy).toHaveBeenCalledTimes(1)
    expect(revokeUrlSpy).toHaveBeenCalledWith('blob:mock-receipt')
  })

  it('PaymentReceiptCard hides bottom Share Receipt CTA when showShareAction is false', () => {
    const paidBill = MOCK_BILLS.find((b) => b.id === 'bill-3')
    expect(paidBill).toBeDefined()
    if (!paidBill) return

    render(<PaymentReceiptCard bill={paidBill} onBack={vi.fn()} showShareAction={false} />)
    expect(screen.getByText('PAYMENT SUCCESSFUL')).toBeDefined()
    expect(screen.queryByRole('button', { name: 'Share Receipt' })).toBeNull()
  })
})
