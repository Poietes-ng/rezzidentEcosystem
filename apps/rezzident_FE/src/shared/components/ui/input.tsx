import * as React from 'react'
import { cn } from '../../utils/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'font-dmsans text-body-base flex h-[40px] w-full bg-transparent px-0 py-2 text-[#1A1A1A] transition-colors outline-none',
          'border-b border-[#C0BAB0]',
          'placeholder:text-[#9A9488]',
          'focus-visible:border-b-[#1A1A1A]',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-b-[#C24444] text-[#C24444] focus-visible:border-b-[#C24444]',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

/**
 * Formats arbitrary user input into `VCH-####` (uppercase, alphanumeric suffix up to 4 chars).
 */
export function formatVouchCodeValue(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (!cleaned) return ''

  // If user starts typing digits directly (e.g. "2321"), prepend VCH-
  if (/^\d/.test(cleaned)) {
    return `VCH-${cleaned.slice(0, 4)}`
  }

  // If user is typing the VCH prefix itself
  if (cleaned.length <= 3) {
    if ('VCH'.startsWith(cleaned)) {
      return cleaned
    }
    return `VCH-${cleaned.slice(0, 4)}`
  }

  // Strip leading VCH if present
  const body = cleaned.startsWith('VCH') ? cleaned.slice(3) : cleaned
  return `VCH-${body.slice(0, 4)}`
}

export interface VouchCodeInputProps extends Omit<InputProps, 'onChange' | 'value'> {
  value: string
  onValueChange: (formatted: string) => void
}

const VouchCodeInput = React.forwardRef<HTMLInputElement, VouchCodeInputProps>(
  ({ value, onValueChange, onKeyDown, className, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextRaw = e.target.value
      // Allow deleting back past "VCH-" cleanly
      if (nextRaw.length < value.length && (nextRaw === 'VCH' || nextRaw === 'VCH-')) {
        onValueChange(nextRaw === 'VCH-' ? 'VCH' : nextRaw)
        return
      }
      onValueChange(formatVouchCodeValue(nextRaw))
    }

    return (
      <Input
        ref={ref}
        type="text"
        inputMode="text"
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        maxLength={8}
        placeholder="e.g. VCH-2321"
        value={value}
        onChange={handleChange}
        onKeyDown={onKeyDown}
        className={cn(
          'font-dmsans text-[16px] tracking-[0.04em] uppercase placeholder:tracking-normal placeholder:normal-case',
          className,
        )}
        {...props}
      />
    )
  },
)
VouchCodeInput.displayName = 'VouchCodeInput'

export { Input, VouchCodeInput }
