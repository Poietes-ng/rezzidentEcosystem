import type { ReactNode } from 'react'

export function BillDetailsSkeleton(): ReactNode {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading bill details"
      className="flex flex-col gap-5"
    >
      <div className="bg-offWhite flex flex-col gap-3 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div className="bg-stoneEdge/40 h-5 w-40 animate-pulse rounded motion-reduce:animate-none" />
          <div className="bg-stoneEdge/40 h-6 w-16 animate-pulse rounded-md motion-reduce:animate-none" />
        </div>
        <div className="bg-stoneEdge/40 h-5 w-24 animate-pulse rounded motion-reduce:animate-none" />
        <div className="bg-stoneEdge/40 h-4 w-32 animate-pulse rounded motion-reduce:animate-none" />
      </div>

      <div className="bg-stoneEdge/40 h-14 w-full animate-pulse rounded-xl motion-reduce:animate-none" />

      <div className="bg-offWhite flex flex-col gap-3.5 rounded-2xl p-5">
        <div className="bg-stoneEdge/40 h-5 w-36 animate-pulse rounded motion-reduce:animate-none" />
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center justify-between">
            <div className="bg-stoneEdge/40 h-4 w-28 animate-pulse rounded motion-reduce:animate-none" />
            <div className="bg-stoneEdge/40 h-4 w-24 animate-pulse rounded motion-reduce:animate-none" />
          </div>
        ))}
      </div>
    </div>
  )
}
