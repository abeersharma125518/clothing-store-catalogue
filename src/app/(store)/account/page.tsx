import type { Metadata } from "next";
import { AccountPage } from "@/components/account/AccountPage";

export const metadata: Metadata = {
  title: "Your account",
  description:
    "Your Kairo profile, saved addresses and order history — stored privately on this device.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: true },
};

export default function AccountRoute() {
  return <AccountPage />;
}
