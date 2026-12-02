import { Skeleton } from "@/components/ui/Primitives";

export default function CheckoutLoading() {
  return (
    <div className="shell grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
      <div>
        <Skeleton className="h-2.5 w-20" />
        <Skeleton className="mt-4 h-10 w-56" />
        <div className="mt-8 space-y-5">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
      <div className="border border-line bg-paper p-5">
        <Skeleton className="h-2.5 w-24" />
        <div className="mt-6 space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}
