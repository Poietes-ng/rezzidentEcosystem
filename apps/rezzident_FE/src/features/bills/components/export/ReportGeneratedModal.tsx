import { colors } from '@rezzident/design-tokens'
import type { ReactNode } from 'react'
import type { GeneratedBillReport } from '../../types/bills.types'
import { Button, Modal, ServerDowntimeError } from '#/shared/components/ui'

export type ReportDeliveryError = 'download' | 'email' | null

export interface ReportGeneratedModalProps {
  open: boolean
  report: GeneratedBillReport | null
  isEmailUnverified: boolean
  errorType: ReportDeliveryError
  isSubmitting: boolean
  onDownload: () => void
  onSendEmail: () => void
  onShareReport: () => void
  onVerifyEmail: () => void
  onDismissError: () => void
  onClose: () => void
}

const PRIMARY_BTN_STYLE = {
  height: '48px',
  minHeight: '48px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

const SECONDARY_BTN_STYLE = {
  ...PRIMARY_BTN_STYLE,
  bgColor: colors.lightCream,
  borderColor: colors.stoneEdge,
}

export function ReportGeneratedModal({
  open,
  report,
  isEmailUnverified,
  errorType,
  isSubmitting,
  onDownload,
  onSendEmail,
  onShareReport,
  onVerifyEmail,
  onDismissError,
  onClose,
}: ReportGeneratedModalProps): ReactNode {
  if (!report) return null

  return (
    <Modal open={open} onClose={onClose} titleId="report-generated-title" className="max-w-[360px]">
      <div className="flex flex-col gap-3">
        {errorType === 'download' && (
          <ServerDowntimeError
            title="Download failed"
            description="We couldn't download the Bills report for the selected date range. Please try again or contact support if the issue persists."
            buttonText="Retry download"
            buttonTextColor="dark"
            onRetry={onDownload}
            onClose={onDismissError}
          />
        )}

        {errorType === 'email' && (
          <ServerDowntimeError
            title="Email delivery failed"
            description="We couldn't send the Bills report to your email. Please check your address and try again."
            buttonText="Resend email"
            buttonTextColor="dark"
            onRetry={onSendEmail}
            onClose={onDismissError}
          />
        )}

        <div className="flex flex-col rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h2
              id="report-generated-title"
              className="font-dmsans text-actionDark text-[20px] leading-7 font-bold"
            >
              Report Generated
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <p className="font-dmsans text-warmGray mt-1.5 text-[14px] leading-5">
            How would you like to export your report?
          </p>

          <div className="border-stoneEdge/60 mt-4 flex items-center gap-3 rounded-2xl border bg-white p-3.5">
            <span
              className="material-symbols-outlined text-errorRed shrink-0 text-[32px]"
              aria-hidden="true"
            >
              picture_as_pdf
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-dmsans text-actionDark text-[15px] leading-5 font-semibold">
                Bill Report
              </p>
              <p className="font-dmsans text-slateGray mt-0.5 truncate text-[13px] leading-4">
                {report.dateRangeLabel} · {report.fileSizeLabel}
              </p>
            </div>
          </div>

          {isEmailUnverified ? (
            <>
              <div className="bg-offWhite border-stoneEdge/50 mt-4 flex flex-col gap-3 rounded-2xl border p-4">
                <div className="flex items-start gap-3">
                  <div className="border-stoneEdge/60 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-white">
                    <span
                      className="material-symbols-outlined text-actionDark text-[20px]"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                  </div>
                  <div>
                    <p className="font-dmsans text-actionDark text-[14px] font-semibold">
                      Send to Email
                    </p>
                    <p className="font-dmsans text-warmGray mt-0.5 text-[13px] leading-5">
                      Verify your email address to unlock email delivery for this report.
                    </p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  onClick={onVerifyEmail}
                  className="w-full"
                  buttonStyle={SECONDARY_BTN_STYLE}
                >
                  Verify Email address
                </Button>
              </div>

              <Button
                variant="primary"
                disabled={isSubmitting}
                onClick={onDownload}
                className="mt-4 w-full"
                buttonStyle={PRIMARY_BTN_STYLE}
              >
                Download
              </Button>
            </>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button
                variant="secondary"
                disabled={isSubmitting}
                onClick={onSendEmail}
                className="w-full"
                buttonStyle={SECONDARY_BTN_STYLE}
              >
                Send to Email
              </Button>
              <Button
                variant="primary"
                disabled={isSubmitting}
                onClick={onDownload}
                className="w-full"
                buttonStyle={PRIMARY_BTN_STYLE}
              >
                Download
              </Button>
            </div>
          )}

          <div className="mt-4 flex justify-center">
            <Button variant="ghost" onClick={onShareReport}>
              Share Report
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
