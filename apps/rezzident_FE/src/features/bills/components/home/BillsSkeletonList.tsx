import type { ReactNode } from 'react'

export function BillsSkeletonList(): ReactNode {
  return (
    <div role="status" aria-busy="true" aria-label="Loading bills" className="flex flex-col gap-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="bg-offWhite flex flex-col gap-3 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="bg-stoneEdge/40 h-5 w-40 animate-pulse rounded motion-reduce:animate-none" />
            <div className="bg-stoneEdge/40 h-6 w-16 animate-pulse rounded-md motion-reduce:animate-none" />
          </div>
          <div className="bg-stoneEdge/40 h-5 w-24 animate-pulse rounded motion-reduce:animate-none" />
          <div className="bg-stoneEdge/40 h-4 w-28 animate-pulse rounded motion-reduce:animate-none" />
          <div className="bg-stoneEdge/40 mt-2 h-12 w-full animate-pulse rounded-xl motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  )
}
