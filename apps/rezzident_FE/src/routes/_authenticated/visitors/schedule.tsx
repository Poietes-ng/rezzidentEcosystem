import { createFileRoute } from '@tanstack/react-router'
import { ScheduleVisitFlow } from '#/features/visitors'

export const Route = createFileRoute('/_authenticated/visitors/schedule')({
  component: ScheduleVisitFlow,
})
