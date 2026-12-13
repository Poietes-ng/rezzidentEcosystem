import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { lookupVouchCode } from '../api/vouchApi'
import { useVouch } from '../context/VouchContext'
import { VouchApiError } from '../types/vouch.types'
import { RecentVouchesCard } from './RecentVouchesCard'
import { Tier2GateBanner } from './Tier2GateBanner'
import { VouchCodeEntryCard } from './VouchCodeEntryCard'
import { VouchFetchingModal } from './VouchFetchingModal'
import { VouchQuotaCard } from './VouchQuotaCard'
import { WhatIsVouchDialog } from './WhatIsVouchDialog'
import { Alert, Button } from '#/shared/components/ui'

export function VouchDashboardPage() {
  const navigate = useNavigate()
  const {
    residentTier,
    setResidentTier,
    quota,
    setRemainingQuota,
    records,
    clearRecordsForPreview,
    isEmptyOverride,
    setPendingPreview,
    canVouch,
  } = useVouch()

  const [code, setCode] = React.useState('')
  const [inlineError, setInlineError] = React.useState<string | null>(null)
  const [networkError, setNetworkError] = React.useState<{
    title: string
    message: string
  } | null>(null)
  const [infoOpen, setInfoOpen] = React.useState(false)
  const [isFetching, setIsFetching] = React.useState(false)
  const [showStateControls, setShowStateControls] = React.useState(false)

  const abortControllerRef = React.useRef<AbortController | null>(null)

  const isTierRestricted = residentTier === 'tier_0'
  const isQuotaDepleted = quota.remaining <= 0

  React.useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  const handleCodeChange = (nextValue: string) => {
    setCode(nextValue)
    if (inlineError) setInlineError(null)
    if (networkError) setNetworkError(null)
  }

  const handleValidateCode = async () => {
    if (!canVouch) return

    setInlineError(null)
    setNetworkError(null)

    const controller = new AbortController()
    abortControllerRef.current = controller
    setIsFetching(true)

    try {
      const profile = await lookupVouchCode(code, records, controller.signal)
      setPendingPreview(profile)
      setIsFetching(false)
      void navigate({
        to: '/vouch/preview/$code',
        params: { code: profile.code },
      })
    } catch (err) {
      setIsFetching(false)

      if (err instanceof VouchApiError) {
        if (err.code === 'ABORTED') {
          return
        }
        if (err.code === 'NETWORK_ERROR') {
          setNetworkError({
            title: err.title ?? 'Server Downtime',
            message: err.message,
          })
          return
        }
        setInlineError(err.message)
        return
      }

      setNetworkError({
        title: 'Connection Error',
        message: 'Unable to validate vouch code right now. Please try again.',
      })
    } finally {
      abortControllerRef.current = null
    }
  }

  const handleCancelFetch = () => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setIsFetching(false)
  }

  const handleUpgradeClick = () => {
    void navigate({ to: '/profile' })
  }

  const disabledReason = isTierRestricted
    ? 'Tier 2 account verification is required to vouch for neighbors.'
    : isQuotaDepleted
      ? `You have used all ${quota.total} vouches in your quota.`
      : undefined

  return (
    <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-[24px] px-[16px] py-[24px] sm:px-[24px] sm:py-[32px]">
        {/* Page Header */}
        <header className="flex flex-wrap items-center justify-between gap-[16px]">
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center gap-[8px]">
              <h1 className="text-[24px] leading-tight font-bold text-[#1A1A1A] sm:text-[28px]">
                Vouch
              </h1>
              <button
                type="button"
                onClick={() => setInfoOpen(true)}
                aria-label="Learn what Vouch is"
                className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-full text-[#8A8578] transition-colors hover:bg-[#FAFAF5] hover:text-[#1A1A1A] focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:outline-none"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  info
                </span>
              </button>
            </div>
            <p className="text-[14px] text-[#8A8578] sm:text-[15px]">
              Peer-verify neighbors into your estate community using their vouch code.
            </p>
          </div>

          <div className="flex items-center gap-[10px]">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setShowStateControls((prev) => !prev)}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
              <span>Preview States</span>
            </Button>

            <Link to="/vouch/history">
              <Button type="button" variant="primary" size="sm">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  history
                </span>
                <span>Vouch History</span>
              </Button>
            </Link>
          </div>
        </header>

        {/* Optional QA State Preview Panel */}
        {showStateControls && (
          <div className="flex flex-wrap items-center gap-[10px] rounded-[12px] border border-[#ECEAE2] bg-[#FAFAF5] px-[16px] py-[12px] text-[13px]">
            <span className="font-semibold text-[#1A1A1A]">Quick states:</span>
            <button
              type="button"
              onClick={() => {
                setResidentTier('tier_2')
                setRemainingQuota(7)
                clearRecordsForPreview(false)
                setNetworkError(null)
              }}
              className="cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white px-[10px] py-[5px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]"
            >
              Default (7/10)
            </button>
            <button
              type="button"
              onClick={() => {
                setResidentTier('tier_0')
                setRemainingQuota(10)
              }}
              className="cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white px-[10px] py-[5px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]"
            >
              Tier 2 Gate
            </button>
            <button
              type="button"
              onClick={() => {
                setResidentTier('tier_2')
                setRemainingQuota(2)
                clearRecordsForPreview(true)
              }}
              className="cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white px-[10px] py-[5px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]"
            >
              Quota Warning (2/10 + Empty)
            </button>
            <button
              type="button"
              onClick={() => {
                setResidentTier('tier_2')
                setRemainingQuota(0)
              }}
              className="cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white px-[10px] py-[5px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]"
            >
              Quota Depleted (0/10)
            </button>
            <button
              type="button"
              onClick={() => clearRecordsForPreview(!isEmptyOverride)}
              className="cursor-pointer rounded-[8px] border border-[#E5E2DC] bg-white px-[10px] py-[5px] font-medium text-[#1A1A1A] hover:bg-[#F2F1EC]"
            >
              {isEmptyOverride ? 'Restore Recent List' : 'Empty Recent List'}
            </button>
            <span className="ml-auto text-[12px] text-[#8A8578]">
              Test codes: <strong className="text-[#1A1A1A]">VCH-2321</strong> (valid),{' '}
              <strong className="text-[#1A1A1A]">VCH-0000</strong> (invalid),{' '}
              <strong className="text-[#1A1A1A]">VCH-1111</strong> (already vouched),{' '}
              <strong className="text-[#1A1A1A]">VCH-9999</strong> (expired),{' '}
              <strong className="text-[#1A1A1A]">VCH-5000</strong> (server error)
            </span>
          </div>
        )}

        {/* Network / Server Downtime Banner */}
        {networkError && (
          <Alert
            variant="error-solid"
            title={networkError.title}
            description={networkError.message}
            onDismiss={() => setNetworkError(null)}
          />
        )}

        {/* Tier 2 Restriction Banner */}
        {isTierRestricted && <Tier2GateBanner onUpgradeClick={handleUpgradeClick} />}

        {/* Main Responsive Grid */}
        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
          {/* Primary Column: Banner + Quota + Code Entry */}
          <div className="flex flex-col gap-[20px] lg:col-span-7">
            {/* Peer Verification Hero Card */}
            <div className="flex flex-col justify-between gap-[16px] overflow-hidden rounded-[12px] bg-[#FAFAF5] p-[24px] sm:flex-row sm:items-center">
              <div className="flex max-w-[380px] flex-col gap-[8px]">
                <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#FAF0D6] px-[10px] py-[4px] text-[12px] font-semibold text-[#A67C22]">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    verified_user
                  </span>
                  Peer Verification
                </span>
                <h2 className="text-[20px] leading-snug font-bold text-[#1A1A1A]">
                  Help trusted neighbors join your estate securely
                </h2>
                <p className="text-[14px] leading-[22px] text-[#8A8578]">
                  Enter a neighbor&apos;s vouch code below to verify their identity and fast-track
                  their estate approval.
                </p>
              </div>

              <div className="flex size-[104px] shrink-0 items-center justify-center self-center rounded-full bg-[#FFFFFC] shadow-sm sm:self-auto">
                <img
                  src="/assets/vouch/handshake.svg"
                  alt="Community peer vouching"
                  width={52}
                  height={52}
                  className="size-[52px]"
                />
              </div>
            </div>

            {/* Quota Meter */}
            <VouchQuotaCard quota={quota} />

            {/* Code Input Card */}
            <VouchCodeEntryCard
              code={code}
              onCodeChange={handleCodeChange}
              onSubmit={handleValidateCode}
              onOpenInfo={() => setInfoOpen(true)}
              inlineError={inlineError}
              disabled={!canVouch}
              disabledReason={disabledReason}
              isSubmitting={isFetching}
            />
          </div>

          {/* Secondary Column: Recent Vouches */}
          <div className="lg:col-span-5">
            <RecentVouchesCard records={records} maxItems={5} />
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <WhatIsVouchDialog open={infoOpen} onOpenChange={setInfoOpen} />

      <VouchFetchingModal open={isFetching} code={code} onCancel={handleCancelFetch} />
    </div>
  )
}
