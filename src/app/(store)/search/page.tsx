import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPageClient } from "@/components/search/SearchPageClient";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search Kairo for heavyweight tees, linen shirts, knitwear, relaxed trousers, outerwear and accessories.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

function SearchFallback() {
  return (
    <div className="shell py-10 sm:py-14">
      <div className="skeleton h-3 w-32" />
      <div className="skeleton mt-5 h-12 w-full max-w-xl" />
      <div className="skeleton mt-10 h-14 w-full max-w-3xl" />
      <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="skeleton aspect-[3/4] w-full" />
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchPageClient />
    </Suspense>
  );
}
