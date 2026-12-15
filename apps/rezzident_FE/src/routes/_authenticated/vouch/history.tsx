import { createFileRoute } from '@tanstack/react-router'
import { VouchHistoryPage } from '#/features/vouch'

export const Route = createFileRoute('/_authenticated/vouch/history')({
  component: VouchHistoryPage,
})
