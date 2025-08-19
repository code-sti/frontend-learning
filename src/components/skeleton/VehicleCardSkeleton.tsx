"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function VehicleCardSkeleton() {
  return (
    <div className="bg-white rounded-lg p-4 border flex flex-col gap-3">
      {/* Title */}
      <Skeleton className="h-6 w-24" />

      {/* Image */}
      <Skeleton className="h-[140px] w-full" />

      {/* Specs */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>

      {/* Button */}
      <Skeleton className="h-10 w-full rounded-full" />
    </div>
  );
}
