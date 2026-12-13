import { formatVouchCodeValue } from '#/shared/components/ui'

export const VOUCH_CODE_REGEX = /^VCH-[A-Z0-9]{4}$/

export function formatVouchCode(raw: string): string {
  return formatVouchCodeValue(raw)
}

export function isValidVouchCodeFormat(code: string): boolean {
  return VOUCH_CODE_REGEX.test(code.trim().toUpperCase())
}

export function normalizeVouchCode(code: string): string {
  return formatVouchCode(code.trim())
}
