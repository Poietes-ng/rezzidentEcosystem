import * as React from 'react'
import { Link } from '@tanstack/react-router'
import type { GeneratedVisitorPass } from '../types/visitors.types'
import { Badge, Button } from '#/shared/components/ui'

interface VisitorPassConfirmationProps {
  pass: GeneratedVisitorPass
  onGenerateAnother: () => void
}

export function VisitorPassConfirmation({ pass, onGenerateAnother }: VisitorPassConfirmationProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pass.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const titleLabel =
    pass.mode === 'event'
      ? 'Event Code Created'
      : pass.mode === 'scheduled'
        ? 'Visit Scheduled'
        : 'Visitor Code Generated'

  return (
    <div className="font-dmsans flex flex-col gap-[20px]">
      {/* Success Hero */}
      <div className="flex flex-col items-center gap-[12px] rounded-[16px] bg-[#1A1A1A] px-[24px] py-[28px] text-center text-white">
        <div className="flex size-[56px] items-center justify-center rounded-full bg-[#FFE022] text-[#1A1A1A]">
          <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
            check
          </span>
        </div>

        <div className="flex flex-col gap-[4px]">
          <h2 className="text-[20px] font-bold">{titleLabel}</h2>
          <p className="text-[13px] text-white/70">
            Share this gate access code with your {pass.mode === 'event' ? 'guests' : 'visitor'}
          </p>
        </div>

        <div className="mt-[8px] flex w-full items-center justify-between rounded-[12px] bg-white/10 px-[18px] py-[14px]">
          <span className="text-[26px] font-bold tracking-[0.12em] text-[#FFE022]">
            {pass.code}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-[6px] rounded-[8px] bg-white px-[12px] py-[8px] text-[13px] font-semibold text-[#1A1A1A] transition-opacity hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Pass Summary Card */}
      <section className="flex flex-col gap-[14px] rounded-[12px] bg-[#FAFAF5] p-[20px]">
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-[#1A1A1A]">Access Summary</h3>
          <Badge variant="approved">Active</Badge>
        </div>

        <dl className="flex flex-col gap-[12px] text-[14px]">
          {pass.mode === 'event' ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#8A8578]">Event Name</dt>
                <dd className="font-semibold text-[#1A1A1A]">{pass.eventName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#8A8578]">Guest Limit</dt>
                <dd className="font-semibold text-[#1A1A1A]">{pass.guestLimit} guests</dd>
              </div>
            </>
          ) : (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-[#8A8578]">
                {pass.visitorNames.length > 1 ? 'Visitors' : 'Visitor'}
              </dt>
              <dd className="text-right font-semibold text-[#1A1A1A]">
                {pass.visitorNames.join(', ')}
              </dd>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#8A8578]">Purpose</dt>
            <dd className="font-medium text-[#1A1A1A]">{pass.reasonForVisit}</dd>
          </div>

          {pass.visitDateLabel && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#8A8578]">Date</dt>
              <dd className="font-medium text-[#1A1A1A]">{pass.visitDateLabel}</dd>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#8A8578]">{pass.mode === 'event' ? 'Time Window' : 'Duration'}</dt>
            <dd className="font-medium text-[#1A1A1A]">{pass.durationLabel}</dd>
          </div>
        </dl>
      </section>

      <div className="flex flex-col gap-[10px]">
        <Button type="button" variant="primary" className="w-full" onClick={onGenerateAnother}>
          Generate Another Code
        </Button>
        <Link to="/" className="w-full">
          <Button type="button" variant="secondary" className="w-full">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
