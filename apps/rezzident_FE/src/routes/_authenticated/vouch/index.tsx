import { createFileRoute } from '@tanstack/react-router'
import { VouchDashboardPage } from '#/features/vouch'

export const Route = createFileRoute('/_authenticated/vouch/')({
  component: VouchDashboardPage,
})
