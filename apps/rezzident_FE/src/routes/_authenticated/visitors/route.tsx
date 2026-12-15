import { Outlet, createFileRoute } from '@tanstack/react-router'
import { VisitorsProvider } from '#/features/visitors'

export const Route = createFileRoute('/_authenticated/visitors')({
  component: VisitorsLayout,
})

function VisitorsLayout() {
  return (
    <VisitorsProvider>
      <Outlet />
    </VisitorsProvider>
  )
}
