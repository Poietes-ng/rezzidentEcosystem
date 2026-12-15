import * as React from 'react'
import {
  INITIAL_RECENT_VISITORS,
  createEventAccessCode,
  generateVisitorCode,
  scheduleVisitorAccess,
} from '../api/visitorsApi'
import { DURATION_PRESETS, formatPickerDuration, getDurationMinutes } from '../types/visitors.types'
import type {
  DurationPresetValue,
  EventDetailsData,
  GeneratedVisitorPass,
  RecentVisitor,
  VisitorEntry,
} from '../types/visitors.types'
import type { DatePickerValue, DurationPickerValue } from '#/shared/components/ui'

export interface SharedVisitorDraft {
  firstName: string
  lastName: string
  visitors: VisitorEntry[]
  purpose: string
  customPurpose: string
  durationPreset: DurationPresetValue | ''
  customDuration: DurationPickerValue
  isEventMode: boolean
  eventDetails: EventDetailsData
  scheduleDate: DatePickerValue | null
}

function getDefaultDate(): DatePickerValue {
  const d = new Date()
  return {
    day: d.getDate(),
    month: d.getMonth() + 1,
    year: d.getFullYear(),
  }
}

const INITIAL_DRAFT: SharedVisitorDraft = {
  firstName: '',
  lastName: '',
  visitors: [],
  purpose: '',
  customPurpose: '',
  durationPreset: '',
  customDuration: { days: 0, hours: 2, minutes: 0 },
  isEventMode: false,
  eventDetails: {
    eventName: '',
    eventDate: null,
    eventStarts: null,
    eventEnds: null,
    guestCount: '',
  },
  scheduleDate: null,
}

interface VisitorsContextValue {
  draft: SharedVisitorDraft
  recentVisitors: RecentVisitor[]
  generatedPass: GeneratedVisitorPass | null
  isSubmitting: boolean
  submitError: string | null
  clearSubmitError: () => void
  setField: <TKey extends keyof SharedVisitorDraft>(
    key: TKey,
    value: SharedVisitorDraft[TKey],
  ) => void
  updateEventDetails: (patch: Partial<EventDetailsData>) => void
  addVisitorFromInputs: () => boolean
  addRecentVisitor: (recent: RecentVisitor) => void
  removeVisitor: (id: string) => void
  getEffectiveVisitors: () => VisitorEntry[]
  getEffectivePurpose: () => string
  getEffectiveDuration: (override?: DurationPickerValue) => {
    label: string
    minutes: number
  }
  submitVisitorCode: (customOverride?: DurationPickerValue) => Promise<void>
  submitEventCode: () => Promise<void>
  submitScheduledVisit: (customOverride?: DurationPickerValue) => Promise<void>
  resetFlow: () => void
  clearGeneratedPass: () => void
  defaultDateValue: DatePickerValue
}

const VisitorsContext = React.createContext<VisitorsContextValue | null>(null)

