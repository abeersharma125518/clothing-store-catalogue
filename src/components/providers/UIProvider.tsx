"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface UIContextValue {
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  quickViewSlug: string | null;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);

  const openSearch = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openMenu = useCallback(() => {
    setSearchOpen(false);
    setMenuOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openQuickView = useCallback((slug: string) => {
    setMenuOpen(false);
    setQuickViewSlug(slug);
  }, []);
  const closeQuickView = useCallback(() => setQuickViewSlug(null), []);

  const value = useMemo(
    () => ({
      searchOpen,
      openSearch,
      closeSearch,
      menuOpen,
      openMenu,
      closeMenu,
      quickViewSlug,
      openQuickView,
      closeQuickView,
    }),
    [
      searchOpen,
      openSearch,
      closeSearch,
      menuOpen,
      openMenu,
      closeMenu,
      quickViewSlug,
      openQuickView,
      closeQuickView,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error("useUI must be used inside UIProvider");
  return context;
}
