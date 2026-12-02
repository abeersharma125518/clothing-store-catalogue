/**
 * Image helper. Every image in the storefront goes through this function so
 * imagery can be swapped from one place. All photography is licensed
 * placeholder imagery from Unsplash.
 */
export interface ImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  /** Subtle desaturation keeps the catalogue visually cohesive. */
  desaturate?: number;
}

export function image(
  id: string,
  { width = 1200, height = 1500, quality = 80, desaturate = 10 }: ImageOptions = {},
): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=${quality}&sat=-${desaturate}`;
}

export function editorial(
  id: string,
  width = 2400,
  height = 1350,
  quality = 82,
): string {
  return image(id, { width, height, quality, desaturate: 8 });
}
