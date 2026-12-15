import * as React from 'react'
import { getDurationMinutes } from '../types/visitors.types'
import type { DatePickerValue, DurationPickerValue, TimePickerValue } from '#/shared/components/ui'
import {
  Button,
  DatePicker,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DurationPicker,
  TimePicker,
} from '#/shared/components/ui'

/* ── Date Wheel Modal (Event Date / Date of Visit) ── */

interface DateWheelModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  initialValue: DatePickerValue
  applyLabel?: string
  onApply: (value: DatePickerValue) => void
}

export function DateWheelModal({
  open,
  onOpenChange,
  title,
  description = 'Scroll or tap to choose a date.',
  initialValue,
  applyLabel = 'Apply',
  onApply,
}: DateWheelModalProps) {
  const [localValue, setLocalValue] = React.useState<DatePickerValue>(initialValue)

  React.useEffect(() => {
    if (open) {
      setLocalValue(initialValue)
    }
  }, [open, initialValue])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="text-[13px]">{description}</DialogDescription>
        </DialogHeader>

        <div className="mt-[20px]">
          <DatePicker value={localValue} onChange={setLocalValue} />
        </div>

        <DialogFooter className="mt-[24px]">
          <Button
            type="button"
            variant="primary"
            className="w-full"
            onClick={() => {
              onApply(localValue)
              onOpenChange(false)
            }}
          >
            {applyLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ── Time Wheel Modal (Event Starts / Event Ends) ── */

interface TimeWheelModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  initialValue: TimePickerValue
  applyLabel?: string
  onApply: (value: TimePickerValue) => void
}

export function TimeWheelModal({
  open,
  onOpenChange,
  title,
  description = 'Select hour, minute, and period.',
  initialValue,
  applyLabel = 'Apply',
  onApply,
}: TimeWheelModalProps) {
  const [localValue, setLocalValue] = React.useState<TimePickerValue>(initialValue)

  React.useEffect(() => {
    if (open) {
      setLocalValue(initialValue)
    }
  }, [open, initialValue])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="text-[13px]">{description}</DialogDescription>
        </DialogHeader>

        <div className="mt-[20px]">
          <TimePicker value={localValue} onChange={setLocalValue} />
        </div>

        <DialogFooter className="mt-[24px]">
          <Button
            type="button"
            variant="primary"
            className="w-full"
            onClick={() => {
              onApply(localValue)
              onOpenChange(false)
            }}
          >
            {applyLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ── Custom Duration Modal (DAYS | HOURS | MINUTES) ── */

interface CustomDurationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialValue: DurationPickerValue
  applyLabel: string
  isSubmitting?: boolean
  onApply: (value: DurationPickerValue) => void
}

export function CustomDurationModal({
  open,
  onOpenChange,
  initialValue,
  applyLabel,
  isSubmitting = false,
  onApply,
}: CustomDurationModalProps) {
  const [localValue, setLocalValue] = React.useState<DurationPickerValue>(initialValue)

  React.useEffect(() => {
    if (open) {
      setLocalValue(initialValue)
    }
  }, [open, initialValue])

  const isZero = getDurationMinutes(localValue) <= 0

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isSubmitting) onOpenChange(next)
      }}
    >
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Custom Duration</DialogTitle>
          <DialogDescription className="text-[13px]">
            Choose how long this visitor code should stay active.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-[20px]">
          <DurationPicker value={localValue} onChange={setLocalValue} />
        </div>

        {isZero && (
          <p role="alert" className="mt-[10px] text-center text-[12px] text-[#C24444]">
            Please select at least 5 minutes.
          </p>
        )}

        <DialogFooter className="mt-[24px]">
          <Button
            type="button"
            variant="primary"
            disabled={isZero}
            loading={isSubmitting}
            className="w-full"
            onClick={() => onApply(localValue)}
          >
            {applyLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
