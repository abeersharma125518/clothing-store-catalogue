import { ProductGridSkeleton, Skeleton } from "@/components/ui/Primitives";

export default function StoreLoading() {
  return (
    <div className="shell py-10 sm:py-12" aria-busy="true" aria-label="Loading page">
      <div className="border-b border-line pb-8">
        <Skeleton className="h-2.5 w-24" />
        <Skeleton className="mt-5 h-12 w-full max-w-xl sm:h-16" />
        <Skeleton className="mt-4 h-3.5 w-full max-w-md" />
      </div>
      <div className="pb-10 pt-10">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-16" />
        </div>
        <div className="mt-8">
          <ProductGridSkeleton count={8} />
        </div>
      </div>
    </div>
  );
}
