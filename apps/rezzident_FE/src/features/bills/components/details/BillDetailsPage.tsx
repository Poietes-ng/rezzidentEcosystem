import { colors } from '@rezzident/design-tokens'
import { useNavigate, useParams, useRouter } from '@tanstack/react-router'
import { useCallback } from 'react'
import { useBillDetails } from '../../hooks/useBillDetails'
import { useBillPaymentFlow } from '../../hooks/useBillPaymentFlow'
import { useBillsToast } from '../../hooks/useBillsToast'
import { copyTextToClipboard } from '../../utils/copyText'
import { formatBillAmount } from '../../utils/formatBillAmount'
import { PaymentReceiptCard } from '../payment/PaymentReceiptCard'
import { PaymentRedirectOverlay } from '../payment/PaymentRedirectOverlay'
import { PaymentSuccessView } from '../payment/PaymentSuccessView'
import { ShareReceiptOverlay } from '../payment/ShareReceiptOverlay'
import { BillDetailsSkeleton } from './BillDetailsSkeleton'
import { BillInfoCard } from './BillInfoCard'
import { BillSummaryCard } from './BillSummaryCard'
import { TransactionInfoCard } from './TransactionInfoCard'
import type { ReactNode } from 'react'
import { NetworkStatusBanner } from '#/shared/components/layout'
import { AlertCard, Button, Toast } from '#/shared/components/ui'

const PRIMARY_ACTION_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

const SECONDARY_ACTION_STYLE = {
  ...PRIMARY_ACTION_STYLE,
  bgColor: colors.offWhite,
  borderColor: colors.stoneEdge,
}

export function BillDetailsPage(): ReactNode {
  const router = useRouter()
  const navigate = useNavigate()
  const params = useParams({ strict: false })
  const billId = params.billId ?? ''

  const { data: bill, isLoading, isError, notFound, refetch } = useBillDetails(billId)
  const toast = useBillsToast()

  const {
    stage,
    activeView,
    receiptBill,
    isPaying,
    handlePay,
    handleViewReceipt,
    handleCloseReceipt,
    handleDone,
    handleShareReceipt,
    handleDownloadReceipt,
  } = useBillPaymentFlow({ bill, showToast: toast.show })

  const handleBack = useCallback((): void => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.history.back()
    } else {
      void navigate({ to: '/bills' })
    }
  }, [navigate, router])

  const handleCopyTransactionId = useCallback(
    (transactionId: string): void => {
      void copyTextToClipboard(transactionId).then((copied) => {
        toast.show(copied ? 'Copied' : 'Copy Failed', copied ? 'success' : 'error')
      })
    },
    [toast],
  )

  const toastElement = (
    <Toast
      open={toast.open}
      onClose={toast.close}
      message={toast.message}
      variant={toast.variant}
      resetKey={toast.resetKey}
    />
  )

  if (activeView === 'receipt' && receiptBill) {
    return (
      <>
        {toastElement}
        <ShareReceiptOverlay open={stage === 'sharing-receipt'} />
        <PaymentReceiptCard
          bill={receiptBill}
          onBack={handleCloseReceipt}
          onShare={handleShareReceipt}
          showShareAction
        />
      </>
    )
  }

  return (
    <div className="bg-lightCream flex min-h-dvh w-full justify-center">
      <div className="bg-lightCream relative flex min-h-dvh w-full max-w-[768px] flex-col overflow-x-hidden pt-[calc(env(safe-area-inset-top,0px)+1.5rem)] pb-12 md:pt-8">
        {toastElement}
        <PaymentRedirectOverlay open={stage === 'redirecting'} />
        <ShareReceiptOverlay open={stage === 'sharing-receipt'} />

        {stage === 'success' && receiptBill ? (
          <PaymentSuccessView
            bill={receiptBill}
            onViewReceipt={handleViewReceipt}
            onDone={handleDone}
          />
        ) : (
          <>
            <header className="relative flex min-h-[40px] w-full items-center justify-center px-6">
              <button
                type="button"
                onClick={handleBack}
                aria-label="Back"
                className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark absolute left-4 flex h-10 w-11 cursor-pointer items-center justify-start rounded-full pr-3 pl-2 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  arrow_back_ios_new
                </span>
              </button>
              <h1 className="font-dmsans text-actionDark text-[18px] leading-6 font-bold">
                Bill Details
              </h1>
            </header>

            <NetworkStatusBanner />

            <main className="flex flex-1 flex-col gap-5 px-6 pt-6">
              {isLoading && <BillDetailsSkeleton />}

              {!isLoading && isError && (
                <AlertCard
                  variant="error"
                  title="Failed to load bill details"
                  description="We couldn't retrieve this bill right now. Please try again."
                  action={{ label: 'Retry', onClick: () => void refetch() }}
                />
              )}

              {!isLoading && !isError && notFound && (
                <AlertCard
                  variant="warning"
                  title="Bill not found"
                  description="We couldn't find a bill matching this link. It may have been removed or the link may be invalid."
                  action={{
                    label: 'Back to Bills',
                    onClick: () => void navigate({ to: '/bills' }),
                  }}
                />
              )}

              {!isLoading && !isError && bill && (
                <>
                  <BillSummaryCard bill={bill} />

                  {bill.status === 'paid' ? (
                    <div className="flex flex-col gap-3">
                      <Button
                        variant="primary"
                        onClick={handleShareReceipt}
                        className="w-full"
                        buttonStyle={PRIMARY_ACTION_STYLE}
                      >
                        Share Receipt
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={handleDownloadReceipt}
                        className="w-full"
                        buttonStyle={SECONDARY_ACTION_STYLE}
                      >
                        Download Receipt
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      disabled={isPaying}
                      onClick={handlePay}
                      className="w-full"
                      buttonStyle={PRIMARY_ACTION_STYLE}
                    >
                      Pay {formatBillAmount(bill.amount)}
                    </Button>
                  )}

                  <BillInfoCard bill={bill} />

                  {bill.status === 'paid' && (
                    <TransactionInfoCard
                      bill={bill}
                      onCopyTransactionId={handleCopyTransactionId}
                    />
                  )}
                </>
              )}
            </main>
          </>
        )}
      </div>
    </div>
  )
}
