import { formatNaira } from '@rezzident/utils'

/**
 * Formats an amount in Nigerian Naira matching the Figma Bills screens
 * (whole Naira without trailing ".00", e.g., "₦12,500", "₦0").
 */
export function formatBillAmount(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0
  const formatted = formatNaira(safeAmount).replace(/NGN\s?/u, '₦')
  return Number.isInteger(safeAmount) ? formatted.replace(/\.00$/u, '') : formatted
}

/**
 * Formats compact boundary labels for the amount range slider (e.g., "₦0", "₦10M", "₦500K").
 */
export function formatCompactNaira(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0
  if (safeAmount >= 1_000_000) {
    const millions = safeAmount / 1_000_000
    const label = Number.isInteger(millions) ? String(millions) : millions.toFixed(1)
    return `₦${label}M`
  }
  if (safeAmount >= 1_000 && safeAmount % 1_000 === 0 && safeAmount >= 100_000) {
    return `₦${safeAmount / 1_000}K`
  }
  return formatBillAmount(safeAmount)
}

/**
 * Formats an applied amount range summary (e.g., "₦0–₦900,000").
 */
export function formatAmountRange(maxAmount: number): string {
  return `₦0–${formatBillAmount(maxAmount)}`
}
