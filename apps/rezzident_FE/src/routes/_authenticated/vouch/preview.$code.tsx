import * as React from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import type { VoucheeProfile } from '#/features/vouch'
import { VouchApiError, VouchDetailsView, lookupVouchCode, useVouch } from '#/features/vouch'
import { Alert, Button } from '#/shared/components/ui'

export const Route = createFileRoute('/_authenticated/vouch/preview/$code')({
  component: VouchPreviewRouteComponent,
})

function VouchPreviewRouteComponent() {
  const { code } = Route.useParams()
  const navigate = useNavigate()
  const { pendingPreview, records, confirmVouch, canVouch } = useVouch()

  const [profile, setProfile] = React.useState<VoucheeProfile | null>(() =>
    pendingPreview && pendingPreview.code.toUpperCase() === code.toUpperCase()
      ? pendingPreview
      : null,
  )
  const [loading, setLoading] = React.useState(!profile)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (profile) return

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    lookupVouchCode(code, records, controller.signal)
      .then((found) => {
        setProfile(found)
        setLoading(false)
      })
      .catch((err) => {
        if (err instanceof VouchApiError && err.code === 'ABORTED') return
        setError(err instanceof Error ? err.message : 'Unable to load vouch details for this code.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [code, profile, records])

  if (loading) {
    return (
      <div className="font-dmsans flex min-h-[calc(100vh-73px)] flex-col items-center justify-center gap-[16px] bg-[#FFFFFC] px-6">
        <div className="relative flex size-[120px] items-center justify-center">
          <img
            src="/assets/vouch/rosette.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full animate-spin object-cover [animation-duration:6s]"
          />
          <img
            src="/assets/vouch/verified.svg"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="relative z-10 size-[48px]"
          />
        </div>
        <p className="text-[18px] font-normal text-[#1A1A1A]">Fetching vouch details...</p>
        <Button
          type="button"
          variant="ghost"
          onClick={() => void navigate({ to: '/vouch' })}
          className="underline underline-offset-4"
        >
          Cancel This Process
        </Button>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC] px-4 py-10">
        <div className="mx-auto flex max-w-[520px] flex-col gap-5">
          <Alert
            variant="error"
            title="Unable to Load Vouch Code"
            description={error ?? 'This vouch code could not be found.'}
          />
          <Link to="/vouch">
            <Button type="button" variant="primary" className="w-full">
              Return to Vouch Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <VouchDetailsView
      mode="preview"
      vouchee={profile}
      onConfirmVouch={confirmVouch}
      disabled={!canVouch}
    />
  )
}
