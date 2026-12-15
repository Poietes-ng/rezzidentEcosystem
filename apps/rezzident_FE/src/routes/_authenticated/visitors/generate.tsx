import { createFileRoute } from '@tanstack/react-router'
import { VisitorCodeFlow } from '#/features/visitors'

export const Route = createFileRoute('/_authenticated/visitors/generate')({
  component: VisitorCodeFlow,
})
