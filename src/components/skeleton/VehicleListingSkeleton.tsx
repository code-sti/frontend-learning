"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { VehicleCardSkeleton } from "@/components/skeleton/VehicleCardSkeleton";

export function VehicleListingSkeleton() {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Desktop Filters */}
      <div className="hidden md:block w-64 space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-4 w-52" />
      </div>

      {/* Vehicle list area */}
      <div className="flex-1 space-y-4">
        {/* Top bar */}
        <div className="hidden md:flex justify-between items-center">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-48 rounded-sm" />
        </div>

        {/* Vehicle cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <VehicleCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