export function VisitorsProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = React.useState<SharedVisitorDraft>(INITIAL_DRAFT)
  const [recentVisitors, setRecentVisitors] =
    React.useState<RecentVisitor[]>(INITIAL_RECENT_VISITORS)
  const [generatedPass, setGeneratedPass] = React.useState<GeneratedVisitorPass | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const defaultDateValue = React.useMemo(() => getDefaultDate(), [])

  const setField = React.useCallback(
    <TKey extends keyof SharedVisitorDraft>(key: TKey, value: SharedVisitorDraft[TKey]) => {
      setDraft((prev) => ({ ...prev, [key]: value }))
    },
    [],
  )

  const updateEventDetails = React.useCallback((patch: Partial<EventDetailsData>) => {
    setDraft((prev) => ({
      ...prev,
      eventDetails: { ...prev.eventDetails, ...patch },
    }))
  }, [])

  const addVisitorFromInputs = React.useCallback((): boolean => {
    const first = draft.firstName.trim()
    const last = draft.lastName.trim()
    if (!first || !last) return false

    const newEntry: VisitorEntry = {
      id: `v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      firstName: first,
      lastName: last,
    }
    setDraft((prev) => ({
      ...prev,
      visitors: [...prev.visitors, newEntry],
      firstName: '',
      lastName: '',
    }))
    return true
  }, [draft.firstName, draft.lastName])

  const addRecentVisitor = React.useCallback((recent: RecentVisitor) => {
    setDraft((prev) => {
      const exists = prev.visitors.some(
        (v) =>
          v.firstName.toLowerCase() === recent.firstName.toLowerCase() &&
          v.lastName.toLowerCase() === recent.lastName.toLowerCase(),
      )
      const nextVisitors = exists
        ? prev.visitors
        : [
            ...prev.visitors,
            {
              id: `v-recent-${recent.id}-${Date.now()}`,
              firstName: recent.firstName,
              lastName: recent.lastName,
            },
          ]

      return {
        ...prev,
        visitors: nextVisitors,
        purpose: prev.purpose || recent.defaultPurpose || '',
      }
    })
  }, [])

  const removeVisitor = React.useCallback((id: string) => {
    setDraft((prev) => ({
      ...prev,
      visitors: prev.visitors.filter((v) => v.id !== id),
    }))
  }, [])

  const getEffectiveVisitors = React.useCallback((): VisitorEntry[] => {
    const first = draft.firstName.trim()
    const last = draft.lastName.trim()
    if (first && last) {
      return [...draft.visitors, { id: 'draft-current', firstName: first, lastName: last }]
    }
    return draft.visitors
  }, [draft.firstName, draft.lastName, draft.visitors])

  const getEffectivePurpose = React.useCallback((): string => {
    if (draft.purpose === 'Others') {
      return draft.customPurpose.trim()
    }
    return draft.purpose.trim()
  }, [draft.purpose, draft.customPurpose])

  const getEffectiveDuration = React.useCallback(
    (override?: DurationPickerValue) => {
      if (override || draft.durationPreset === 'custom') {
        const dur = override ?? draft.customDuration
        return {
          label: formatPickerDuration(dur),
          minutes: getDurationMinutes(dur),
        }
      }
      const preset = DURATION_PRESETS.find((p) => p.value === draft.durationPreset)
      return {
        label: preset?.label ?? '',
        minutes: preset?.minutes ?? 0,
      }
    },
    [draft.durationPreset, draft.customDuration],
  )

  const appendToRecent = React.useCallback((visitors: VisitorEntry[], purpose: string) => {
    setRecentVisitors((prev) => {
      const added: RecentVisitor[] = visitors.map((v) => ({
        id: `rv-${Date.now()}-${v.id}`,
        firstName: v.firstName,
        lastName: v.lastName,
        lastVisitedLabel: 'Just now',
        defaultPurpose: purpose,
      }))
      const deduped = prev.filter(
        (existing) =>
          !added.some(
            (a) =>
              a.firstName.toLowerCase() === existing.firstName.toLowerCase() &&
              a.lastName.toLowerCase() === existing.lastName.toLowerCase(),
          ),
      )
      return [...added, ...deduped].slice(0, 6)
    })
  }, [])

  const submitVisitorCode = React.useCallback(
    async (customOverride?: DurationPickerValue) => {
      const visitors = getEffectiveVisitors()
      const purpose = getEffectivePurpose()
      const duration = getEffectiveDuration(customOverride)

      if (visitors.length === 0 || !purpose || duration.minutes <= 0) {
        setSubmitError('Please complete all required fields before generating a code.')
        return
      }

      setIsSubmitting(true)
      setSubmitError(null)
      try {
        const pass = await generateVisitorCode({
          visitors,
          reasonForVisit: purpose,
          durationLabel: duration.label,
          durationMinutes: duration.minutes,
        })
        appendToRecent(visitors, purpose)
        setGeneratedPass(pass)
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Unable to generate visitor code. Please try again.',
        )
      } finally {
        setIsSubmitting(false)
      }
    },
    [appendToRecent, getEffectiveDuration, getEffectivePurpose, getEffectiveVisitors],
  )

  const submitEventCode = React.useCallback(async () => {
    const { eventName, eventDate, eventStarts, eventEnds, guestCount } = draft.eventDetails
    const parsedGuests = Number.parseInt(guestCount, 10)
    if (
      !eventName.trim() ||
      !eventDate ||
      !eventStarts ||
      !eventEnds ||
      Number.isNaN(parsedGuests) ||
      parsedGuests <= 0
    ) {
      setSubmitError('Please complete all required event details.')
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const pass = await createEventAccessCode({
        eventName,
        eventDate,
        eventStarts,
        eventEnds,
        guestCount: parsedGuests,
      })
      setGeneratedPass(pass)
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to create event code. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }, [draft.eventDetails])

  const submitScheduledVisit = React.useCallback(
    async (customOverride?: DurationPickerValue) => {
      const visitors = getEffectiveVisitors()
      const purpose = getEffectivePurpose()
      const duration = getEffectiveDuration(customOverride)
      const visitDate = draft.scheduleDate

      if (visitors.length === 0 || !purpose || !visitDate || duration.minutes <= 0) {
        setSubmitError('Please complete all required scheduling fields.')
        return
      }

      setIsSubmitting(true)
      setSubmitError(null)
      try {
        const pass = await scheduleVisitorAccess({
          visitors,
          reasonForVisit: purpose,
          visitDate,
          durationLabel: duration.label,
          durationMinutes: duration.minutes,
        })
        appendToRecent(visitors, purpose)
        setGeneratedPass(pass)
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Unable to schedule visit. Please try again.',
        )
      } finally {
        setIsSubmitting(false)
      }
    },
    [
      appendToRecent,
      draft.scheduleDate,
      getEffectiveDuration,
      getEffectivePurpose,
      getEffectiveVisitors,
    ],
  )

  const resetFlow = React.useCallback(() => {
    setDraft(INITIAL_DRAFT)
    setGeneratedPass(null)
    setSubmitError(null)
  }, [])

  const clearGeneratedPass = React.useCallback(() => {
    setGeneratedPass(null)
  }, [])

  const clearSubmitError = React.useCallback(() => {
    setSubmitError(null)
  }, [])

  const value = React.useMemo<VisitorsContextValue>(
    () => ({
      draft,
      recentVisitors,
      generatedPass,
      isSubmitting,
      submitError,
      clearSubmitError,
      setField,
      updateEventDetails,
      addVisitorFromInputs,
      addRecentVisitor,
      removeVisitor,
      getEffectiveVisitors,
      getEffectivePurpose,
      getEffectiveDuration,
      submitVisitorCode,
      submitEventCode,
      submitScheduledVisit,
      resetFlow,
      clearGeneratedPass,
      defaultDateValue,
    }),
    [
      draft,
      recentVisitors,
      generatedPass,
      isSubmitting,
      submitError,
      clearSubmitError,
      setField,
      updateEventDetails,
      addVisitorFromInputs,
      addRecentVisitor,
      removeVisitor,
      getEffectiveVisitors,
      getEffectivePurpose,
      getEffectiveDuration,
      submitVisitorCode,
      submitEventCode,
      submitScheduledVisit,
      resetFlow,
      clearGeneratedPass,
      defaultDateValue,
    ],
  )

  return <VisitorsContext.Provider value={value}>{children}</VisitorsContext.Provider>
}

export function useVisitorCodeForm() {
  const ctx = React.useContext(VisitorsContext)
  if (!ctx) {
    throw new Error('useVisitorCodeForm must be used within a VisitorsProvider')
  }
  return ctx
}

export function useScheduleVisitForm() {
  return useVisitorCodeForm()
}
