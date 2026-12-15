import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { VoucheeProfileCard } from './VoucheeProfileCard'
import { VouchConfirmDialog } from './VouchConfirmDialog'
import type { VouchRecord, VoucheeProfile } from '../types/vouch.types'
import { Alert, Button } from '#/shared/components/ui'

interface VouchPreviewViewProps {
  mode: 'preview'
  vouchee: VoucheeProfile
  onConfirmVouch: (vouchee: VoucheeProfile) => Promise<VouchRecord>
  disabled?: boolean
}

interface VouchRecordViewProps {
  mode: 'record'
  record: VouchRecord
  justSubmitted?: boolean
}

type VouchDetailsViewProps = VouchPreviewViewProps | VouchRecordViewProps

export function VouchDetailsView(props: VouchDetailsViewProps) {
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const handleConfirm = async () => {
    if (props.mode !== 'preview') return
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const created = await props.onConfirmVouch(props.vouchee)
      setConfirmOpen(false)
      void navigate({
        to: '/vouch/$vouchId',
        params: { vouchId: created.id },
        search: { submitted: true },
        replace: true,
      })
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit vouch right now. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC]">
      <div className="mx-auto flex w-full max-w-[680px] flex-col gap-[20px] px-[16px] py-[24px] sm:px-[24px] sm:py-[32px]">
        {/* Header Bar */}
        <header className="flex items-center justify-between">
          <Link
            to={props.mode === 'preview' ? '/vouch' : '/vouch/history'}
            className="inline-flex items-center gap-[6px] rounded-[8px] py-[6px] pr-[10px] text-[14px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#FAFAF5]"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back_ios_new
            </span>
            <span>{props.mode === 'preview' ? 'Back to Vouch' : 'Vouch History'}</span>
          </Link>

          <h1 className="text-[18px] font-semibold text-[#1A1A1A]">Vouch Details</h1>

          <div className="w-[88px] sm:w-[110px]" aria-hidden="true" />
        </header>

        {props.mode === 'preview' ? (
          <>
            {submitError && (
              <Alert
                variant="error-solid"
                title="Submission Failed"
                description={submitError}
                onDismiss={() => setSubmitError(null)}
              />
            )}

            <Alert
              variant="warning"
              title="Important Notice"
              description="Only vouch for residents you personally know and trust. Your endorsement becomes a permanent part of your Rezzident record and cannot be reversed."
            />

            <VoucheeProfileCard vouchee={props.vouchee} />

            <div className="flex flex-col gap-[12px] pt-[8px] sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto sm:min-w-[140px]"
                onClick={() => void navigate({ to: '/vouch' })}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={props.disabled}
                onClick={() => setConfirmOpen(true)}
                className="w-full flex-1"
              >
                Proceed to Vouch
              </Button>
            </div>

            <VouchConfirmDialog
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              voucheeName={props.vouchee.fullName}
              isSubmitting={isSubmitting}
              onConfirm={handleConfirm}
            />
          </>
        ) : (
          <>
            {props.justSubmitted && (
              <Alert
                variant="success"
                title="Vouch Submitted"
                description={`You have successfully vouched for ${props.record.vouchee.fullName}. Estate Admin will review and approve their request.`}
              />
            )}

            <VoucheeProfileCard vouchee={props.record.vouchee} />

            {/* Vouching Info Card */}
            <section
              aria-labelledby="vouching-info-heading"
              className="flex flex-col gap-[16px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]"
            >
              <h2
                id="vouching-info-heading"
                className="text-[16px] leading-[20px] font-semibold text-[#1A1A1A]"
              >
                Vouching info
              </h2>

              <dl className="flex flex-col gap-[14px] text-[15px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#1A1A1A]">Status:</dt>
                  <dd className="inline-flex items-center gap-[4px] font-medium text-[#239A4E]">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check
                    </span>
                    <span>Vouched</span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#1A1A1A]">Vouch Code:</dt>
                  <dd className="font-medium text-[#1A1A1A]">{props.record.code}</dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#1A1A1A]">Time Stamp:</dt>
                  <dd className="font-medium text-[#1A1A1A]">{props.record.timestampLabel}</dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#1A1A1A]">Date:</dt>
                  <dd className="font-medium text-[#1A1A1A]">{props.record.dateLabel}</dd>
                </div>
              </dl>
            </section>

            {/* Approval Status Card */}
            <section
              aria-labelledby="approval-status-heading"
              className="flex flex-col gap-[16px] rounded-[12px] bg-[#FAFAF5] p-[20px] sm:p-[24px]"
            >
              <h2
                id="approval-status-heading"
                className="text-[16px] leading-[20px] font-semibold text-[#1A1A1A]"
              >
                Approval Status:
              </h2>

              <div className="flex flex-wrap items-center justify-between gap-4 text-[15px]">
                <span className="text-[#1A1A1A]">Status:</span>

                {props.record.approvalStatus === 'approved' && (
                  <span className="inline-flex items-center gap-[4px] font-medium text-[#239A4E]">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check
                    </span>
                    <span>Approved by Estate Admin</span>
                  </span>
                )}

                {props.record.approvalStatus === 'pending' && (
                  <span className="font-medium text-[#D4A520]">Pending Admin Approval</span>
                )}

                {props.record.approvalStatus === 'rejected' && (
                  <span className="font-medium text-[#C24444]">Not Approved by Admin</span>
                )}
              </div>

              {props.record.adminNote && (
                <p className="rounded-[8px] bg-[#FDECEC] px-[12px] py-[10px] text-[13px] text-[#C24444]">
                  {props.record.adminNote}
                </p>
              )}
            </section>

            <div className="flex flex-col gap-[12px] pt-[4px] sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() => void navigate({ to: '/vouch/history' })}
              >
                View All History
              </Button>
              <Button
                type="button"
                variant="primary"
                className="w-full sm:flex-1"
                onClick={() => void navigate({ to: '/vouch' })}
              >
                Back to Vouch Dashboard
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
