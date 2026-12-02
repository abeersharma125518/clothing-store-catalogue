import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Overlay";
import { SectionHeading } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import {
  getProductBySlug,
  getRelatedProducts,
  productInStock,
  products,
} from "@/lib/catalog";
import { brand } from "@/lib/brand";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} — ${brand.name}`,
      description: product.description,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.images[0]?.src ?? "",
          width: 1200,
          height: 1500,
          alt: product.images[0]?.alt ?? product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ${brand.name}`,
      description: product.description,
      images: [product.images[0]?.src ?? ""],
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const inStock = productInStock(product);
  const storyImage = product.images[2] ?? product.images[1] ?? product.images[0];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => image.src),
    sku: product.variants[0]?.sku,
    brand: { "@type": "Brand", name: brand.name },
    category: product.category,
    material: product.fabric,
    color: product.colors.map((color) => color.name).join(", "),
    offers: {
      "@type": "Offer",
      url: `${brand.siteUrl}/products/${product.slug}`,
      priceCurrency: "INR",
      price: product.price,
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: brand.name },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: brand.siteUrl },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${brand.siteUrl}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${brand.siteUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <div>
      <div className="shell pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted">
          <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="transition-colors hover:text-ink">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop?category=${product.category}`} className="transition-colors hover:text-ink">
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">{product.name}</span>
        </nav>
      </div>

      <div className="shell py-8 pb-16 lg:pb-24">
        <ProductView product={product} />
      </div>

      <section className="border-y border-line bg-paper">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[340px] lg:col-span-5 lg:min-h-[560px]">
            <Image
              src={storyImage.src}
              alt={storyImage.alt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-5 py-12 sm:px-10 lg:col-span-7 lg:px-14 lg:py-16 xl:px-20">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-muted">Considered by design</p>
              <h2 className="mt-3 font-display text-[2.2rem] leading-[1.02] sm:text-[3rem]">
                Made with intention.
              </h2>
              <p className="mt-4 text-sm leading-[1.85] text-muted">{product.story}</p>

              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow mb-1.5 text-muted">Fabric</dt>
                  <dd className="text-[12px] leading-relaxed">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5 text-muted">Fit</dt>
                  <dd className="text-[12px] leading-relaxed">{product.fit}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5 text-muted">Care</dt>
                  <dd className="text-[12px] leading-relaxed">{product.care}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5 text-muted">Production</dt>
                  <dd className="text-[12px] leading-relaxed">
                    Small-run. Designed in Mumbai, made with partner units across
                    India.
                  </dd>
                </div>
              </dl>

              <Button href="/about" variant="secondary" className="mt-8" arrow>
                Inside the studio
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Keep looking"
            title="You may also like."
            href="/shop"
            linkLabel="Shop all"
          />
        </Reveal>
        <div className="mt-8">
          <ProductGrid products={related} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
