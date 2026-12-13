// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  resetBillsQueryDelayMs,
  resetBillsReportDelayMs,
  setBillsQueryDelayMs,
  setBillsReportDelayMs,
} from '../api/billsQueries'
import { resetBillsStore } from '../api/billsStore'
import { BillsHomePage } from '../components/home/BillsHomePage'
import {
  resetBillsMocks,
  setMockEmailUnverified,
  setMockReportDownloadError,
  setMockReportEmailError,
  setMockReportGenerateError,
} from '../mocks/bills.mocks'
import { createBillsTestQueryClient, createBillsTestQueryWrapper } from './testUtils'
import type { ReactNode } from 'react'

let mockIsOnline = true
const mockNavigate = vi.fn()

vi.mock('#/shared/hooks/useOnlineStatus', () => ({
  useOnlineStatus: () => mockIsOnline,
}))

vi.mock('@tanstack/react-router', () => ({
  useRouterState: () => ({ location: { pathname: '/bills' } }),
  useSearch: () => ({}),
  useNavigate: () => mockNavigate,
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

describe('Bills Export Report & Connectivity — Phase 4', () => {
  let queryClient: ReturnType<typeof createBillsTestQueryClient>

  beforeEach(() => {
    queryClient = createBillsTestQueryClient()
    mockIsOnline = true
    resetBillsMocks()
    resetBillsStore()
    setBillsQueryDelayMs(0)
    setBillsReportDelayMs(0)
    vi.clearAllMocks()
  })

  afterEach(() => {
    queryClient.clear()
    resetBillsMocks()
    resetBillsStore()
    resetBillsQueryDelayMs()
    resetBillsReportDelayMs()
    vi.restoreAllMocks()
  })

  it('shows empty-duration warning and disables Generate Report when selection matches 0 bills', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    expect(screen.getByText('Export Bill Report')).toBeDefined()

    const paidButtons = screen.getAllByText('Paid', { selector: 'button' })
    fireEvent.click(paidButtons[paidButtons.length - 1])

    expect(
      screen.getByText(
        'There are no bills for the selected duration. Please try a different date range.',
      ),
    ).toBeDefined()
    const generateBtn = screen.getByText('Generate Report').closest('button')
    expect(generateBtn?.getAttribute('aria-disabled')).toBe('true')
  })

  it('supports Custom duration via 3-column DatePicker and enables Generate Report once valid', async () => {
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Custom'))

    expect(
      screen.getByText('Generate Report').closest('button')?.getAttribute('aria-disabled'),
    ).toBe('true')

    fireEvent.click(screen.getByLabelText('Select start date'))
    fireEvent.click(screen.getByText('Apply'))

    fireEvent.click(screen.getByLabelText('Select end date'))
    fireEvent.click(screen.getByLabelText('Next day'))
    fireEvent.click(screen.getByText('Apply'))

    expect(screen.getByText('15 Jul 2026')).toBeDefined()
    expect(screen.getByText('16 Jul 2026')).toBeDefined()
    expect(
      screen.getByText('Generate Report').closest('button')?.getAttribute('aria-disabled'),
    ).toBe('false')
  })

  it('completes Generate -> Loading -> Ready -> Download Success flow', async () => {
    setBillsReportDelayMs(30)
    const createUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-pdf')
    const revokeUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.click(screen.getByText('Generate Report'))

    expect(screen.getByText('Generating Report, Please hold on for a moment.')).toBeDefined()

    await waitFor(() => {
      expect(screen.getByText('Report Generated')).toBeDefined()
    })
    expect(screen.getByText('Bill Report')).toBeDefined()

    fireEvent.click(screen.getByText('Download'))
    expect(screen.getByText('Processing Download.')).toBeDefined()

    await waitFor(() => {
      expect(screen.getByText('Download Successful')).toBeDefined()
    })
    expect(screen.getByText('View Report')).toBeDefined()
    expect(createUrlSpy).toHaveBeenCalledTimes(1)
    expect(revokeUrlSpy).toHaveBeenCalledWith('blob:mock-pdf')

    fireEvent.click(screen.getByText('Done'))
  })

  it('completes Generate -> Ready -> Send to Email Success flow', async () => {
    setBillsReportDelayMs(30)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.click(screen.getByText('Generate Report'))

    await waitFor(() => {
      expect(screen.getByText('Report Generated')).toBeDefined()
    })

    fireEvent.click(screen.getByText('Send to Email'))
    expect(screen.getByText('Sending to email.')).toBeDefined()

    await waitFor(() => {
      expect(screen.getByText('Report Sent to Email')).toBeDefined()
    })
    fireEvent.click(screen.getByText('Done'))
  })

  it('shows Verify Email address card when MOCK_EMAIL_UNVERIFIED is true and handles Share Report', async () => {
    setMockEmailUnverified(true)
    const shareMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'share', {
      value: shareMock,
      writable: true,
      configurable: true,
    })

    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.click(screen.getByText('Generate Report'))

    await waitFor(() => {
      expect(screen.getByText('Verify Email address')).toBeDefined()
    })
    expect(
      screen.getByText('Verify your email address to unlock email delivery for this report.'),
    ).toBeDefined()

    fireEvent.click(screen.getByText('Share Report'))
    await waitFor(() => {
      expect(screen.getByText('Report shared')).toBeDefined()
    })
  })

  it('shows Report generation failed and Download failed cards and succeeds on Retry', async () => {
    setMockReportGenerateError(true)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.click(screen.getByText('Generate Report'))

    await waitFor(() => {
      expect(screen.getByText('Report generation failed')).toBeDefined()
    })

    setMockReportGenerateError(false)
    fireEvent.click(screen.getByText('Retry'))

    await waitFor(() => {
      expect(screen.getByText('Report Generated')).toBeDefined()
    })

    setMockReportDownloadError(true)
    fireEvent.click(screen.getByText('Download'))
    await waitFor(() => {
      expect(screen.getByText('Download failed')).toBeDefined()
    })

    setMockReportDownloadError(false)
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-retry')
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    fireEvent.click(screen.getByText('Retry download'))
    await waitFor(() => {
      expect(screen.getByText('Download Successful')).toBeDefined()
    })
  })

  it('shows Email delivery failed card and succeeds on Resend email', async () => {
    setMockReportEmailError(true)
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('Pay ₦12,500 Now')).toBeDefined()
    })

    fireEvent.click(screen.getByLabelText('Export bill report'))
    fireEvent.click(screen.getByLabelText('Last 7 days'))
    fireEvent.click(screen.getByText('Generate Report'))
    await waitFor(() => {
      expect(screen.getByText('Report Generated')).toBeDefined()
    })

    fireEvent.click(screen.getByText('Send to Email'))
    await waitFor(() => {
      expect(screen.getByText('Email delivery failed')).toBeDefined()
    })

    setMockReportEmailError(false)
    fireEvent.click(screen.getByText('Resend email'))
    await waitFor(() => {
      expect(screen.getByText('Report Sent to Email')).toBeDefined()
    })
  })

  it('displays offline NetworkStatusBanner on BillsHomePage when offline', async () => {
    mockIsOnline = false
    const wrapper = createBillsTestQueryWrapper(queryClient)
    render(<BillsHomePage />, { wrapper })

    await waitFor(() => {
      expect(screen.getByText('No Internet connection')).toBeDefined()
    })
    expect(screen.getByText('Reconnect')).toBeDefined()
  })
})
