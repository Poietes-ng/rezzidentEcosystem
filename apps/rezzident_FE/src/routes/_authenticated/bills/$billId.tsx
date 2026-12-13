import { createFileRoute } from '@tanstack/react-router'
import { BillDetailsPage } from '#/features/bills'

export const Route = createFileRoute('/_authenticated/bills/$billId')({
  component: BillDetailsPage,
})
