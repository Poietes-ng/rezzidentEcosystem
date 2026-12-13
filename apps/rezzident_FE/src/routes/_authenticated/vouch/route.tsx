import { Outlet, createFileRoute } from '@tanstack/react-router'
import { VouchProvider } from '#/features/vouch'

export const Route = createFileRoute('/_authenticated/vouch')({
  component: VouchLayout,
})

function VouchLayout() {
  return (
    <VouchProvider>
      <Outlet />
    </VouchProvider>
  )
}
