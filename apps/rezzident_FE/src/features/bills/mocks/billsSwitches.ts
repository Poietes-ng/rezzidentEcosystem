import type { BillsListState } from '../types/bills.types'

/** Preview switch: 'populated' (default) or 'empty' (no bills). */
export let ACTIVE_BILLS_STATE: BillsListState = 'populated'

/** true = getBills and getBillById reject so the error state with Retry renders. */
export let MOCK_BILLS_ERROR = false

/** true = payBill rejects so payment failure toast renders and bill stays unpaid. */
export let MOCK_PAYMENT_ERROR = false

/** true = generateBillReport rejects so the red "Report generation failed" card renders. */
export let MOCK_REPORT_GENERATE_ERROR = false

/** true = downloadBillReport rejects so the red "Download failed" card renders. */
export let MOCK_REPORT_DOWNLOAD_ERROR = false

/** true = sendBillReportEmail rejects so the red "Email delivery failed" card renders. */
export let MOCK_REPORT_EMAIL_ERROR = false

/** true = Report Generated modal shows the "Verify Email address" card instead of Send to Email. */
export let MOCK_EMAIL_UNVERIFIED = false

export function setActiveBillsState(state: BillsListState): void {
  ACTIVE_BILLS_STATE = state
}

export function setMockBillsError(hasError: boolean): void {
  MOCK_BILLS_ERROR = hasError
}

export function setMockPaymentError(hasError: boolean): void {
  MOCK_PAYMENT_ERROR = hasError
}

export function setMockReportGenerateError(hasError: boolean): void {
  MOCK_REPORT_GENERATE_ERROR = hasError
}

export function setMockReportDownloadError(hasError: boolean): void {
  MOCK_REPORT_DOWNLOAD_ERROR = hasError
}

export function setMockReportEmailError(hasError: boolean): void {
  MOCK_REPORT_EMAIL_ERROR = hasError
}

export function setMockEmailUnverified(unverified: boolean): void {
  MOCK_EMAIL_UNVERIFIED = unverified
}

export function resetBillsMocks(): void {
  ACTIVE_BILLS_STATE = 'populated'
  MOCK_BILLS_ERROR = false
  MOCK_PAYMENT_ERROR = false
  MOCK_REPORT_GENERATE_ERROR = false
  MOCK_REPORT_DOWNLOAD_ERROR = false
  MOCK_REPORT_EMAIL_ERROR = false
  MOCK_EMAIL_UNVERIFIED = false
}
