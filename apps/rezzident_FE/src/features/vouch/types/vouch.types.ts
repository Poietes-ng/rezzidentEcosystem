export type VouchApprovalStatus = 'approved' | 'pending' | 'rejected'

export type ResidentTier = 'tier_0' | 'tier_1' | 'tier_2'

export interface VouchQuota {
  remaining: number
  total: number
  used: number
}

export interface VoucheeProfile {
  id: string
  code: string
  fullName: string
  phone: string
  avatarUrl: string
  relationship?: string
  estateName?: string
  unitLabel?: string
}

export interface VouchRecord {
  id: string
  code: string
  vouchee: VoucheeProfile
  status: 'vouched'
  approvalStatus: VouchApprovalStatus
  vouchedAt: string
  timestampLabel: string
  dateLabel: string
  adminNote?: string
}

export type VouchErrorCode =
  | 'INVALID_CODE'
  | 'EXPIRED_CODE'
  | 'ALREADY_VOUCHED'
  | 'NETWORK_ERROR'
  | 'QUOTA_DEPLETED'
  | 'TIER_RESTRICTED'
  | 'ABORTED'

export class VouchApiError extends Error {
  readonly code: VouchErrorCode
  readonly title?: string

  constructor(code: VouchErrorCode, message: string, title?: string) {
    super(message)
    this.name = 'VouchApiError'
    this.code = code
    this.title = title
  }
}

export interface VouchDashboardState {
  residentTier: ResidentTier
  quota: VouchQuota
  recentVouches: VouchRecord[]
}

export interface PaginatedVouchHistory {
  items: VouchRecord[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
