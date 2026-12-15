import * as React from 'react'
import { cn } from '../../utils/cn'

export type AlertVariant = 'warning' | 'info' | 'error' | 'error-solid' | 'success'

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant
  title?: string
  description?: string
  icon?: string
  onDismiss?: () => void
  action?: React.ReactNode
}

const alertVariants: Record<
  AlertVariant,
  { container: string; title: string; description: string; icon: string; defaultIcon: string }
> = {
  warning: {
    container: 'bg-[#FAF0D6] text-[#A67C22]',
    title: 'text-[#A67C22]',
    description: 'text-[#A67C22]',
    icon: 'text-[#A67C22]',
    defaultIcon: 'info',
  },
  info: {
    container: 'bg-[#D6E8FA] text-[#3B82F6]',
    title: 'text-[#3B82F6]',
    description: 'text-[#3B82F6]',
    icon: 'text-[#3B82F6]',
    defaultIcon: 'verified',
  },
  error: {
    container: 'bg-[#FDECEC] text-[#C24444]',
    title: 'text-[#C24444]',
    description: 'text-[#C24444]',
    icon: 'text-[#C24444]',
    defaultIcon: 'error',
  },
  'error-solid': {
    container: 'bg-[#C24444] text-white',
    title: 'text-white',
    description: 'text-white/95',
    icon: 'text-white',
    defaultIcon: 'error',
  },
  success: {
    container: 'bg-[#E8F7EE] text-[#239A4E]',
    title: 'text-[#239A4E]',
    description: 'text-[#239A4E]',
    icon: 'text-[#239A4E]',
    defaultIcon: 'check_circle',
  },
}

export function Alert({
  variant = 'warning',
  title,
  description,
  icon,
  onDismiss,
  action,
  children,
  className,
  ...props
}: AlertProps) {
  const styles = alertVariants[variant]

  return (
    <div
      role={variant === 'error' || variant === 'error-solid' ? 'alert' : 'status'}
      className={cn(
        'font-dmsans flex flex-col gap-[8px] rounded-[12px] p-[20px]',
        styles.container,
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-[12px]">
        <div className="flex min-w-0 flex-1 items-center gap-[8px]">
          <span
            aria-hidden="true"
            className={cn('material-symbols-outlined shrink-0 text-[22px]', styles.icon)}
          >
            {icon ?? styles.defaultIcon}
          </span>
          {title && (
            <p className={cn('text-[14px] leading-[22px] font-bold', styles.title)}>{title}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-[8px]">
          {action}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss alert"
              className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-full opacity-80 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </div>
      </div>

      {description && (
        <p className={cn('text-[14px] leading-[24px] font-medium', styles.description)}>
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
