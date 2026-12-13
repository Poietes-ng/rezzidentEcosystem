import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useScheduleVisitForm } from '../hooks/useVisitorCodeForm'
import { ScheduleDateStep } from './ScheduleDateStep'
import { VisitDurationStep } from './VisitDurationStep'
import { VisitPurposeStep } from './VisitPurposeStep'
import { VisitorAccessHeader } from './VisitorAccessHeader'
import { VisitorPassConfirmation } from './VisitorPassConfirmation'
import { VisitorStepOne } from './VisitorStepOne'
import { CustomDurationModal } from './VisitorWheelModals'
import type { DurationPickerValue } from '#/shared/components/ui'
import { AlertCard } from '#/shared/components/ui'

export function ScheduleVisitFlow() {
  const navigate = useNavigate()
  const {
    draft,
    generatedPass,
    isSubmitting,
    submitError,
    clearSubmitError,
    setField,
    addVisitorFromInputs,
    removeVisitor,
    submitScheduledVisit,
    resetFlow,
    clearGeneratedPass,
    defaultDateValue,
  } = useScheduleVisitForm()

  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1)
  const [customDurationOpen, setCustomDurationOpen] = React.useState(false)

  const handleBack = () => {
    if (generatedPass) {
      clearGeneratedPass()
      return
    }
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)
      return
    }
    void navigate({ to: '/visitors/generate' })
  }

  const handleApplyCustomDuration = async (value: DurationPickerValue) => {
    setField('customDuration', value)
    setField('durationPreset', 'custom')
    setCustomDurationOpen(false)
    await submitScheduledVisit(value)
  }

  return (
    <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC]">
      <div className="mx-auto flex w-full max-w-[393px] flex-col gap-[12px] px-[24px] py-[16px] sm:max-w-[440px] sm:py-[24px]">
        <VisitorAccessHeader
          title="Schedule Visit"
          currentStep={step}
          totalSteps={4}
          onBack={handleBack}
        />

        {submitError && (
          <AlertCard
            variant="error"
            title="Scheduling Error"
            description={submitError}
            onDismiss={clearSubmitError}
          />
        )}

        {generatedPass ? (
          <VisitorPassConfirmation
            pass={generatedPass}
            onGenerateAnother={() => {
              resetFlow()
              setStep(1)
            }}
          />
        ) : step === 1 ? (
          <VisitorStepOne
            headline="Who will be visiting?"
            description="Pre-authorize your upcoming guests for seamless gate entry."
            firstName={draft.firstName}
            lastName={draft.lastName}
            visitors={draft.visitors}
            onFirstNameChange={(val) => setField('firstName', val)}
            onLastNameChange={(val) => setField('lastName', val)}
            onAddVisitor={addVisitorFromInputs}
            onRemoveVisitor={removeVisitor}
            onContinue={() => setStep(2)}
          />
        ) : step === 2 ? (
          <VisitPurposeStep
            purpose={draft.purpose}
            customPurpose={draft.customPurpose}
            onPurposeChange={(val) => setField('purpose', val)}
            onCustomPurposeChange={(val) => setField('customPurpose', val)}
            onContinue={() => setStep(3)}
          />
        ) : step === 3 ? (
          <ScheduleDateStep
            selectedDate={draft.scheduleDate}
            defaultDateValue={defaultDateValue}
            onDateSelect={(date) => setField('scheduleDate', date)}
            onContinue={() => setStep(4)}
          />
        ) : (
          <VisitDurationStep
            durationPreset={draft.durationPreset}
            customDuration={draft.customDuration}
            onDurationPresetChange={(val) => setField('durationPreset', val)}
            onOpenCustomModal={() => setCustomDurationOpen(true)}
            onSubmit={() => void submitScheduledVisit()}
            submitLabel="Schedule Visit"
            isSubmitting={isSubmitting}
          />
        )}

        <CustomDurationModal
          open={customDurationOpen}
          onOpenChange={setCustomDurationOpen}
          initialValue={draft.customDuration}
          applyLabel="Apply & Schedule Visit"
          isSubmitting={isSubmitting}
          onApply={(val) => void handleApplyCustomDuration(val)}
        />
      </div>
    </div>
  )
}
