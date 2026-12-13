import * as React from 'react'
import { EVENT_GUEST_CHIPS, formatPickerDate, formatPickerTime } from '../types/visitors.types'
import { DateWheelModal, TimeWheelModal } from './VisitorWheelModals'
import type { EventDetailsData } from '../types/visitors.types'
import type { DatePickerValue, TimePickerValue } from '#/shared/components/ui'
import { Button, Input, Switch } from '#/shared/components/ui'

interface EventDetailsFormProps {
  eventDetails: EventDetailsData
  defaultDateValue: DatePickerValue
  onChange: (patch: Partial<EventDetailsData>) => void
  onToggleEventMode: (checked: boolean) => void
  onSubmit: () => void
  isSubmitting?: boolean
}

const DEFAULT_START_TIME: TimePickerValue = {
  hour: 12,
  minute: 0,
  period: 'PM',
}

const DEFAULT_END_TIME: TimePickerValue = {
  hour: 6,
  minute: 0,
  period: 'PM',
}

export function EventDetailsForm({
  eventDetails,
  defaultDateValue,
  onChange,
  onToggleEventMode,
  onSubmit,
  isSubmitting = false,
}: EventDetailsFormProps) {
  const [dateModalOpen, setDateModalOpen] = React.useState(false)
  const [startModalOpen, setStartModalOpen] = React.useState(false)
  const [endModalOpen, setEndModalOpen] = React.useState(false)

  const parsedGuests = Number.parseInt(eventDetails.guestCount, 10)
  const isGuestCountValid =
    eventDetails.guestCount.trim().length > 0 && !Number.isNaN(parsedGuests) && parsedGuests > 0

  const isFormValid =
    eventDetails.eventName.trim().length > 0 &&
    eventDetails.eventDate !== null &&
    eventDetails.eventStarts !== null &&
    eventDetails.eventEnds !== null &&
    isGuestCountValid

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid || isSubmitting) return
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="font-dmsans flex flex-col gap-[24px]" noValidate>
      <div className="flex flex-col gap-[8px]">
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
          Event Details
        </h2>
        <p className="text-[14px] leading-[20px] font-normal text-[#8A8578]">
          Enter your event details to generate a single shared access code.
        </p>
      </div>

      {/* Event Name */}
      <div className="flex flex-col gap-[8px]">
        <label
          htmlFor="event-name-input"
          className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]"
        >
          Event Name
        </label>
        <Input
          id="event-name-input"
          placeholder="e.g. Birthday Dinner, Housewarming"
          value={eventDetails.eventName}
          onChange={(e) => onChange({ eventName: e.target.value })}
        />
      </div>

      {/* Event Date — exact 48px Figma Dropdown + calendar_month */}
      <div className="flex flex-col gap-[8px]">
        <span className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]">Event Date</span>
        <button
          type="button"
          onClick={() => setDateModalOpen(true)}
          className="flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-left text-[15px] transition-colors hover:border-[#1A1A1A] focus-visible:border-[#1A1A1A] focus-visible:outline-none"
        >
          <span
            className={eventDetails.eventDate ? 'font-medium text-[#1A1A1A]' : 'text-[#9A9488]'}
          >
            {eventDetails.eventDate ? formatPickerDate(eventDetails.eventDate) : 'Select date'}
          </span>
          <span className="material-symbols-outlined text-[20px] text-[#8A8578]" aria-hidden="true">
            calendar_month
          </span>
        </button>
      </div>

      {/* Event Starts — exact 48px Figma Dropdown + schedule */}
      <div className="flex flex-col gap-[8px]">
        <span className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]">Event Starts</span>
        <button
          type="button"
          onClick={() => setStartModalOpen(true)}
          className="flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-left text-[15px] transition-colors hover:border-[#1A1A1A] focus-visible:border-[#1A1A1A] focus-visible:outline-none"
        >
          <span
            className={eventDetails.eventStarts ? 'font-medium text-[#1A1A1A]' : 'text-[#9A9488]'}
          >
            {eventDetails.eventStarts ? formatPickerTime(eventDetails.eventStarts) : 'Select time'}
          </span>
          <span className="material-symbols-outlined text-[20px] text-[#8A8578]" aria-hidden="true">
            schedule
          </span>
        </button>
      </div>

      {/* Event Ends — exact 48px Figma Dropdown + schedule */}
      <div className="flex flex-col gap-[8px]">
        <span className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]">Event Ends</span>
        <button
          type="button"
          onClick={() => setEndModalOpen(true)}
          className="flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#E5E2DC] bg-[#FAFAF5] px-[16px] text-left text-[15px] transition-colors hover:border-[#1A1A1A] focus-visible:border-[#1A1A1A] focus-visible:outline-none"
        >
          <span
            className={eventDetails.eventEnds ? 'font-medium text-[#1A1A1A]' : 'text-[#9A9488]'}
          >
            {eventDetails.eventEnds ? formatPickerTime(eventDetails.eventEnds) : 'Select time'}
          </span>
          <span className="material-symbols-outlined text-[20px] text-[#8A8578]" aria-hidden="true">
            schedule
          </span>
        </button>
      </div>

      {/* Number of Guests — 34px Figma Suggestion Tags + input + subtle notice */}
      <div className="flex flex-col gap-[10px]">
        <label
          htmlFor="event-guest-count"
          className="text-[14px] leading-[18px] font-medium text-[#1A1A1A]"
        >
          Number of Guests
        </label>

        <div className="flex flex-wrap gap-[8px]">
          {EVENT_GUEST_CHIPS.map((count) => {
            const selected = eventDetails.guestCount === String(count)
            return (
              <button
                key={count}
                type="button"
                onClick={() => onChange({ guestCount: String(count) })}
                className={
                  selected
                    ? 'h-[34px] min-w-[46px] cursor-pointer rounded-[8px] border border-[#1A1A1A] bg-[#1A1A1A] px-[14px] text-[13px] font-semibold text-[#FAFAF5] transition-colors'
                    : 'h-[34px] min-w-[46px] cursor-pointer rounded-[8px] border border-[#ECEAE2] bg-[#FAFAF5] px-[14px] text-[13px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#F2F1EC]'
                }
              >
                {count}
              </button>
            )
          })}
        </div>

        <Input
          id="event-guest-count"
          type="number"
          min={1}
          max={500}
          inputMode="numeric"
          placeholder="Enter number of expected guests"
          value={eventDetails.guestCount}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^\d]/g, '')
            onChange({ guestCount: raw })
          }}
        />

        <p className="text-[12px] leading-[16px] font-normal text-[#8A8578]">
          Your shared code automatically expires once the guest limit is reached.
        </p>
      </div>

      {/* Hosting an event? Switch ON with exact celebration icon */}
      <div className="flex flex-col gap-[6px]">
        <div className="flex items-center justify-between gap-[16px]">
          <label
            htmlFor="event-mode-switch-on"
            className="inline-flex cursor-pointer items-center gap-[8px] text-[14px] leading-[18px] font-semibold text-[#1A1A1A]"
          >
            <span
              className="material-symbols-outlined text-[20px] text-[#1A1A1A]"
              aria-hidden="true"
            >
              celebration
            </span>
            <span>Hosting an event?</span>
          </label>

          <Switch id="event-mode-switch-on" checked={true} onCheckedChange={onToggleEventMode} />
        </div>

        <p className="text-[12px] leading-[16px] font-normal text-[#8A8578]">
          Switch off to add individual visitors
        </p>
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={!isFormValid}
        loading={isSubmitting}
        className="mt-[4px] w-full"
      >
        Create Event Code
      </Button>

      {/* Wheel Picker Modals */}
      <DateWheelModal
        open={dateModalOpen}
        onOpenChange={setDateModalOpen}
        title="Event Date"
        initialValue={eventDetails.eventDate ?? defaultDateValue}
        applyLabel="Apply"
        onApply={(eventDate) => onChange({ eventDate })}
      />

      <TimeWheelModal
        open={startModalOpen}
        onOpenChange={setStartModalOpen}
        title="Event Starts"
        initialValue={eventDetails.eventStarts ?? DEFAULT_START_TIME}
        applyLabel="Apply"
        onApply={(eventStarts) => onChange({ eventStarts })}
      />

      <TimeWheelModal
        open={endModalOpen}
        onOpenChange={setEndModalOpen}
        title="Event Ends"
        initialValue={eventDetails.eventEnds ?? DEFAULT_END_TIME}
        applyLabel="Apply"
        onApply={(eventEnds) => onChange({ eventEnds })}
      />
    </form>
  )
}
