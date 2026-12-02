"use client";

import { useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { cn } from "@/lib/utils";
import { Heart } from "@/components/ui/Icons";

export function WishlistButton({
  productId,
  productName,
  className,
  size = "md",
  variant = "floating",
}: {
  productId: string;
  productName: string;
  className?: string;
  size?: "sm" | "md";
  variant?: "floating" | "inline";
}) {
  const { isWishlisted, toggleWishlist, hydrated } = useStore();
  const { toast } = useToast();
  const [pulse, setPulse] = useState(false);
  const saved = hydrated && isWishlisted(productId);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const nowSaved = toggleWishlist(productId);
    if (nowSaved) setPulse(true);
    window.setTimeout(() => setPulse(false), 420);
    toast(
      nowSaved
        ? `${productName} saved to your wishlist.`
        : `${productName} removed from your wishlist.`,
      { tone: nowSaved ? "success" : "default" },
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={
        saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`
      }
      className={cn(
        "flex items-center justify-center transition-all duration-300",
        variant === "floating" &&
          "bg-paper/90 text-ink backdrop-blur-sm hover:bg-paper",
        variant === "inline" && "border border-line-strong bg-transparent",
        size === "md" ? "h-10 w-10" : "h-8 w-8",
        pulse && "animate-heart-pop",
        className,
      )}
    >
      <Heart
        filled={saved}
        className={cn(
          "transition-transform duration-300",
          size === "md" ? "h-[18px] w-[18px]" : "h-4 w-4",
          saved && "scale-105",
        )}
      />
    </button>
  );
}
