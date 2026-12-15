import * as React from 'react'
import { INITIAL_VOUCH_RECORDS, submitVouchEndorsement } from '../api/vouchApi'
import type { ResidentTier, VouchQuota, VouchRecord, VoucheeProfile } from '../types/vouch.types'

const TOTAL_QUOTA = 10

interface VouchContextValue {
  residentTier: ResidentTier
  setResidentTier: (tier: ResidentTier) => void
  quota: VouchQuota
  setRemainingQuota: (remaining: number) => void
  records: VouchRecord[]
  clearRecordsForPreview: (empty: boolean) => void
  isEmptyOverride: boolean
  pendingPreview: VoucheeProfile | null
  setPendingPreview: (profile: VoucheeProfile | null) => void
  getRecordById: (id: string) => VouchRecord | undefined
  confirmVouch: (vouchee: VoucheeProfile) => Promise<VouchRecord>
  canVouch: boolean
}

const VouchContext = React.createContext<VouchContextValue | null>(null)

export function VouchProvider({ children }: { children: React.ReactNode }) {
  const [residentTier, setResidentTier] = React.useState<ResidentTier>('tier_2')
  const [remaining, setRemaining] = React.useState<number>(7)
  const [records, setRecords] = React.useState<VouchRecord[]>(INITIAL_VOUCH_RECORDS)
  const [isEmptyOverride, setIsEmptyOverride] = React.useState<boolean>(false)
  const [pendingPreview, setPendingPreview] = React.useState<VoucheeProfile | null>(null)

  const quota = React.useMemo<VouchQuota>(
    () => ({
      remaining,
      total: TOTAL_QUOTA,
      used: Math.max(0, TOTAL_QUOTA - remaining),
    }),
    [remaining],
  )

  const visibleRecords = React.useMemo(
    () => (isEmptyOverride ? [] : records),
    [isEmptyOverride, records],
  )

  const canVouch = (residentTier === 'tier_1' || residentTier === 'tier_2') && remaining > 0

  const setRemainingQuota = React.useCallback((next: number) => {
    setRemaining(Math.min(Math.max(0, next), TOTAL_QUOTA))
  }, [])

  const clearRecordsForPreview = React.useCallback((empty: boolean) => {
    setIsEmptyOverride(empty)
  }, [])

  const getRecordById = React.useCallback(
    (id: string) => records.find((r) => r.id === id),
    [records],
  )

  const confirmVouch = React.useCallback(async (vouchee: VoucheeProfile) => {
    const newRecord = await submitVouchEndorsement(vouchee)
    setRecords((prev) => [newRecord, ...prev])
    setRemaining((prev) => Math.max(0, prev - 1))
    setIsEmptyOverride(false)
    setPendingPreview(null)
    return newRecord
  }, [])

  const value = React.useMemo<VouchContextValue>(
    () => ({
      residentTier,
      setResidentTier,
      quota,
      setRemainingQuota,
      records: visibleRecords,
      clearRecordsForPreview,
      isEmptyOverride,
      pendingPreview,
      setPendingPreview,
      getRecordById,
      confirmVouch,
      canVouch,
    }),
    [
      residentTier,
      quota,
      setRemainingQuota,
      visibleRecords,
      clearRecordsForPreview,
      isEmptyOverride,
      pendingPreview,
      getRecordById,
      confirmVouch,
      canVouch,
    ],
  )

  return <VouchContext.Provider value={value}>{children}</VouchContext.Provider>
}

export function useVouch(): VouchContextValue {
  const ctx = React.useContext(VouchContext)
  if (!ctx) {
    throw new Error('useVouch must be used within a VouchProvider')
  }
  return ctx
}
