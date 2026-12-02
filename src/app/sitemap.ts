import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { collections, products } from "@/lib/catalog";
import { journalEntries } from "@/lib/journal";

const lastModified = new Date("2026-12-02T00:00:00.000Z");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${brand.siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${brand.siteUrl}/shop`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${brand.siteUrl}/collections`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${brand.siteUrl}/about`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${brand.siteUrl}/journal`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${brand.siteUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${brand.siteUrl}/size-guide`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${brand.siteUrl}/shipping`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${brand.siteUrl}/returns`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${brand.siteUrl}/faqs`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${brand.siteUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${brand.siteUrl}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const collectionPages: MetadataRoute.Sitemap = collections.map((collection) => ({
    url: `${brand.siteUrl}/collections/${collection.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${brand.siteUrl}/products/${product.slug}`,
    lastModified: new Date(product.releasedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const journalPages: MetadataRoute.Sitemap = journalEntries.map((entry) => ({
    url: `${brand.siteUrl}/journal/${entry.slug}`,
    lastModified: new Date(entry.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticPages, ...collectionPages, ...productPages, ...journalPages];
}
