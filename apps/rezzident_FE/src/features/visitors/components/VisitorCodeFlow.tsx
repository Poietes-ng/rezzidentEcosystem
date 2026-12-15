import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useVisitorCodeForm } from '../hooks/useVisitorCodeForm'
import { EventDetailsForm } from './EventDetailsForm'
import { VisitDurationStep } from './VisitDurationStep'
import { VisitPurposeStep } from './VisitPurposeStep'
import { VisitorAccessHeader } from './VisitorAccessHeader'
import { VisitorPassConfirmation } from './VisitorPassConfirmation'
import { VisitorStepOne } from './VisitorStepOne'
import { CustomDurationModal } from './VisitorWheelModals'
import type { DurationPickerValue } from '#/shared/components/ui'
import { AlertCard } from '#/shared/components/ui'

export function VisitorCodeFlow() {
  const navigate = useNavigate()
  const {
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
    submitVisitorCode,
    submitEventCode,
    resetFlow,
    clearGeneratedPass,
    defaultDateValue,
  } = useVisitorCodeForm()

  const [step, setStep] = React.useState<1 | 2 | 3>(1)
  const [customDurationOpen, setCustomDurationOpen] = React.useState(false)

  const handleBack = () => {
    if (generatedPass) {
      clearGeneratedPass()
      return
    }
    if (draft.isEventMode) {
      setField('isEventMode', false)
      return
    }
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3)
      return
    }
    void navigate({ to: '/' })
  }

  const handleSwitchToSchedule = () => {
    clearGeneratedPass()
    setField('isEventMode', false)
    void navigate({ to: '/visitors/schedule' })
  }

  const handleApplyCustomDuration = async (value: DurationPickerValue) => {
    setField('customDuration', value)
    setField('durationPreset', 'custom')
    setCustomDurationOpen(false)
    await submitVisitorCode(value)
  }

  const totalSteps = draft.isEventMode ? 1 : 3
  const currentStep = draft.isEventMode ? 1 : step

  return (
    <div className="font-dmsans min-h-[calc(100vh-73px)] bg-[#FFFFFC]">
      <div className="mx-auto flex w-full max-w-[393px] flex-col gap-[12px] px-[24px] py-[16px] sm:max-w-[440px] sm:py-[24px]">
        <VisitorAccessHeader
          title="Visitor Code"
          currentStep={currentStep}
          totalSteps={totalSteps}
          onBack={handleBack}
          rightAction={{
            icon: 'calendar_add_on',
            label: 'Schedule Visit',
            onClick: handleSwitchToSchedule,
          }}
        />

        {submitError && (
          <AlertCard
            variant="error"
            title="Code Generation Error"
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
        ) : draft.isEventMode ? (
          <EventDetailsForm
            eventDetails={draft.eventDetails}
            defaultDateValue={defaultDateValue}
            onChange={updateEventDetails}
            onToggleEventMode={(checked) => setField('isEventMode', checked)}
            onSubmit={submitEventCode}
            isSubmitting={isSubmitting}
          />
        ) : step === 1 ? (
          <VisitorStepOne
            headline="Who is visiting you?"
            description="Enter your visitor's name to generate an instant gate access code."
            firstName={draft.firstName}
            lastName={draft.lastName}
            visitors={draft.visitors}
            onFirstNameChange={(val) => setField('firstName', val)}
            onLastNameChange={(val) => setField('lastName', val)}
            onAddVisitor={addVisitorFromInputs}
            onRemoveVisitor={removeVisitor}
            onContinue={() => setStep(2)}
            showEventToggle
            isEventMode={draft.isEventMode}
            onToggleEventMode={(checked) => setField('isEventMode', checked)}
            recentVisitors={recentVisitors}
            onReinviteRecent={(recent) => {
              addRecentVisitor(recent)
              setStep(2)
            }}
          />
        ) : step === 2 ? (
          <VisitPurposeStep
            purpose={draft.purpose}
            customPurpose={draft.customPurpose}
            onPurposeChange={(val) => setField('purpose', val)}
            onCustomPurposeChange={(val) => setField('customPurpose', val)}
            onContinue={() => setStep(3)}
          />
        ) : (
          <VisitDurationStep
            durationPreset={draft.durationPreset}
            customDuration={draft.customDuration}
            onDurationPresetChange={(val) => setField('durationPreset', val)}
            onOpenCustomModal={() => setCustomDurationOpen(true)}
            onSubmit={() => void submitVisitorCode()}
            submitLabel="Generate Code"
            isSubmitting={isSubmitting}
          />
        )}

        <CustomDurationModal
          open={customDurationOpen}
          onOpenChange={setCustomDurationOpen}
          initialValue={draft.customDuration}
          applyLabel="Apply & Generate Code"
          isSubmitting={isSubmitting}
          onApply={(val) => void handleApplyCustomDuration(val)}
        />
      </div>
    </div>
  )
}
