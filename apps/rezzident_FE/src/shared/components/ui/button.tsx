import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../utils/cn'

export type ButtonVariant =
  'default' | 'primary' | 'secondary' | 'ghost' | 'destructive' | 'accent' | 'outline-gold'

export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
}

const buttonVariants: Record<ButtonVariant, string> = {
  default:
    'bg-actionDark text-[#FAFAF5] hover:bg-actionDarkHover disabled:bg-[#D4D0C8] disabled:text-white',
  primary:
    'bg-actionDark text-[#FAFAF5] hover:bg-actionDarkHover disabled:bg-[#D4D0C8] disabled:text-white',
  secondary:
    'bg-white border border-[#E5E2DC] text-actionDark hover:bg-[#FAFAF5] disabled:opacity-50',
  ghost: 'bg-transparent text-actionDark hover:underline disabled:opacity-50',
  destructive:
    'bg-[#C24444] text-white hover:bg-[#A93838] disabled:bg-[#D4D0C8] disabled:text-white',
  accent:
    'bg-actionYellow text-actionDark hover:bg-actionYellowHover disabled:bg-[#D4D0C8] disabled:text-actionDark/50',
  'outline-gold':
    'bg-white border border-actionYellow text-actionYellow hover:bg-[#FFFDE7] disabled:opacity-50',
}

const buttonSizes: Record<ButtonSize, string> = {
  default: 'h-[56px] min-h-[56px] rounded-[12px] px-[24px] py-[16px]',
  sm: 'h-[40px] min-h-[40px] rounded-[10px] px-[16px] py-[10px] text-[14px]',
  lg: 'h-[56px] min-h-[56px] rounded-[12px] px-[28px] py-[16px]',
  icon: 'h-[40px] w-[40px] rounded-[10px] p-0',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      asChild = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'
    const isDisabled = disabled || loading

    return (
      <Comp
        ref={ref}
        disabled={asChild ? undefined : isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/30 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed',
          'font-dmsans text-body-base font-semibold',
          variant !== 'ghost' && buttonSizes[size],
          buttonVariants[variant],
          className,
        )}
        {...props}
      >
        {loading ? (
          <>
            <span
              aria-hidden="true"
              className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </Comp>
    )
  },
)
Button.displayName = 'Button'
