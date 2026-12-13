import { ExportReportModal } from './ExportReportModal'
import { ReportGeneratedModal } from './ReportGeneratedModal'
import { ReportLoadingOverlay } from './ReportLoadingOverlay'
import type { ReactNode } from 'react'
import type { UseExportReportReturn } from '../../hooks/useExportReport'
import type { ReportDeliveryError } from './ReportGeneratedModal'
import type { ReportLoadingMode } from './ReportLoadingOverlay'

export interface ExportReportFlowProps {
  flow: UseExportReportReturn
  onVerifyEmail: () => void
}

export function ExportReportFlow({ flow, onVerifyEmail }: ExportReportFlowProps): ReactNode {
  const isConfigureOpen = flow.stage === 'configure' || flow.stage === 'generate-failed'
  const isReadyOpen =
    flow.stage === 'ready' || flow.stage === 'download-failed' || flow.stage === 'email-failed'

  const loadingMode: ReportLoadingMode | null =
    flow.stage === 'generating'
      ? 'generating'
      : flow.stage === 'downloading'
        ? 'downloading'
        : flow.stage === 'sending-email'
          ? 'sending-email'
          : null

  const deliveryError: ReportDeliveryError =
    flow.stage === 'download-failed' ? 'download' : flow.stage === 'email-failed' ? 'email' : null

  return (
    <>
      <ExportReportModal
        open={isConfigureOpen}
        params={flow.params}
        matchingBillCount={flow.matchingBillCount}
        hasGenerateError={flow.stage === 'generate-failed'}
        isSubmitting={flow.isSubmitting}
        onSelectCategory={flow.setCategory}
        onSelectPreset={flow.setDatePreset}
        onChangeCustomRange={flow.setCustomRange}
        onGenerate={flow.handleGenerate}
        onDismissError={flow.dismissError}
        onClose={flow.closeExport}
      />

      <ReportGeneratedModal
        open={isReadyOpen}
        report={flow.report}
        isEmailUnverified={flow.isEmailUnverified}
        errorType={deliveryError}
        isSubmitting={flow.isSubmitting}
        onDownload={flow.handleDownload}
        onSendEmail={flow.handleSendEmail}
        onShareReport={flow.handleShareReport}
        onVerifyEmail={onVerifyEmail}
        onDismissError={flow.dismissError}
        onClose={flow.closeExport}
      />

      <ReportLoadingOverlay mode={loadingMode} />
    </>
  )
}
