"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Overlay";
import { useUI } from "@/components/providers/UIProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  colorInStock,
  getProductBySlug,
  getStock,
  productImagesForColor,
} from "@/lib/catalog";
import type { Size } from "@/lib/types";
import { ColorSelector } from "./ColorSelector";
import { SizeSelector } from "./SizeSelector";
import { Price, Rating } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/Interactive";
import { WishlistButton } from "./WishlistButton";

function QuickViewContent({ slug, onClose }: { slug: string; onClose: () => void }) {
  const product = getProductBySlug(slug);
  const { addItem } = useStore();
  const { toast } = useToast();

  const firstColor =
    product?.colors.find((color) => colorInStock(product, color.name))?.name ??
    product?.colors[0]?.name ??
    "";
  const [color, setColor] = useState(firstColor);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    setColor(firstColor);
  }, [firstColor]);

  if (!product) return null;

  const stockBySize = Object.fromEntries(
    product.sizes.map((entry) => [entry, getStock(product, color, entry)]),
  ) as Partial<Record<Size, number>>;
  const selectedStock = size ? (stockBySize[size] ?? 0) : 0;
  const images = productImagesForColor(product, color);
  const image = images[0]?.src ?? product.images[0]?.src ?? "";
  const unavailableColors = product.colors
    .filter((entry) => !colorInStock(product, entry.name))
    .map((entry) => entry.name);

  const handleColor = (nextColor: string) => {
    setColor(nextColor);
    if (size && getStock(product, nextColor, size) <= 0) {
      setSize(null);
    }
  };

  const handleAdd = () => {
    if (!size) {
      setError("Please select a size to continue.");
      return;
    }
    const result = addItem({
      productId: product.id,
      color,
      size,
      qty,
    });
    if (!result.ok) {
      setError(result.message);
      toast(result.message, { tone: "error" });
      return;
    }
    setError(undefined);
    toast(result.message, { tone: "success" });
    onClose();
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative aspect-[4/5] bg-shell md:aspect-auto md:min-h-[560px]">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(min-width: 768px) 400px, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 bg-paper/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em]">
          Quick view
        </span>
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div>
          <p className="eyebrow text-muted">{product.subtitle}</p>
          <h3 className="mt-2 font-display text-3xl leading-tight">{product.name}</h3>
          <div className="mt-3 flex items-center justify-between gap-3">
            <Price
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="lg"
            />
            <Rating rating={product.rating} count={product.reviewCount} />
          </div>
        </div>

        <p className="text-[13px] leading-relaxed text-muted line-clamp-3">
          {product.description}
        </p>

        <ColorSelector
          colors={product.colors}
          value={color}
          onChange={handleColor}
          showLabel
          unavailableColors={unavailableColors}
        />

        <SizeSelector
          sizes={product.sizes}
          stockBySize={stockBySize}
          value={size}
          onChange={(next) => {
            setSize(next);
            setError(undefined);
            setQty(1);
          }}
          error={error}
        />

        <div className="flex items-center gap-2.5">
          <QuantityStepper
            value={qty}
            onChange={setQty}
            max={selectedStock > 0 ? selectedStock : 1}
            label="Quantity"
            compact
          />
          <Button onClick={handleAdd} fullWidth disabled={selectedStock <= 0}>
            {selectedStock <= 0 ? "Select a size" : "Add to cart"}
          </Button>
          <WishlistButton
            productId={product.id}
            productName={product.name}
            variant="inline"
            className="shrink-0"
          />
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <p className="text-[11px] text-muted">Free delivery over ₹2,499</p>
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="link-underline text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            Full details
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickView() {
  const { quickViewSlug, closeQuickView } = useUI();

  return (
    <Modal
      open={Boolean(quickViewSlug)}
      onClose={closeQuickView}
      title="Quick view"
      size="lg"
      className="bg-bone"
    >
      {quickViewSlug && (
        <QuickViewContent
          key={quickViewSlug}
          slug={quickViewSlug}
          onClose={closeQuickView}
        />
      )}
    </Modal>
  );
}
