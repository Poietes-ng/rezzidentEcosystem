import { VouchApiError } from '../types/vouch.types'
import { isValidVouchCodeFormat, normalizeVouchCode } from '../utils/formatVouchCode'
import type {
  PaginatedVouchHistory,
  VouchApprovalStatus,
  VouchRecord,
  VoucheeProfile,
} from '../types/vouch.types'

export const INITIAL_VOUCH_RECORDS: VouchRecord[] = [
  {
    id: 'vch-rec-001',
    code: 'VCH-4102',
    vouchee: {
      id: 'usr-clara',
      code: 'VCH-4102',
      fullName: 'Mamah Ifeoma Clara',
      phone: '+234 808 172 8192',
      avatarUrl: '/assets/vouch/avatar-clara.png',
      relationship: 'Next-door Neighbor',
      unitLabel: 'Block B · Flat 4',
    },
    status: 'vouched',
    approvalStatus: 'approved',
    vouchedAt: '2026-07-09T03:24:00Z',
    timestampLabel: '3:24 AM',
    dateLabel: '9 Jul, 2026',
  },
  {
    id: 'vch-rec-002',
    code: 'VCH-3819',
    vouchee: {
      id: 'usr-ugochi',
      code: 'VCH-3819',
      fullName: 'Ugochi Nneoma',
      phone: '+234 808 172 8192',
      avatarUrl: '/assets/vouch/avatar-ugochi.png',
      relationship: 'Estate Neighbor',
      unitLabel: 'Block A · Flat 12',
    },
    status: 'vouched',
    approvalStatus: 'pending',
    vouchedAt: '2026-07-08T14:15:00Z',
    timestampLabel: '2:15 PM',
    dateLabel: '8 Jul, 2026',
  },
  {
    id: 'vch-rec-003',
    code: 'VCH-7290',
    vouchee: {
      id: 'usr-emeka',
      code: 'VCH-7290',
      fullName: 'Emeka Njoku',
      phone: '+234 808 172 8192',
      avatarUrl: '/assets/vouch/avatar-emeka.png',
      relationship: 'Household Member',
      unitLabel: 'Block C · Flat 2',
    },
    status: 'vouched',
    approvalStatus: 'rejected',
    vouchedAt: '2026-07-05T11:42:00Z',
    timestampLabel: '11:42 AM',
    dateLabel: '5 Jul, 2026',
    adminNote: 'Residency documentation did not match estate unit records.',
  },
  {
    id: 'vch-rec-004',
    code: 'VCH-5418',
    vouchee: {
      id: 'usr-chijioke',
      code: 'VCH-5418',
      fullName: 'Chijioke Obinna',
      phone: '+234 808 172 8192',
      avatarUrl: '/assets/vouch/avatar-chijioke.png',
      relationship: 'Colleague & Neighbor',
      unitLabel: 'Block D · Flat 7',
    },
    status: 'vouched',
    approvalStatus: 'approved',
    vouchedAt: '2026-07-02T09:10:00Z',
    timestampLabel: '9:10 AM',
    dateLabel: '2 Jul, 2026',
  },
  {
    id: 'vch-rec-005',
    code: 'VCH-6193',
    vouchee: {
      id: 'usr-chinedu',
      code: 'VCH-6193',
      fullName: 'Chinedu Okafor',
      phone: '+234 701 234 5678',
      avatarUrl: '/assets/vouch/avatar-valentine.png',
      relationship: 'Estate Neighbor',
      unitLabel: 'Block B · Flat 9',
    },
    status: 'vouched',
    approvalStatus: 'approved',
    vouchedAt: '2026-06-28T16:30:00Z',
    timestampLabel: '4:30 PM',
    dateLabel: '28 Jun, 2026',
  },
  {
    id: 'vch-rec-006',
    code: 'VCH-2094',
    vouchee: {
      id: 'usr-amaka',
      code: 'VCH-2094',
      fullName: 'Amaka Nwosu',
      phone: '+234 809 441 2201',
      avatarUrl: '/assets/vouch/avatar-clara.png',
      relationship: 'Next-door Neighbor',
      unitLabel: 'Block A · Flat 6',
    },
    status: 'vouched',
    approvalStatus: 'pending',
    vouchedAt: '2026-06-24T10:05:00Z',
    timestampLabel: '10:05 AM',
    dateLabel: '24 Jun, 2026',
  },
  {
    id: 'vch-rec-007',
    code: 'VCH-8812',
    vouchee: {
      id: 'usr-tunde',
      code: 'VCH-8812',
      fullName: 'Tunde Adeyemi',
      phone: '+234 803 912 4409',
      avatarUrl: '/assets/vouch/avatar-emeka.png',
      relationship: 'Estate Neighbor',
      unitLabel: 'Block E · Flat 1',
    },
    status: 'vouched',
    approvalStatus: 'approved',
    vouchedAt: '2026-06-19T18:45:00Z',
    timestampLabel: '6:45 PM',
    dateLabel: '19 Jun, 2026',
  },
  {
    id: 'vch-rec-008',
    code: 'VCH-3307',
    vouchee: {
      id: 'usr-zainab',
      code: 'VCH-3307',
      fullName: 'Zainab Ibrahim',
      phone: '+234 812 553 9012',
      avatarUrl: '/assets/vouch/avatar-ugochi.png',
      relationship: 'Family Friend',
      unitLabel: 'Block C · Flat 11',
    },
    status: 'vouched',
    approvalStatus: 'approved',
    vouchedAt: '2026-06-15T08:20:00Z',
    timestampLabel: '8:20 AM',
    dateLabel: '15 Jun, 2026',
  },
]

