import { Link, createFileRoute } from '@tanstack/react-router'
import { VouchDetailsView, useVouch } from '#/features/vouch'
import { Alert, Button } from '#/shared/components/ui'

interface VouchDetailSearch {
  submitted?: boolean
}

export const Route = createFileRoute('/_authenticated/vouch/$vouchId')({
  validateSearch: (search: Record<string, unknown>): VouchDetailSearch => ({
    submitted: search.submitted === true || search.submitted === 'true',
  }),
  component: VouchDetailRouteComponent,
})

function VouchDetailRouteComponent() {
  const { vouchId } = Route.useParams()
  const { submitted } = Route.useSearch()
  const { getRecordById } = useVouch()

  const record = getRecordById(vouchId)

  if (!record) {
    return (
      <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC] px-4 py-10">
        <div className="mx-auto flex max-w-[520px] flex-col gap-5">
          <Alert
            variant="warning"
            title="Vouch Record Not Found"
            description="We could not find a vouch record matching this reference."
          />
          <div className="flex gap-3">
            <Link to="/vouch/history" className="flex-1">
              <Button type="button" variant="secondary" className="w-full">
                View History
              </Button>
            </Link>
            <Link to="/vouch" className="flex-1">
              <Button type="button" variant="primary" className="w-full">
                Back to Vouch
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return <VouchDetailsView mode="record" record={record} justSubmitted={Boolean(submitted)} />
}
