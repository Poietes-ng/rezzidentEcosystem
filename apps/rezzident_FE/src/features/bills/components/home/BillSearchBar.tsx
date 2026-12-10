import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '#/shared/utils/cn'

export interface BillSearchBarProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

export function BillSearchBar({ value, onChange, onClear }: BillSearchBarProps): ReactNode {
  const [isFocused, setIsFocused] = useState<boolean>(false)

  return (
    <div className="w-full px-6 pt-2">
      <div
        className={cn(
          'flex h-11 w-full items-center gap-2.5 border-b transition-colors',
          isFocused ? 'border-actionYellow' : 'border-mutedOlive',
        )}
      >
        <span
          className="material-symbols-outlined text-slateGray shrink-0 text-[20px]"
          aria-hidden="true"
        >
          search
        </span>

        <label htmlFor="bills-search-input" className="sr-only">
          Search by name
        </label>
        <input
          id="bills-search-input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search by name"
          className="font-dmsans text-actionDark placeholder:text-slateGray w-full bg-transparent text-[15px] outline-none"
        />

        {value.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="text-actionDark hover:bg-stoneEdge/20 focus-visible:ring-actionDark flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
