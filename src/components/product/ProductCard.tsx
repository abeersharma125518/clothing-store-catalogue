"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useUI } from "@/components/providers/UIProvider";
import {
  colorInStock,
  discountPercent,
  productImagesForColor,
  productMainImage,
  productInStock,
} from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ColorSelector } from "./ColorSelector";
import { WishlistButton } from "./WishlistButton";
import { Plus } from "@/components/ui/Icons";
import { Price } from "@/components/ui/Primitives";

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 32vw, 46vw",
  showColorName = true,
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  showColorName?: boolean;
}) {
  const { openQuickView } = useUI();
  const initialColor =
    product.colors.find((color) => colorInStock(product, color.name))?.name ??
    product.colors[0]?.name ??
    "";
  const [color, setColor] = useState(initialColor);
  const [hovered, setHovered] = useState(false);
  const soldOut = !productInStock(product);
  const discount = discountPercent(product);
  const images = productImagesForColor(product, color);
  const primary = productMainImage(product, color);
  const secondary = images.find((entry) => entry.src !== primary)?.src ?? primary;
  const unavailableColors = product.colors
    .filter((entry) => !colorInStock(product, entry.name))
    .map((entry) => entry.name);

  const badge = soldOut
    ? "Sold out"
    : product.newArrival
      ? "New"
      : product.bestseller
        ? "Bestseller"
        : discount
          ? `−${discount}%`
          : null;

  return (
    <article
      className="group/card relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-shell">
        <Link
          href={`/products/${product.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`View ${product.name}`}
        >
          <span className="sr-only">{product.name}</span>
        </Link>

        <Image
          src={primary}
          alt={product.images.find((entry) => entry.src === primary)?.alt ?? product.name}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover transition-all duration-[900ms] [transition-timing-function:var(--ease-out-soft)]",
            hovered && "scale-[1.025] opacity-0",
            soldOut && "opacity-80",
          )}
        />
        <Image
          src={secondary}
          alt={`${product.name} alternate view`}
          fill
          sizes={sizes}
          aria-hidden="true"
          className={cn(
            "object-cover transition-all duration-[900ms] [transition-timing-function:var(--ease-out-soft)]",
            hovered ? "scale-[1.025] opacity-100" : "opacity-0",
          )}
        />

        {badge && (
          <span className="absolute left-3 top-3 z-20 bg-paper/95 px-2 py-[5px] text-[9px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
            {badge}
          </span>
        )}

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-3 top-3 z-20"
        />

        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          aria-label={`Quick add ${product.name}`}
          className="absolute bottom-3 right-3 z-20 flex h-11 w-11 items-center justify-center bg-paper/95 text-ink backdrop-blur-sm transition-all duration-300 hover:bg-ink hover:text-paper md:translate-y-2 md:opacity-0 md:group-hover/card:translate-y-0 md:group-hover/card:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3.5 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[13px] font-medium leading-snug tracking-[0.01em]">
              <Link href={`/products/${product.slug}`} className="link-underline">
                {product.name}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.14em] text-muted">
              {product.subtitle}
            </p>
          </div>
          <div className="shrink-0 pt-0.5">
            <Price
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="sm"
              className="text-[13px]"
            />
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between gap-3">
          <ColorSelector
            colors={product.colors}
            value={color}
            onChange={setColor}
            compact
            unavailableColors={unavailableColors}
          />
          {showColorName && (
            <span className="truncate text-[10px] text-muted">{color}</span>
          )}
        </div>
      </div>
    </article>
  );
}
