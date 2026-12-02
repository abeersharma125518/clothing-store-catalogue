import type { Order } from "./checkout";

const LAST_ORDER_KEY = "kairo:last-order:v1";

export function storeLastOrder(order: Order): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // The order is still saved to the device account; this is a convenience.
  }
}

export function readLastOrder(): Order | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Order>;
    if (
      typeof parsed.id !== "string" ||
      typeof parsed.createdAt !== "string" ||
      !Array.isArray(parsed.items) ||
      typeof parsed.total !== "number" ||
      !parsed.address
    ) {
      return null;
    }
    return parsed as Order;
  } catch {
    return null;
  }
}
