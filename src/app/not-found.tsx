import Link from "next/link";
import { NotFoundContent } from "@/components/content/NotFoundContent";
import { brand } from "@/lib/brand";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="shell flex h-16 items-center">
        <Link
          href="/"
          className="text-[20px] font-bold tracking-[0.3em]"
          aria-label={`${brand.name} home`}
        >
          {brand.wordmark}
        </Link>
      </header>
      <main id="main" className="flex-1">
        <NotFoundContent />
      </main>
    </div>
  );
}
