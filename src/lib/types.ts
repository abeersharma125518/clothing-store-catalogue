export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "OS";

export type CategorySlug =
  | "tees"
  | "shirts"
  | "knitwear"
  | "bottoms"
  | "outerwear"
  | "accessories";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  /** When set, the image is shown when this colour is selected. */
  color?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  soldOut?: boolean;
}

export interface ProductVariant {
  color: string;
  size: Size;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  story: string;
  price: number;
  compareAtPrice?: number;
  category: CategorySlug;
  collections: string[];
  colors: ColorOption[];
  sizes: Size[];
  images: ProductImage[];
  variants: ProductVariant[];
  fabric: string;
  fit: string;
  care: string;
  shippingNote: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  newArrival: boolean;
  bestseller: boolean;
  tags: string[];
  releasedAt: string;
}

export interface Collection {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export interface CartLineInput {
  productId: string;
  color: string;
  size: Size;
  qty: number;
}

export interface CartLine extends CartLineInput {
  key: string;
  product: Product;
  unitPrice: number;
  lineTotal: number;
  maxQty: number;
}

export interface WishlistEntry {
  productId: string;
  addedAt: number;
}

export type SortKey =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "best-selling";

export interface PriceSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  total: number;
  freeShippingRemaining: number;
  promoCode?: string;
}
