import { colors } from '@rezzident/design-tokens'
import { REPORT_CATEGORY_LABELS } from '../../utils/reportActions'
import type { ReactNode } from 'react'
import type { GeneratedBillReport } from '../../types/bills.types'
import { Button } from '#/shared/components/ui'

export interface ReportSuccessViewProps {
  mode: 'download' | 'email'
  report: GeneratedBillReport
  onViewReport?: () => void
  onDone: () => void
}

const PRIMARY_BTN_STYLE = {
  height: '52px',
  minHeight: '52px',
  radius: '12px',
  fontSize: '15px',
  fontWeight: '600',
}

const SECONDARY_BTN_STYLE = {
  ...PRIMARY_BTN_STYLE,
  bgColor: colors.lightCream,
  borderColor: colors.stoneEdge,
}

export function ReportSuccessView({
  mode,
  report,
  onViewReport,
  onDone,
}: ReportSuccessViewProps): ReactNode {
  const categoryLabel = REPORT_CATEGORY_LABELS[report.category]
  const isDownload = mode === 'download'

  const title = isDownload ? 'Download Successful' : 'Report Sent to Email'
  const description = isDownload
    ? `Your ${categoryLabel} report for ${report.dateRangeLabel} has been downloaded as a PDF to your Downloads folder.`
    : `Your ${categoryLabel} report for ${report.dateRangeLabel} has been sent as a PDF to your email address. Check your inbox to view or share it.`

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <div
        aria-hidden="true"
        className="bg-successGreen/15 flex h-28 w-28 items-center justify-center rounded-full"
      >
        <div className="bg-successGreen flex h-20 w-20 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-[42px] text-white">check</span>
        </div>
      </div>

      <h1 className="font-dmsans text-actionDark mt-7 text-[26px] leading-8 font-bold">{title}</h1>

      <p className="font-dmsans text-warmGray mt-3 max-w-[320px] text-[14px] leading-6">
        {description}
      </p>

      {isDownload ? (
        <div className="mt-8 grid w-full max-w-[345px] grid-cols-2 gap-3">
          <Button
            variant="secondary"
            onClick={onViewReport}
            className="w-full"
            buttonStyle={SECONDARY_BTN_STYLE}
          >
            View Report
          </Button>
          <Button
            variant="primary"
            onClick={onDone}
            className="w-full"
            buttonStyle={PRIMARY_BTN_STYLE}
          >
            Done
          </Button>
        </div>
      ) : (
        <div className="mt-8 w-full max-w-[345px]">
          <Button
            variant="primary"
            onClick={onDone}
            className="w-full"
            buttonStyle={PRIMARY_BTN_STYLE}
          >
            Done
          </Button>
        </div>
      )}
    </main>
  )
}
