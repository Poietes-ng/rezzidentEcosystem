import { createFileRoute } from '@tanstack/react-router'
import { BillsHomePage, validateBillsSearch } from '#/features/bills'

export const Route = createFileRoute('/_authenticated/bills/')({
  validateSearch: validateBillsSearch,
  component: BillsHomePage,
})
