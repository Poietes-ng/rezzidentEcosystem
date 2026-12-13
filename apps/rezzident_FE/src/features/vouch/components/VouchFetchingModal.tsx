import { motion } from 'framer-motion'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '#/shared/components/ui'

interface VouchFetchingModalProps {
  open: boolean
  code: string
  onCancel: () => void
}

export function VouchFetchingModal({ open, code, onCancel }: VouchFetchingModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onCancel()
        }
      }}
    >
      <DialogContent
        hideCloseButton
        className="flex max-w-[380px] flex-col items-center gap-[20px] bg-[#FFFFFC] px-[24px] py-[36px] text-center"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <div className="relative flex size-[172px] items-center justify-center">
          <motion.div
            style={{ transformOrigin: '50% 50%' }}
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 360] }}
            transition={{
              duration: 6,
              times: [0, 1],
              ease: 'linear',
              repeat: Infinity,
            }}
            className="absolute inset-0 size-[172px]"
          >
            <img
              src="/assets/vouch/rosette.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none size-full object-cover"
            />
          </motion.div>

          <img
            src="/assets/vouch/verified.svg"
            alt=""
            aria-hidden="true"
            width={64}
            height={64}
            className="relative z-10 size-[64px]"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <DialogTitle className="text-center text-[20px] font-normal text-[#1A1A1A]">
            Fetching vouch details...
          </DialogTitle>
          <DialogDescription className="text-center text-[14px] text-[#8A8578]">
            Validating code <span className="font-semibold text-[#1A1A1A]">{code}</span>
          </DialogDescription>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="mt-[4px] text-[16px] font-semibold text-[#1A1A1A] underline underline-offset-4"
        >
          Cancel This Process
        </Button>
      </DialogContent>
    </Dialog>
  )
}
