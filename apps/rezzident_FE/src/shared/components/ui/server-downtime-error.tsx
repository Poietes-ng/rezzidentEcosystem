import { colors } from '@rezzident/design-tokens'
import * as React from 'react'
import { cn } from '../../utils/cn'
import { Button } from '#/shared/components/ui/button'

export interface ServerDowntimeErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  buttonText?: string
  icon?: string
  buttonTextColor?: 'dark' | 'danger'
  onRetry?: () => void
  onClose?: () => void
}

export const ServerDowntimeError = React.forwardRef<HTMLDivElement, ServerDowntimeErrorProps>(
  (
    {
      className,
      title = 'Server Downtime',
      description = 'Our servers are currently undergoing maintenance. Please check back shortly.',
      buttonText = 'Retry',
      icon,
      buttonTextColor = 'dark',
      onRetry,
      onClose,
      ...props
    },
    ref,
  ) => {
    const buttonStyle = {
      height: '48px',
      minHeight: '48px',
      radius: '12px',
      bgColor: colors.lightCream,
      hoverBgColor: colors.offWhite,
      borderColor: 'transparent',
      textColor: buttonTextColor === 'danger' ? colors.errorRed : colors.actionDark,
      fontSize: '15px',
      fontWeight: '600',
    }

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          'bg-errorRed font-dmsans flex w-full items-start gap-3.5 rounded-2xl p-5 text-white shadow-sm',
          className,
        )}
        {...props}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 pb-3">
            {icon ? (
              <span
                className="material-symbols-outlined shrink-0 text-[22px] text-white"
                aria-hidden="true"
              >
                {icon}
              </span>
            ) : (
              <div
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-white text-[14px] font-bold text-white select-none"
              >
                !
              </div>
            )}
            <h3 className="font-dmsans text-[16px] leading-snug font-bold text-white">{title}</h3>
          </div>

          <p className="font-dmsans mt-0.5 flex-1 pb-4 text-[13px] leading-relaxed text-white/90">
            {description}
          </p>
          {onRetry && (
            <Button
              variant="secondary"
              onClick={onRetry}
              className="w-full"
              buttonStyle={buttonStyle}
            >
              {buttonText}
            </Button>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer p-0.5 text-white/80 transition-opacity hover:text-white focus:outline-none"
            aria-label="Dismiss alert"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        )}
      </div>
    )
  },
)

ServerDowntimeError.displayName = 'ServerDowntimeError'
