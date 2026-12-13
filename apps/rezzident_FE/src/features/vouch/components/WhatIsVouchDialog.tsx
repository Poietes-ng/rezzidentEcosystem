import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/shared/components/ui'

interface WhatIsVouchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function WhatIsVouchDialog({ open, onOpenChange }: WhatIsVouchDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>What is Vouch?</DialogTitle>
        </DialogHeader>

        <DialogDescription className="mt-[12px] text-[15px] leading-[24px] text-[#8A8578]">
          Know a neighbor who can&apos;t access their Estate ID? Vouch lets you securely help them
          join the estate community. Every request is verified before approval, ensuring a safe and
          trusted onboarding experience for everyone.
        </DialogDescription>

        <div className="mt-[16px] rounded-[10px] bg-[#FAFAF5] p-[14px]">
          <ul className="space-y-2 text-[13px] leading-[20px] text-[#5C584F]">
            <li className="flex items-start gap-2">
              <span
                className="material-symbols-outlined mt-[1px] text-[16px] text-[#239A4E]"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span>Only verified residents (Tier 1 &amp; Tier 2) can endorse applicants.</span>
            </li>
            <li className="flex items-start gap-2">
              <span
                className="material-symbols-outlined mt-[1px] text-[16px] text-[#A67C22]"
                aria-hidden="true"
              >
                gavel
              </span>
              <span>
                Each vouch is permanent and reviewed by your Estate Admin before granting full
                access.
              </span>
            </li>
          </ul>
        </div>

        <DialogFooter className="mt-[20px]">
          <Button
            type="button"
            variant="primary"
            className="w-full"
            onClick={() => onOpenChange(false)}
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
