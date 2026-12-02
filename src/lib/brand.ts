/**
 * Central brand configuration.
 * Replace these values to white-label the storefront — nothing else in the
 * codebase hardcodes the brand name.
 */
export const brand = {
  name: "KAIRO",
  wordmark: "KAIRO",
  legalName: "Kairo Studio Pvt. Ltd.",
  tagline: "Uncommon essentials.",
  description:
    "Considered clothing for the everyday. Heavyweight fabrics, relaxed silhouettes and small-run production, made in India.",
  shortDescription:
    "A modern Indian label making considered essentials in small runs.",
  email: "studio@kairo.in",
  phone: "+91 98200 00000",
  address: {
    line1: "14 Waterfield Road, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400050",
    country: "India",
  },
  instagram: "https://instagram.com",
  pinterest: "https://pinterest.com",
  youtube: "https://youtube.com",
  currency: "INR",
  locale: "en-IN",
  freeShippingThreshold: 2499,
  standardShipping: 99,
  expressShipping: 199,
  codFee: 49,
  taxNote: "Inclusive of all taxes",
  founded: 2021,
  siteUrl: resolveSiteUrl(),
} as const;

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export type Brand = typeof brand;
