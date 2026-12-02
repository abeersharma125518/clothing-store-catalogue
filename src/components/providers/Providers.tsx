"use client";

import type { ReactNode } from "react";
import { AccountProvider } from "./AccountProvider";
import { StoreProvider } from "./StoreProvider";
import { ToastProvider } from "./ToastProvider";
import { UIProvider } from "./UIProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <AccountProvider>
        <StoreProvider>
          <UIProvider>{children}</UIProvider>
        </StoreProvider>
      </AccountProvider>
    </ToastProvider>
  );
}
