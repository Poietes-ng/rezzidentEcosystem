import { useMutation } from '@tanstack/react-query'
import { useCallback, useMemo, useRef, useState } from 'react'
import {
  countMatchingBillsForReport,
  downloadBillReport,
  generateBillReport,
  isReportEmailUnverified,
  sendBillReportEmail,
} from '../api/billsQueries'
import { shareReportDocument, triggerReportFileDownload } from '../utils/reportActions'
import type {
  DatePreset,
  ExportReportStage,
  GeneratedBillReport,
  GenerateReportParams,
  ReportCategory,
} from '../types/bills.types'
import type { ToastVariant } from '#/shared/components/ui'

export interface UseExportReportParams {
  showToast: (message: string, variant?: ToastVariant) => void
}

export interface UseExportReportReturn {
  stage: ExportReportStage
  params: GenerateReportParams
  report: GeneratedBillReport | null
  matchingBillCount: number
  isEmailUnverified: boolean
  isSubmitting: boolean
  openExport: (initialCategory?: ReportCategory) => void
  closeExport: () => void
  dismissError: () => void
  setCategory: (category: ReportCategory) => void
  setDatePreset: (preset: DatePreset) => void
  setCustomRange: (from?: string, to?: string) => void
  handleGenerate: () => void
  handleDownload: () => void
  handleSendEmail: () => void
  handleShareReport: () => void
  handleViewReport: () => void
}

const DEFAULT_PARAMS: GenerateReportParams = {
  category: 'all',
  datePreset: 'today',
}

export function useExportReport({ showToast }: UseExportReportParams): UseExportReportReturn {
  const [stage, setStage] = useState<ExportReportStage>('closed')
  const [params, setParams] = useState<GenerateReportParams>(DEFAULT_PARAMS)
  const [report, setReport] = useState<GeneratedBillReport | null>(null)
  const inFlightRef = useRef<boolean>(false)

  const generateMutation = useMutation({
    mutationFn: (nextParams: GenerateReportParams) => generateBillReport(nextParams),
  })

  const downloadMutation = useMutation({
    mutationFn: (reportId: string) => downloadBillReport(reportId),
  })

  const emailMutation = useMutation({
    mutationFn: (reportId: string) => sendBillReportEmail(reportId),
  })

  const isSubmitting =
    generateMutation.isPending || downloadMutation.isPending || emailMutation.isPending

  const matchingBillCount = useMemo(() => countMatchingBillsForReport(params), [params])
  const isEmailUnverified = isReportEmailUnverified()

  const openExport = useCallback((initialCategory: ReportCategory = 'all'): void => {
    setParams({ category: initialCategory, datePreset: 'today' })
    setReport(null)
    setStage('configure')
  }, [])

  const closeExport = useCallback((): void => {
    if (inFlightRef.current) return
    setStage('closed')
  }, [])

  const dismissError = useCallback((): void => {
    setStage((prev) => {
      if (prev === 'generate-failed') return 'configure'
      if (prev === 'download-failed' || prev === 'email-failed') return 'ready'
      return prev
    })
  }, [])

  const setCategory = useCallback((category: ReportCategory): void => {
    setParams((prev) => ({ ...prev, category }))
  }, [])

  const setDatePreset = useCallback((datePreset: DatePreset): void => {
    setParams((prev) => ({
      ...prev,
      datePreset,
      from: datePreset === 'custom' ? prev.from : undefined,
      to: datePreset === 'custom' ? prev.to : undefined,
    }))
  }, [])

  const setCustomRange = useCallback((from?: string, to?: string): void => {
    setParams((prev) => ({ ...prev, from, to }))
  }, [])

  const handleGenerate = useCallback((): void => {
    if (inFlightRef.current || generateMutation.isPending) return
    inFlightRef.current = true
    setStage('generating')

    void generateMutation
      .mutateAsync(params)
      .then((generated) => {
        setReport(generated)
        setStage('ready')
      })
      .catch(() => {
        setStage('generate-failed')
      })
      .finally(() => {
        inFlightRef.current = false
      })
  }, [generateMutation, params])

  const handleDownload = useCallback((): void => {
    if (!report || inFlightRef.current || downloadMutation.isPending) return
    inFlightRef.current = true
    setStage('downloading')

    void downloadMutation
      .mutateAsync(report.id)
      .then(() => {
        triggerReportFileDownload(report)
        setStage('download-success')
      })
      .catch(() => {
        setStage('download-failed')
      })
      .finally(() => {
        inFlightRef.current = false
      })
  }, [downloadMutation, report])

  const handleSendEmail = useCallback((): void => {
    if (!report || inFlightRef.current || emailMutation.isPending) return
    inFlightRef.current = true
    setStage('sending-email')

    void emailMutation
      .mutateAsync(report.id)
      .then(() => {
        setStage('email-success')
      })
      .catch(() => {
        setStage('email-failed')
      })
      .finally(() => {
        inFlightRef.current = false
      })
  }, [emailMutation, report])

  const handleShareReport = useCallback((): void => {
    if (!report) return
    void shareReportDocument(report).then((result) => {
      if (result === 'shared') {
        showToast('Report shared', 'success')
      } else if (result === 'copied') {
        showToast('Report summary copied', 'success')
      } else if (result === 'failed') {
        showToast('Share failed', 'error')
      }
    })
  }, [report, showToast])

  const handleViewReport = useCallback((): void => {
    if (!report) return
    triggerReportFileDownload(report)
    showToast('Opening report preview', 'success')
  }, [report, showToast])

  return {
    stage,
    params,
    report,
    matchingBillCount,
    isEmailUnverified,
    isSubmitting,
    openExport,
    closeExport,
    dismissError,
    setCategory,
    setDatePreset,
    setCustomRange,
    handleGenerate,
    handleDownload,
    handleSendEmail,
    handleShareReport,
    handleViewReport,
  }
}
