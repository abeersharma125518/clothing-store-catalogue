"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useUI } from "@/components/providers/UIProvider";
import { primaryNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Bag, Heart, Menu, Search, User } from "@/components/ui/Icons";
import { brand } from "@/lib/brand";

export function Navbar() {
  const pathname = usePathname();
  const { openSearch, openMenu } = useUI();
  const { itemCount, wishlistCount, openCart, hydrated } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/products");
    if (href === "/collections") return pathname.startsWith("/collections") && pathname !== "/collections/new-arrivals";
    return pathname === href;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-line bg-bone/92 backdrop-blur-md supports-[backdrop-filter]:bg-bone/80"
          : "border-transparent bg-bone",
      )}
    >
      <div className="shell">
        <div className="flex h-[60px] items-center justify-between gap-4 md:h-[76px]">
          {/* Mobile menu */}
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            className="-ml-2 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-baseline gap-2 leading-none md:w-48"
            aria-label={`${brand.name} — home`}
          >
            <span className="text-[19px] font-bold tracking-[0.3em] md:text-[21px]">
              {brand.wordmark}
            </span>
            <span className="hidden text-[8px] uppercase tracking-[0.2em] text-muted lg:inline">
              Studio
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-10">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-active={isActive(item.href)}
                    className={cn(
                      "link-underline text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                      isActive(item.href) ? "text-ink" : "text-ink/70 hover:text-ink",
                    )}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-0.5 md:w-48 md:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className="flex h-11 w-10 items-center justify-center transition-opacity hover:opacity-60 md:h-9 md:w-9"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>
            <Link
              href="/account"
              aria-label="Your account"
              className="hidden h-9 w-9 items-center justify-center transition-opacity hover:opacity-60 md:flex"
            >
              <User className="h-[19px] w-[19px]" />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist${hydrated && wishlistCount > 0 ? `, ${wishlistCount} items` : ""}`}
              className="relative hidden h-9 w-9 items-center justify-center transition-opacity hover:opacity-60 md:flex"
            >
              <Heart className="h-[19px] w-[19px]" />
              {hydrated && wishlistCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[8px] font-semibold leading-none text-paper">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart${hydrated && itemCount > 0 ? `, ${itemCount} items` : ""}`}
              className="relative flex h-11 w-10 items-center justify-center transition-opacity hover:opacity-60 md:h-9 md:w-9"
            >
              <Bag className="h-[19px] w-[19px]" />
              {hydrated && itemCount > 0 && (
                <span className="absolute right-0 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[8px] font-semibold leading-none text-paper md:top-0">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