const MOCK_VOUCHEE_DIRECTORY: Record<string, VoucheeProfile> = {
  'VCH-2321': {
    id: 'usr-valentine',
    code: 'VCH-2321',
    fullName: 'Mamah Valentine Obumneme',
    phone: '+234 801 234 5678',
    avatarUrl: '/assets/vouch/avatar-valentine.png',
    relationship: 'Next-door Neighbor',
    estateName: 'Poietes Gardens Estate',
    unitLabel: 'Block B · Flat 6',
  },
  'VCH-8842': {
    id: 'usr-adebayo',
    code: 'VCH-8842',
    fullName: 'Adebayo Oluwaseun',
    phone: '+234 805 678 9012',
    avatarUrl: '/assets/vouch/avatar-chijioke.png',
    relationship: 'Estate Neighbor',
    estateName: 'Poietes Gardens Estate',
    unitLabel: 'Block A · Flat 3',
  },
}

function abortableDelay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new VouchApiError('ABORTED', 'Request cancelled.'))
      return
    }

    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    const onAbort = () => {
      window.clearTimeout(timer)
      reject(new VouchApiError('ABORTED', 'Request cancelled.'))
    }

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export async function lookupVouchCode(
  rawCode: string,
  existingRecords: VouchRecord[],
  signal?: AbortSignal,
): Promise<VoucheeProfile> {
  const code = normalizeVouchCode(rawCode)

  if (!isValidVouchCodeFormat(code)) {
    throw new VouchApiError('INVALID_CODE', 'Invalid vouch code. Please verify and try again.')
  }

  // Simulate realistic lookup latency so fetching state & cancel abort can be exercised
  await abortableDelay(1400, signal)

  if (code === 'VCH-5000') {
    throw new VouchApiError(
      'NETWORK_ERROR',
      'Our servers are currently undergoing maintenance. Please check back shortly.',
      'Server Downtime',
    )
  }

  if (code === 'VCH-9999') {
    throw new VouchApiError(
      'EXPIRED_CODE',
      'This vouch code has expired. Please ask your neighbor for a new code.',
    )
  }

  if (code === 'VCH-1111' || existingRecords.some((rec) => rec.code.toUpperCase() === code)) {
    throw new VouchApiError('ALREADY_VOUCHED', 'You have already vouched for this resident.')
  }

  if (code === 'VCH-0000') {
    throw new VouchApiError('INVALID_CODE', 'Invalid vouch code. Please verify and try again.')
  }

  const directoryProfile = MOCK_VOUCHEE_DIRECTORY[code] as VoucheeProfile | undefined
  if (directoryProfile) {
    return directoryProfile
  }

  // Fallback profile for any other well-formed VCH-#### code so QA can test freely
  return {
    id: `usr-${code.toLowerCase()}`,
    code,
    fullName: 'Mamah Valentine Obumneme',
    phone: '+234 801 234 5678',
    avatarUrl: '/assets/vouch/avatar-valentine.png',
    relationship: 'Estate Neighbor',
    estateName: 'Poietes Gardens Estate',
    unitLabel: 'Block B · Flat 6',
  }
}

export async function submitVouchEndorsement(
  vouchee: VoucheeProfile,
  signal?: AbortSignal,
): Promise<VouchRecord> {
  await abortableDelay(900, signal)

  const now = new Date()
  const timestampLabel = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
  const dateLabel = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return {
    id: `vch-rec-${Date.now()}`,
    code: vouchee.code,
    vouchee,
    status: 'vouched',
    approvalStatus: 'pending',
    vouchedAt: now.toISOString(),
    timestampLabel,
    dateLabel,
  }
}

export function paginateVouchHistory(
  records: VouchRecord[],
  options: {
    page: number
    pageSize: number
    status?: VouchApprovalStatus | 'all'
    query?: string
  },
): PaginatedVouchHistory {
  const { page, pageSize, status = 'all', query = '' } = options
  const normalizedQuery = query.trim().toLowerCase()

  const filtered = records.filter((item) => {
    const matchesStatus = status === 'all' || item.approvalStatus === status
    const matchesQuery =
      !normalizedQuery ||
      item.vouchee.fullName.toLowerCase().includes(normalizedQuery) ||
      item.vouchee.phone.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery)
    return matchesStatus && matchesQuery
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const startIndex = (safePage - 1) * pageSize
  const items = filtered.slice(startIndex, startIndex + pageSize)

  return {
    items,
    total,
    page: safePage,
    pageSize,
    totalPages,
  }
}
