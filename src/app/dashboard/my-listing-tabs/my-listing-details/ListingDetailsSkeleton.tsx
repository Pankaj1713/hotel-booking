"use client";

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`bg-gray-200 rounded-md animate-pulse ${className ?? ""}`} />
);

export default function ListingDetailsSkeleton() {
  return (
    <section className="space-y-6">
      {/* Photos */}
      <div className="border border-color-2 p-[16px] rounded-[9px] space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-[136px] rounded-[12px]" />
          ))}
        </div>
      </div>

      {/* Listing Title */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-3/4" />
      </div>

      {/* Description */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-3">
        <Skeleton className="h-5 w-56" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-10/12" />
      </div>

      {/* Amenities */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-4">
        <Skeleton className="h-5 w-32" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>

      {/* Safety */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-3">
        <Skeleton className="h-5 w-44" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/2" />
      </div>

      {/* Address */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-3">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-4 w-full" />
      </div>

      {/* Property Type */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-1/3" />
      </div>

      {/* Guests & Rooms */}
      <div className="border border-color-2 p-[18px] rounded-[9px] space-y-4">
        <Skeleton className="h-5 w-48" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-1/2" />
        ))}
      </div>
    </section>
  );
}
