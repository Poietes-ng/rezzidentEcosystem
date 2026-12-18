import { formatPickerDate } from '../../utils/formatBillDate'
import type { ReactNode } from 'react'
import { cn } from '#/shared/utils/cn'

export type CustomDateFieldKey = 'from' | 'to'

export interface CustomDateRangeFieldsProps {
  from?: string
  to?: string
  isRangeInvalid?: boolean
  onSelectField: (field: CustomDateFieldKey) => void
  className?: string
}

export function CustomDateRangeFields({
  from,
  to,
  isRangeInvalid = false,
  onSelectField,
  className,
}: CustomDateRangeFieldsProps): ReactNode {
  const fields = [
    {
      key: 'from' as const,
      label: 'From',
      placeholder: 'Select start date',
      value: from,
    },
    {
      key: 'to' as const,
      label: 'To',
      placeholder: 'Select end date',
      value: to,
    },
  ]

  return (
    <div className={cn('mt-5 flex flex-col gap-5', className)}>
      {fields.map((field) => (
        <div key={field.key} className="flex flex-col gap-2.5">
          <span className="font-dmsans text-warmGray text-[14px] leading-5 font-normal">
            {field.label}
          </span>
          <button
            type="button"
            onClick={() => onSelectField(field.key)}
            aria-label={field.placeholder}
            className="border-mutedOlive focus-visible:border-actionYellow flex w-full cursor-pointer items-center justify-between border-b bg-transparent pt-1.5 pr-3 pb-3 pl-4 text-left transition-colors outline-none"
          >
            <span
              className={cn(
                'font-dmsans text-[16px] leading-6 font-normal',
                field.value ? 'text-actionDark' : 'text-slateGray',
              )}
            >
              {field.value ? formatPickerDate(field.value) : field.placeholder}
            </span>
            <span
              className="material-symbols-outlined text-actionDark shrink-0 text-[20px]"
              aria-hidden="true"
            >
              calendar_month
            </span>
          </button>
        </div>
      ))}

      {isRangeInvalid && (
        <p role="alert" className="font-dmsans text-errorRed -mt-2 text-[13px] leading-5">
          End date must be on or after the start date.
        </p>
      )}
    </div>
  )
}
