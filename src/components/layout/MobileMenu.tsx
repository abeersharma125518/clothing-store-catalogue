"use client";

import Link from "next/link";
import { useRef } from "react";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { useFocusTrap, useBodyLock } from "@/components/ui/Overlay";
import { collections } from "@/lib/catalog";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { Close, Instagram, Heart, User, Search } from "@/components/ui/Icons";

const menuLinks = [
  { label: "Shop all", href: "/shop", index: "01" },
  { label: "New arrivals", href: "/collections/new-arrivals", index: "02" },
  { label: "Collections", href: "/collections", index: "03" },
  { label: "Our story", href: "/about", index: "04" },
];

export function MobileMenu() {
  const { menuOpen, closeMenu, openSearch } = useUI();
  const { wishlistCount, itemCount, openCart, hydrated } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(menuOpen);
  useFocusTrap(panelRef, menuOpen, closeMenu);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] md:hidden",
        menuOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!menuOpen}
      inert={!menuOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity duration-300",
          menuOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        tabIndex={-1}
        className={cn(
          "absolute inset-y-0 right-0 flex h-full w-full max-w-[420px] flex-col bg-bone transition-transform duration-500 [transition-timing-function:var(--ease-out-soft)]",
          menuOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line px-5">
          <span className="text-[19px] font-bold tracking-[0.3em]">{brand.wordmark}</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <nav aria-label="Mobile navigation" className="px-5 pt-6">
            <ul>
              {menuLinks.map((link, position) => (
                <li
                  key={link.href}
                  className={cn(
                    "border-b border-line transition-all duration-500 [transition-timing-function:var(--ease-out-soft)]",
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                  )}
                  style={{ transitionDelay: menuOpen ? `${100 + position * 55}ms` : "0ms" }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-[2rem] leading-tight">
                      {link.label}
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-muted">
                      {link.index}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-5 pt-7">
            <p className="eyebrow mb-3 text-muted">Collections</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    href={`/collections/${collection.slug}`}
                    onClick={closeMenu}
                    className="text-[12px] text-muted transition-colors hover:text-ink"
                  >
                    {collection.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 grid grid-cols-2 border-y border-line">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                window.setTimeout(openSearch, 120);
              }}
              className="flex items-center gap-2.5 border-r border-line px-5 py-4 text-[11px] uppercase tracking-[0.14em]"
            >
              <Search className="h-4 w-4" /> Search
            </button>
            <Link
              href="/wishlist"
              onClick={closeMenu}
              className="flex items-center gap-2.5 px-5 py-4 text-[11px] uppercase tracking-[0.14em]"
            >
              <Heart className="h-4 w-4" /> Wishlist
              {hydrated && wishlistCount > 0 && (
                <span className="ml-auto text-muted">{wishlistCount}</span>
              )}
            </Link>
            <Link
              href="/account"
              onClick={closeMenu}
              className="flex items-center gap-2.5 border-r border-t border-line px-5 py-4 text-[11px] uppercase tracking-[0.14em]"
            >
              <User className="h-4 w-4" /> Account
            </Link>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                window.setTimeout(openCart, 120);
              }}
              className="flex items-center gap-2.5 border-t border-line px-5 py-4 text-[11px] uppercase tracking-[0.14em]"
            >
              Cart
              {hydrated && itemCount > 0 && (
                <span className="ml-auto text-muted">{itemCount}</span>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between px-5 py-7">
            <div className="space-y-1 text-[11px] text-muted">
              <a href={`mailto:${brand.email}`} className="block hover:text-ink">
                {brand.email}
              </a>
              <p>Mon–Fri, 10am–6pm IST</p>
            </div>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Kairo on Instagram"
              className="flex h-10 w-10 items-center justify-center border border-line-strong"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="shrink-0 border-t border-line px-5 py-4">
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
            Complimentary shipping over ₹2,499
          </p>
        </div>
      </div>
    </div>
  );
}
