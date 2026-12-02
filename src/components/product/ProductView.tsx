"use client";

import { useState } from "react";
import { colorInStock, productImagesForColor } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { ProductGallery } from "./ProductGallery";
import { ProductPurchasePanel } from "./ProductPurchasePanel";

export function ProductView({ product }: { product: Product }) {
  const [color, setColor] = useState(
    product.colors.find((entry) => colorInStock(product, entry.name))?.name ??
      product.colors[0]?.name ??
      "",
  );

  const images = productImagesForColor(product, color);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
      <div className="lg:col-span-7">
        <ProductGallery images={images} productName={product.name} />
      </div>
      <div className="lg:col-span-5">
        <ProductPurchasePanel
          product={product}
          color={color}
          onColorChange={setColor}
        />
      </div>
    </div>
  );
}
