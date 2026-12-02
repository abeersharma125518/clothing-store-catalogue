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
import type { Address, Order } from "@/lib/checkout";

const ACCOUNT_KEY = "kairo:account:v1";

interface Profile {
  name: string;
  email: string;
  since: string;
}

interface AccountState {
  profile: Profile | null;
  addresses: Address[];
  orders: Order[];
}

const emptyState: AccountState = { profile: null, addresses: [], orders: [] };

interface AccountContextValue extends AccountState {
  hydrated: boolean;
  signedIn: boolean;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  addAddress: (address: Address) => void;
  removeAddress: (pincode: string, line1: string) => void;
  addOrder: (order: Order) => void;
}

const AccountContext = createContext<AccountContextValue | null>(null);

function readState(): AccountState {
  try {
    const raw = window.localStorage.getItem(ACCOUNT_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<AccountState>;
    return {
      profile:
        parsed.profile &&
        typeof parsed.profile.name === "string" &&
        typeof parsed.profile.email === "string"
          ? parsed.profile
          : null,
      addresses: Array.isArray(parsed.addresses) ? parsed.addresses : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return emptyState;
  }
}

export function AccountProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccountState>(emptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(state));
    } catch {
      // Account data is a device-local convenience; failure is non-fatal.
    }
  }, [state, hydrated]);

  const signIn = useCallback((name: string, email: string) => {
    setState((current) => ({
      ...current,
      profile: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        since: current.profile?.since ?? new Date().toISOString(),
      },
    }));
  }, []);

  const signOut = useCallback(() => {
    setState((current) => ({ ...current, profile: null }));
  }, []);

  const addAddress = useCallback((address: Address) => {
    setState((current) => {
      const exists = current.addresses.some(
        (entry) =>
          entry.pincode === address.pincode &&
          entry.line1.toLowerCase() === address.line1.toLowerCase(),
      );
      return {
        ...current,
        addresses: exists
          ? current.addresses
          : [address, ...current.addresses].slice(0, 5),
      };
    });
  }, []);

  const removeAddress = useCallback((pincode: string, line1: string) => {
    setState((current) => ({
      ...current,
      addresses: current.addresses.filter(
        (entry) =>
          !(
            entry.pincode === pincode &&
            entry.line1.toLowerCase() === line1.toLowerCase()
          ),
      ),
    }));
  }, []);

  const addOrder = useCallback((order: Order) => {
    setState((current) => {
      if (current.orders.some((entry) => entry.id === order.id)) return current;
      return { ...current, orders: [order, ...current.orders].slice(0, 25) };
    });
  }, []);

  const value = useMemo<AccountContextValue>(
    () => ({
      ...state,
      hydrated,
      signedIn: Boolean(state.profile),
      signIn,
      signOut,
      addAddress,
      removeAddress,
      addOrder,
    }),
    [state, hydrated, signIn, signOut, addAddress, removeAddress, addOrder],
  );

  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used inside AccountProvider");
  }
  return context;
}
