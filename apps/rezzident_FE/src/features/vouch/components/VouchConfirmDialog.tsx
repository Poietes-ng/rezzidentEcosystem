import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/shared/components/ui'

interface VouchConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  voucheeName: string
  isSubmitting?: boolean
  onConfirm: () => void
}

export function VouchConfirmDialog({
  open,
  onOpenChange,
  voucheeName,
  isSubmitting = false,
  onConfirm,
}: VouchConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isSubmitting) {
          onOpenChange(nextOpen)
        }
      }}
    >
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Proceed to Vouch?</DialogTitle>
        </DialogHeader>

        <DialogDescription className="mt-[12px] text-[14px] leading-[22px] text-[#8A8578]">
          Are you sure you want to vouch for{' '}
          <span className="font-semibold text-[#1A1A1A]">{voucheeName}</span>? This endorsement
          becomes a permanent part of your Rezzident record and cannot be undone.
        </DialogDescription>

        <DialogFooter className="mt-[20px] grid grid-cols-2 gap-[12px]">
          <Button
            type="button"
            variant="secondary"
            disabled={isSubmitting}
            onClick={() => onOpenChange(false)}
            className="w-full border-[#F2F1EC]"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            loading={isSubmitting}
            onClick={onConfirm}
            className="w-full"
          >
            Vouch
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
