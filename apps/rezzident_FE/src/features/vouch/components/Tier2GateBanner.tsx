interface Tier2GateBannerProps {
  onUpgradeClick: () => void
}

export function Tier2GateBanner({ onUpgradeClick }: Tier2GateBannerProps) {
  return (
    <div
      role="status"
      className="font-dmsans flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] bg-[#D6E8FA] px-[20px] py-[16px]"
    >
      <div className="flex items-center gap-[8px]">
        <span className="material-symbols-outlined text-[22px] text-[#3B82F6]" aria-hidden="true">
          verified
        </span>
        <p className="text-[14px] leading-snug font-semibold text-[#3B82F6]">
          Upgrade account to Tier 2 to vouch
        </p>
      </div>

      <button
        type="button"
        onClick={onUpgradeClick}
        className="cursor-pointer text-[15px] font-bold text-[#3B82F6] underline underline-offset-2 transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Upgrade
      </button>
    </div>
  )
}
