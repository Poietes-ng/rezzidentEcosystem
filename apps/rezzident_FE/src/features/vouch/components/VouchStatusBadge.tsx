import type { VouchApprovalStatus } from '../types/vouch.types'
import { Badge } from '#/shared/components/ui'

interface VouchStatusBadgeProps {
  status: VouchApprovalStatus
}

export function VouchStatusBadge({ status }: VouchStatusBadgeProps) {
  if (status === 'approved') {
    return (
      <Badge variant="approved">
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
          check
        </span>
        Approved by Admin
      </Badge>
    )
  }

  if (status === 'pending') {
    return (
      <Badge variant="pending">
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
          schedule
        </span>
        Pending Approval
      </Badge>
    )
  }

  return (
    <Badge variant="rejected">
      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
        close
      </span>
      Not Approved
    </Badge>
  )
}
