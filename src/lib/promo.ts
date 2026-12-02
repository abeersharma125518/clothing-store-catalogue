/**
 * Promo codes are a convenience of the device-local cart. The code is stored so
 * it survives a refresh, then re-validated on the cart, checkout and server.
 */
const PROMO_KEY = "kairo:promo:v1";

export function readPromo(): string {
  if (typeof window === "undefined") return "";
  try {
    const value = window.localStorage.getItem(PROMO_KEY);
    return value ? value.trim().toUpperCase().slice(0, 30) : "";
  } catch {
    return "";
  }
}

export function savePromo(code: string): void {
  if (typeof window === "undefined") return;
  try {
    const normalized = code.trim().toUpperCase().slice(0, 30);
    if (normalized) {
      window.localStorage.setItem(PROMO_KEY, normalized);
    } else {
      window.localStorage.removeItem(PROMO_KEY);
    }
  } catch {
    // Storage can be unavailable in private mode; promo still works in memory.
  }
}

export function clearPromo(): void {
  savePromo("");
}
