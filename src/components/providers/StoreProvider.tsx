"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProductById, getStock } from "@/lib/catalog";
import type { CartLine, CartLineInput } from "@/lib/types";

const CART_KEY = "kairo:cart:v1";
const WISHLIST_KEY = "kairo:wishlist:v1";

type StoredLine = {
  productId: string;
  color: string;
  size: string;
  qty: number;
};

interface AddResult {
  ok: boolean;
  message: string;
  openCart?: boolean;
}

interface StoreContextValue {
  hydrated: boolean;
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  addItem: (input: CartLineInput) => AddResult;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  wishlist: string[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function lineKey(productId: string, color: string, size: string) {
  return `${productId}::${color}::${size}`;
}

function sanitizeLines(value: unknown): StoredLine[] {
  if (!Array.isArray(value)) return [];
  const cleaned: StoredLine[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const line = entry as Partial<StoredLine>;
    if (
      typeof line.productId !== "string" ||
      typeof line.color !== "string" ||
      typeof line.size !== "string" ||
      typeof line.qty !== "number"
    ) {
      continue;
    }
    const product = getProductById(line.productId);
    if (!product) continue;
    const size = product.sizes.find((s) => s === line.size);
    const color = product.colors.find((c) => c.name === line.color);
    if (!size || !color) continue;
    const stock = getStock(product, color.name, size);
    if (stock <= 0) continue;
    const qty = Math.min(Math.max(1, Math.round(line.qty)), stock);
    const existing = cleaned.find(
      (c) =>
        c.productId === line.productId &&
        c.color === line.color &&
        c.size === line.size,
    );
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, stock);
    } else {
      cleaned.push({
        productId: line.productId,
        color: line.color,
        size,
        qty,
      });
    }
  }
  return cleaned;
}

function sanitizeWishlist(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(
      value.filter(
        (id): id is string =>
          typeof id === "string" && Boolean(getProductById(id)),
      ),
    ),
  );
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [storedLines, setStoredLines] = useState<StoredLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawCart = window.localStorage.getItem(CART_KEY);
      if (rawCart) setStoredLines(sanitizeLines(JSON.parse(rawCart)));
      const rawWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (rawWishlist) setWishlist(sanitizeWishlist(JSON.parse(rawWishlist)));
    } catch {
      // Corrupt storage should never break the storefront.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(storedLines));
    } catch {
      // Storage can be unavailable in private mode; the cart still works in memory.
    }
  }, [storedLines, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage failures.
    }
  }, [wishlist, hydrated]);

  const lines = useMemo<CartLine[]>(() => {
    return storedLines.flatMap((line) => {
      const product = getProductById(line.productId);
      if (!product) return [];
      const stock = getStock(product, line.color, line.size as never);
      if (stock <= 0) return [];
      const qty = Math.min(line.qty, stock);
      return [
        {
          ...line,
          size: line.size as CartLine["size"],
          key: lineKey(line.productId, line.color, line.size),
          product,
          unitPrice: product.price,
          lineTotal: product.price * qty,
          maxQty: stock,
        },
      ];
    });
  }, [storedLines]);

  const itemCount = useMemo(
    () => lines.reduce((count, line) => count + line.qty, 0),
    [lines],
  );
  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.lineTotal, 0),
    [lines],
  );

  const addItem = useCallback(
    (input: CartLineInput): AddResult => {
      const product = getProductById(input.productId);
      if (!product) return { ok: false, message: "That piece is no longer available." };
      const color = product.colors.find((c) => c.name === input.color);
      const size = product.sizes.find((s) => s === input.size);
      if (!color || !size) {
        return { ok: false, message: "Please choose a colour and size." };
      }
      const stock = getStock(product, color.name, size);
      if (stock <= 0) {
        return { ok: false, message: "That combination just sold out." };
      }
      const requested = Math.max(1, Math.round(input.qty));
      let outcome: AddResult = {
        ok: true,
        message: `${product.name} added to your cart.`,
      };
      setStoredLines((current) => {
        const key = lineKey(product.id, color.name, size);
        const existing = current.find(
          (line) => lineKey(line.productId, line.color, line.size) === key,
        );
        if (existing) {
          const nextQty = Math.min(existing.qty + requested, stock);
          if (nextQty === existing.qty) {
            outcome = {
              ok: false,
              message: "You've reached the available stock for this size.",
            };
            return current;
          }
          outcome = {
            ok: true,
            message: `Quantity updated — ${product.name}.`,
          };
          return current.map((line) =>
            line === existing ? { ...line, qty: nextQty } : line,
          );
        }
        return [
          ...current,
          {
            productId: product.id,
            color: color.name,
            size,
            qty: Math.min(requested, stock),
          },
        ];
      });
      if (outcome.ok) setCartOpen(true);
      return outcome;
    },
    [],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setStoredLines((current) =>
      current.flatMap((line) => {
        if (lineKey(line.productId, line.color, line.size) !== key) return [line];
        const product = getProductById(line.productId);
        if (!product) return [];
        const stock = getStock(product, line.color, line.size as never);
        if (stock <= 0) return [];
        const next = Math.min(Math.max(1, Math.round(qty)), stock);
        return [{ ...line, qty: next }];
      }),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setStoredLines((current) =>
      current.filter(
        (line) => lineKey(line.productId, line.color, line.size) !== key,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setStoredLines([]), []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const toggleWishlist = useCallback((productId: string) => {
    let saved = false;
    setWishlist((current) => {
      if (current.includes(productId)) {
        saved = false;
        return current.filter((id) => id !== productId);
      }
      saved = true;
      return [...current, productId];
    });
    return saved;
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      lines,
      itemCount,
      subtotal,
      addItem,
      updateQty,
      removeLine,
      clearCart,
      cartOpen,
      openCart,
      closeCart,
      wishlist,
      wishlistCount: wishlist.length,
      isWishlisted,
      toggleWishlist,
    }),
    [
      hydrated,
      lines,
      itemCount,
      subtotal,
      addItem,
      updateQty,
      removeLine,
      clearCart,
      cartOpen,
      openCart,
      closeCart,
      wishlist,
      isWishlisted,
      toggleWishlist,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
