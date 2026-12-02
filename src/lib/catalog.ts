import { image } from "./images";
import type {
  Category,
  CategorySlug,
  Collection,
  ColorOption,
  Product,
  ProductImage,
  ProductVariant,
  Size,
  SortKey,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  Categories & collections                                                  */
/* -------------------------------------------------------------------------- */

const cat = (slug: CategorySlug, name: string, description: string, id: string): Category => ({
  slug,
  name,
  description,
  image: image(id, { width: 900, height: 1125 }),
});

export const categories: Category[] = [
  cat("tees", "Tees", "Heavyweight cotton, cut generously.", "1521572163474-6864f9cf17ab"),
  cat("shirts", "Shirts", "Poplin, linen and easy camp collars.", "1596755094514-f87e34085b2c"),
  cat("knitwear", "Knitwear", "Fine merino and soft cotton knits.", "1578681994506-b8f463449011"),
  cat("bottoms", "Bottoms", "Pleated trousers, relaxed denim, cargos.", "1594633312681-425c7b97ccd1"),
  cat("outerwear", "Outerwear", "Layers built for the in-between.", "1539533018447-63fcce2678e3"),
  cat("accessories", "Accessories", "The finishing details.", "1590874103328-eac38a683ce7"),
];

export const collections: Collection[] = [
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    shortName: "New",
    tagline: "The latest drop",
    description:
      "Fresh cuts, new weights and a few quiet experiments. The newest pieces to enter the studio.",
    image: image("1490481651871-ab68de25d43d", { width: 1600, height: 1000 }),
    imageAlt: "Model in a relaxed tailored look against a warm wall",
    featured: true,
  },
  {
    slug: "essentials",
    name: "Everyday Essentials",
    shortName: "Essentials",
    tagline: "The daily uniform",
    description:
      "The pieces you reach for without thinking. Refined basics in fabrics that hold their shape, wash after wash.",
    image: image("1445205170230-053b83016050", { width: 1600, height: 1000 }),
    imageAlt: "Rack of neutral-toned clothing in a studio",
    featured: true,
  },
  {
    slug: "oversized",
    name: "Oversized",
    shortName: "Oversized",
    tagline: "Volume, considered",
    description:
      "Dropped shoulders and generous bodies, balanced by precise proportions. Room to move, never sloppy.",
    image: image("1527719327859-c6ce80353573", { width: 1600, height: 1000 }),
    imageAlt: "Streetwear silhouette in an oversized black outfit",
    featured: true,
  },
  {
    slug: "statement",
    name: "Statement Pieces",
    shortName: "Statement",
    tagline: "For days that ask more",
    description:
      "The louder half of the wardrobe. Sculptural layers, deep colour and pieces designed to be remembered.",
    image: image("1539109136881-3be0616acf4b", { width: 1600, height: 1000 }),
    imageAlt: "Editorial portrait in a statement jacket",
    featured: true,
  },
  {
    slug: "winter-26",
    name: "Winter 2026",
    shortName: "Winter 26",
    tagline: "Layers for the in-between",
    description:
      "Wool, brushed cotton and deep indigo. A winter wardrobe built for city winters and long evenings.",
    image: image("1473966968600-fa801b869a1a", { width: 1600, height: 1000 }),
    imageAlt: "Model in a long camel coat on a city street",
    featured: false,
  },
];

/* -------------------------------------------------------------------------- */
/*  Product builder                                                           */
/* -------------------------------------------------------------------------- */

const ALL_SIZES: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function stockFor(seed: string): number {
  const n = hashString(seed) % 100;
  if (n < 7) return 0;
  if (n < 18) return 1 + (n % 2);
  return 4 + (n % 11);
}

interface Draft {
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
  sizes?: Size[];
  images: ProductImage[];
  fabric: string;
  fit: string;
  care?: string;
  featured?: boolean;
  newArrival?: boolean;
  bestseller?: boolean;
  tags?: string[];
  releasedAt: string;
}

function build(draft: Draft): Product {
  const sizes = draft.sizes ?? ALL_SIZES;
  const variants: ProductVariant[] = [];
  for (const color of draft.colors) {
    for (const size of sizes) {
      variants.push({
        color: color.name,
        size,
        stock: color.soldOut ? 0 : stockFor(`${draft.slug}-${color.name}-${size}`),
        sku: `KAI-${draft.id.slice(0, 3).toUpperCase()}-${color.name
          .slice(0, 3)
          .toUpperCase()}-${size}`,
      });
    }
  }
  const ratingSeed = hashString(`${draft.slug}-rating`);
  return {
    ...draft,
    sizes,
    variants,
    rating: Number((4.2 + (ratingSeed % 8) / 10).toFixed(1)),
    reviewCount: 32 + (ratingSeed % 280),
    featured: draft.featured ?? false,
    newArrival: draft.newArrival ?? false,
    bestseller: draft.bestseller ?? false,
    tags: draft.tags ?? [],
    shippingNote: "Free standard shipping on orders over ₹2,499.",
    care:
      draft.care ??
      "Machine wash cold inside out with like colours. Do not bleach. Line dry in shade. Warm iron on reverse.",
  };
}

/* -------------------------------------------------------------------------- */
/*  Catalogue                                                                 */
/* -------------------------------------------------------------------------- */

const drafts: Draft[] = [
  {
    id: "p01",
    slug: "foundation-240-tee",
    name: "Foundation 240 Tee",
    subtitle: "Heavyweight boxy tee",
    description:
      "The tee the rest of the wardrobe is built around. A 240 GSM combed cotton jersey with a dry, structured hand and a clean fell shoulder seam.",
    story:
      "We spent nine months getting this one right — testing yarn counts, shrinking rates and collar memory until it held its shape through fifty washes. The result is a tee with enough weight to hang properly and enough softness to wear against skin.",
    price: 1290,
    compareAtPrice: 1590,
    category: "tees",
    collections: ["essentials", "oversized", "new-arrivals"],
    colors: [
      { name: "Bone", hex: "#E6DFD1" },
      { name: "Ink", hex: "#191816" },
      { name: "Clay", hex: "#9B5A43" },
    ],
    images: [
      { src: image("1521572163474-6864f9cf17ab"), alt: "Bone heavyweight cotton tee", color: "Bone" },
      { src: image("1583743814966-8936f5b7be1a"), alt: "Ink heavyweight cotton tee", color: "Ink" },
      { src: image("1618354691373-d851c5c3a990"), alt: "Clay heavyweight cotton tee", color: "Clay" },
      { src: image("1529374255404-311a2a4f1fd9"), alt: "Detail of the Foundation tee collar" },
    ],
    fabric: "100% combed cotton jersey, 240 GSM. Pre-shrunk and enzyme washed.",
    fit: "Relaxed, boxy fit. Dropped shoulder. Model is 6'0\" and wears a size M.",
    featured: true,
    newArrival: true,
    tags: ["heavyweight", "cotton", "boxy", "everyday"],
    releasedAt: "2026-11-28",
  },
  {
    id: "p02",
    slug: "everyday-pocket-tee",
    name: "Everyday Pocket Tee",
    subtitle: "Garment-dyed cotton tee",
    description:
      "A soft, broken-in pocket tee with a rounded chest pocket and a slightly longer body. Garment-dyed for depth of colour that fades beautifully.",
    story:
      "Cut from a lighter 190 GSM jersey that drapes rather than holds. Made for the days you want something easy — with a pocket that is actually the right size for a phone, keys or nothing at all.",
    price: 1190,
    category: "tees",
    collections: ["essentials"],
    colors: [
      { name: "Chalk", hex: "#F0ECE4" },
      { name: "Olive", hex: "#5D624C" },
      { name: "Black", hex: "#1C1B19" },
    ],
    images: [
      { src: image("1529374255404-311a2a4f1fd9"), alt: "Chalk pocket tee", color: "Chalk" },
      { src: image("1617137968427-85924c800a22"), alt: "Olive pocket tee", color: "Olive" },
      { src: image("1516257984-b1b4d707412e"), alt: "Black pocket tee", color: "Black" },
    ],
    fabric: "100% organic cotton jersey, 190 GSM. Garment-dyed.",
    fit: "Regular fit with a longer body. Size down for a closer fit.",
    tags: ["cotton", "pocket", "everyday"],
    releasedAt: "2026-09-12",
  },
  {
    id: "p03",
    slug: "sunfade-washed-tee",
    name: "Sunfade Washed Tee",
    subtitle: "Sun-washed relaxed tee",
    description:
      "A vintage-soft tee with a lived-in wash and a relaxed, slightly dropped shoulder. The kind of piece that looks better the more you wear it.",
    story:
      "Each tee is washed in small batches with natural pumice, so no two are exactly alike. We kept the collar slim and the body easy.",
    price: 1390,
    compareAtPrice: 1690,
    category: "tees",
    collections: ["essentials", "oversized"],
    colors: [
      { name: "Sand", hex: "#C9B79B" },
      { name: "Faded Black", hex: "#3A3733" },
      { name: "Ecru", hex: "#EDE6DA" },
    ],
    images: [
      { src: image("1576566588028-4147f3842f27"), alt: "Sand sun-washed tee", color: "Sand" },
      { src: image("1523398002811-999ca8dec234"), alt: "Faded black sun-washed tee", color: "Faded Black" },
      { src: image("1521572163474-6864f9cf17ab"), alt: "Ecru sun-washed tee", color: "Ecru" },
    ],
    fabric: "100% cotton, 210 GSM. Pumice washed.",
    fit: "Relaxed fit. Dropped shoulder. Model wears size L.",
    newArrival: true,
    tags: ["washed", "relaxed", "cotton"],
    releasedAt: "2026-11-18",
  },
  {
    id: "p04",
    slug: "quiet-riot-tee",
    name: "Quiet Riot Tee",
    subtitle: "Oversized graphic tee",
    description:
      "A heavyweight oversized tee with a tonal screen-printed graphic inspired by late-night city typography. Print has a soft, worn hand.",
    story:
      "The graphic began as a hand-cut stencil in the studio. We print it with water-based ink so it sinks into the fabric instead of sitting on top.",
    price: 1690,
    category: "tees",
    collections: ["oversized", "statement"],
    colors: [
      { name: "Ink", hex: "#181715" },
      { name: "Bone", hex: "#E6DFD1" },
    ],
    images: [
      { src: image("1527719327859-c6ce80353573"), alt: "Ink Quiet Riot oversized tee", color: "Ink" },
      { src: image("1523398002811-999ca8dec234"), alt: "Bone Quiet Riot oversized tee", color: "Bone" },
      { src: image("1503342217505-b0a15ec3261c"), alt: "Graphic print detail" },
    ],
    fabric: "100% cotton, 260 GSM. Water-based screen print.",
    fit: "Oversized fit with dropped shoulder. Model wears size M for an exaggerated fit.",
    bestseller: true,
    tags: ["graphic", "oversized", "streetwear"],
    releasedAt: "2026-10-30",
  },
  {
    id: "p05",
    slug: "riviera-camp-shirt",
    name: "Riviera Camp Shirt",
    subtitle: "Linen-blend camp collar shirt",
    description:
      "A relaxed camp-collar shirt in a breathable linen-cotton blend, cut straight through the body with a clean, open neckline.",
    story:
      "Designed for long lunches that turn into evenings. The collar sits flat without fuss, and the fabric softens with every wash.",
    price: 2490,
    category: "shirts",
    collections: ["new-arrivals", "statement"],
    colors: [
      { name: "Ecru", hex: "#E8E1D4" },
      { name: "Indigo", hex: "#33465B" },
    ],
    images: [
      { src: image("1596755094514-f87e34085b2c"), alt: "Ecru camp collar shirt", color: "Ecru" },
      { src: image("1620012253295-c15cc3e65df4"), alt: "Indigo camp collar shirt", color: "Indigo" },
      { src: image("1598033129183-c4f50c736f10"), alt: "Camp collar detail" },
    ],
    fabric: "55% linen, 45% cotton. 150 GSM.",
    fit: "Relaxed fit, straight body. Model is 5'11\" and wears size M.",
    featured: true,
    newArrival: true,
    tags: ["linen", "camp collar", "resort", "shirt"],
    releasedAt: "2026-11-22",
  },
  {
    id: "p06",
    slug: "daybreak-linen-overshirt",
    name: "Daybreak Linen Overshirt",
    subtitle: "Textured linen overshirt",
    description:
      "A shirt-jacket hybrid in a textured linen weave. Wear it open over a tee or buttoned as a light layer.",
    story:
      "The overshirt is our answer to transitional weather. Washed for softness, finished with matte corozo buttons and two deep patch pockets.",
    price: 3290,
    compareAtPrice: 3790,
    category: "shirts",
    collections: ["new-arrivals", "essentials"],
    colors: [
      { name: "Oat", hex: "#C8BBA4" },
      { name: "Slate", hex: "#6C7175" },
    ],
    images: [
      { src: image("1598033129183-c4f50c736f10"), alt: "Oat linen overshirt", color: "Oat" },
      { src: image("1620799140408-edc6dcb6d633"), alt: "Slate linen overshirt", color: "Slate" },
      { src: image("1596755094514-f87e34085b2c"), alt: "Overshirt worn open" },
    ],
    fabric: "100% European linen, 190 GSM. Corozo buttons.",
    fit: "Relaxed fit with room for layering. Model wears size M.",
    newArrival: true,
    tags: ["linen", "overshirt", "layer"],
    releasedAt: "2026-11-08",
  },
  {
    id: "p07",
    slug: "atelier-poplin-shirt",
    name: "Atelier Poplin Shirt",
    subtitle: "Crisp cotton poplin",
    description:
      "A precise, everyday shirt in two-ply cotton poplin. Clean placket, curved hem and a collar that holds its line all day.",
    story:
      "Our most tailored shirt, without feeling formal. The poplin is compact-spun for a smooth surface and a subtle lustre.",
    price: 2790,
    category: "shirts",
    collections: ["essentials"],
    colors: [
      { name: "White", hex: "#F5F2EC" },
      { name: "Black", hex: "#1A1917" },
    ],
    images: [
      { src: image("1596755094514-f87e34085b2c"), alt: "White cotton poplin shirt", color: "White" },
      { src: image("1620012253295-c15cc3e65df4"), alt: "Black cotton poplin shirt", color: "Black" },
      { src: image("1620799140408-edc6dcb6d633"), alt: "Poplin shirt detail" },
    ],
    fabric: "100% two-ply cotton poplin. Mother-of-pearl buttons.",
    fit: "Regular tailored fit. Model wears size M.",
    tags: ["poplin", "shirt", "tailored"],
    releasedAt: "2026-08-20",
  },
  {
    id: "p08",
    slug: "bandra-stripe-shirt",
    name: "Bandra Stripe Shirt",
    subtitle: "Yarn-dyed stripe shirt",
    description:
      "A soft, boxy shirt in a yarn-dyed stripe. Slightly cropped body with a curved hem and a relaxed camp collar.",
    story:
      "Named for the neighbourhood we call home. The stripe is woven, not printed, so it stays sharp through years of washing.",
    price: 2590,
    category: "shirts",
    collections: ["essentials", "statement"],
    colors: [
      { name: "Sky", hex: "#8FA6B8" },
      { name: "Sand", hex: "#C4B093" },
    ],
    images: [
      { src: image("1620799140408-edc6dcb6d633"), alt: "Sky striped shirt", color: "Sky" },
      { src: image("1598033129183-c4f50c736f10"), alt: "Sand striped shirt", color: "Sand" },
      { src: image("1620012253295-c15cc3e65df4"), alt: "Yarn-dyed stripe detail" },
    ],
    fabric: "100% cotton, yarn-dyed. 160 GSM.",
    fit: "Boxy fit, slightly cropped. Model wears size M.",
    tags: ["stripe", "shirt", "boxy"],
    releasedAt: "2026-09-02",
  },
  {
    id: "p09",
    slug: "merino-knit-polo",
    name: "Merino Knit Polo",
    subtitle: "Fine-gauge merino polo",
    description:
      "A short-sleeve polo knitted in fine-gauge extra-fine merino. Soft enough for skin, structured enough for evening.",
    story:
      "Knitted in a small mill in Ludhiana using responsibly sourced merino. The open placket and ribbed collar keep it easy.",
    price: 3490,
    category: "knitwear",
    collections: ["new-arrivals", "essentials"],
    colors: [
      { name: "Oat", hex: "#C8B9A0" },
      { name: "Chocolate", hex: "#4A3A30" },
    ],
    images: [
      { src: image("1614252235316-8c857d38b5f4"), alt: "Oat merino knit polo", color: "Oat" },
      { src: image("1578681994506-b8f463449011"), alt: "Chocolate merino knit polo", color: "Chocolate" },
      { src: image("1434389677669-e08b4cac3105"), alt: "Merino knit texture detail" },
    ],
    fabric: "100% extra-fine merino wool. 14-gauge knit.",
    fit: "Regular fit. Model wears size M.",
    featured: true,
    newArrival: true,
    tags: ["merino", "knit", "polo"],
    releasedAt: "2026-11-14",
  },
  {
    id: "p10",
    slug: "cloud-crew-knit",
    name: "Cloud Crew Knit",
    subtitle: "Brushed cotton crew",
    description:
      "An exceptionally soft brushed-cotton crewneck with a relaxed body and ribbed trims. Light enough for indoors, warm enough for the ride home.",
    story:
      "The yarn is brushed twice after knitting, giving it that cloud-like surface. We keep the shape relaxed but never shapeless.",
    price: 3790,
    compareAtPrice: 4290,
    category: "knitwear",
    collections: ["essentials", "oversized", "winter-26"],
    colors: [
      { name: "Cloud", hex: "#DAD5CB" },
      { name: "Moss", hex: "#5A5D46" },
    ],
    images: [
      { src: image("1578681994506-b8f463449011"), alt: "Cloud brushed cotton crewneck", color: "Cloud" },
      { src: image("1434389677669-e08b4cac3105"), alt: "Moss brushed cotton crewneck", color: "Moss" },
      { src: image("1614252235316-8c857d38b5f4"), alt: "Brushed knit texture" },
    ],
    fabric: "85% cotton, 15% recycled polyester. Brushed finish.",
    fit: "Relaxed fit. Model wears size L.",
    bestseller: true,
    tags: ["knit", "brushed", "winter"],
    releasedAt: "2026-10-10",
  },
  {
    id: "p11",
    slug: "archive-rib-cardigan",
    name: "Archive Rib Cardigan",
    subtitle: "Chunky ribbed cardigan",
    description:
      "A heavy, open-front cardigan in a deep rib. Dropped shoulders and a long body make it the easiest layer in the wardrobe.",
    story:
      "Built on a vintage knitting machine and finished by hand. It is meant to be worn oversized, with sleeves pushed up.",
    price: 4290,
    category: "knitwear",
    collections: ["statement", "winter-26"],
    colors: [
      { name: "Graphite", hex: "#4B4B49" },
      { name: "Cream", hex: "#E3DBCB" },
    ],
    images: [
      { src: image("1434389677669-e08b4cac3105"), alt: "Graphite ribbed cardigan", color: "Graphite" },
      { src: image("1614252235316-8c857d38b5f4"), alt: "Cream ribbed cardigan", color: "Cream" },
      { src: image("1578681994506-b8f463449011"), alt: "Chunky rib knit detail" },
    ],
    fabric: "70% wool, 30% alpaca. 5-gauge knit.",
    fit: "Oversized fit. Size down for a closer fit. Model wears size M.",
    tags: ["cardigan", "wool", "winter"],
    releasedAt: "2026-10-22",
  },
  {
    id: "p12",
    slug: "pleated-wide-trouser",
    name: "Pleated Wide Trouser",
    subtitle: "Double-pleated trouser",
    description:
      "A high-rise, double-pleated trouser with a wide, clean leg. Cut from a crease-resistant wool blend that drapes without clinging.",
    story:
      "We wanted a trouser that feels as easy as track pants but reads sharp. The pleats give volume at the hip; the taper at the ankle keeps it modern.",
    price: 3290,
    category: "bottoms",
    collections: ["essentials", "new-arrivals"],
    colors: [
      { name: "Charcoal", hex: "#3B3B39" },
      { name: "Bone", hex: "#D8D0C1" },
    ],
    images: [
      { src: image("1594633312681-425c7b97ccd1"), alt: "Charcoal pleated wide trousers", color: "Charcoal" },
      { src: image("1509631179647-0177331693ae"), alt: "Bone pleated wide trousers", color: "Bone" },
      { src: image("1541099649105-f69ad21f3246"), alt: "Trouser pleat detail" },
    ],
    fabric: "68% wool, 30% polyester, 2% elastane.",
    fit: "High rise, wide leg. Model is 5'9\" and wears size S.",
    featured: true,
    newArrival: true,
    tags: ["trousers", "pleated", "tailored"],
    releasedAt: "2026-11-20",
  },
  {
    id: "p13",
    slug: "90s-relaxed-denim",
    name: "90s Relaxed Denim",
    subtitle: "Mid-wash relaxed jeans",
    description:
      "A true 90s cut — mid-rise, relaxed through the hip and straight to the ankle. Rigid denim that breaks in beautifully.",
    story:
      "Made from 13.5 oz denim woven in Ahmedabad and washed with ozone to reduce water use. No stretch, no compromise.",
    price: 3590,
    category: "bottoms",
    collections: ["essentials", "winter-26"],
    colors: [
      { name: "Indigo", hex: "#3D5675" },
      { name: "Washed Blue", hex: "#8499AC" },
    ],
    images: [
      { src: image("1542272604-787c3835535d"), alt: "Indigo relaxed 90s jeans", color: "Indigo" },
      { src: image("1541099649105-f69ad21f3246"), alt: "Washed blue relaxed 90s jeans", color: "Washed Blue" },
      { src: image("1622445275576-721325763afe"), alt: "Raw denim detail" },
    ],
    fabric: "100% cotton denim, 13.5 oz. Ozone washed.",
    fit: "Mid rise, relaxed straight leg. Model wears size M.",
    bestseller: true,
    tags: ["denim", "jeans", "90s"],
    releasedAt: "2026-08-30",
  },
  {
    id: "p14",
    slug: "utility-cargo-pant",
    name: "Utility Cargo Pant",
    subtitle: "Relaxed utility cargo",
    description:
      "A relaxed cargo in a dry cotton twill, with low-profile pockets and a drawcord hem. Utility without the bulk.",
    story:
      "We reworked the classic cargo to sit closer to a trouser than a combat pant. Pockets are angled for hand entry, not decoration.",
    price: 3190,
    compareAtPrice: 3690,
    category: "bottoms",
    collections: ["oversized", "statement"],
    colors: [
      { name: "Olive", hex: "#5B6049" },
      { name: "Black", hex: "#1C1B19" },
    ],
    images: [
      { src: image("1594633312681-425c7b97ccd1"), alt: "Olive utility cargo pant", color: "Olive" },
      { src: image("1541099649105-f69ad21f3246"), alt: "Black utility cargo pant", color: "Black" },
      { src: image("1509631179647-0177331693ae"), alt: "Cargo pocket detail" },
    ],
    fabric: "100% cotton twill, 280 GSM. Garment washed.",
    fit: "Relaxed fit with a straight leg. Model wears size M.",
    tags: ["cargo", "utility", "relaxed"],
    releasedAt: "2026-09-25",
  },
  {
    id: "p15",
    slug: "terry-weekend-short",
    name: "Terry Weekend Short",
    subtitle: "Cotton terry short",
    description:
      "A relaxed above-knee short in soft cotton terry, with an elastic waist and a clean, unbranded finish.",
    story:
      "The short we live in from April to September. Cut from loopback terry so it feels substantial, not flimsy.",
    price: 1790,
    category: "bottoms",
    collections: ["new-arrivals", "essentials"],
    colors: [
      { name: "Stone", hex: "#BDB3A2" },
      { name: "Ink", hex: "#23221F" },
    ],
    images: [
      { src: image("1509631179647-0177331693ae"), alt: "Stone cotton terry shorts", color: "Stone" },
      { src: image("1594633312681-425c7b97ccd1"), alt: "Ink cotton terry shorts", color: "Ink" },
      { src: image("1541099649105-f69ad21f3246"), alt: "Terry fabric detail" },
    ],
    fabric: "100% cotton loopback terry, 320 GSM.",
    fit: "Relaxed fit, 7-inch inseam. Model wears size M.",
    newArrival: true,
    tags: ["shorts", "terry", "weekend"],
    releasedAt: "2026-11-05",
  },
  {
    id: "p16",
    slug: "after-hours-hoodie",
    name: "After Hours Hoodie",
    subtitle: "Heavyweight fleece hoodie",
    description:
      "A 480 GSM brushed-back fleece hoodie with a double-layer hood, deep kangaroo pocket and a boxy body. Built to be worn hard.",
    story:
      "The hoodie we kept borrowing from the sample rack. The fabric is loopback cotton with a brushed inner face — heavy but not stiff.",
    price: 2990,
    category: "outerwear",
    collections: ["essentials", "oversized"],
    colors: [
      { name: "Washed Black", hex: "#2C2B28" },
      { name: "Ash", hex: "#A7A39A" },
    ],
    images: [
      { src: image("1556821840-3a63f95609a7"), alt: "Washed black heavyweight hoodie", color: "Washed Black" },
      { src: image("1608063615781-e2ef8c73d114"), alt: "Ash heavyweight hoodie", color: "Ash" },
      { src: image("1509942774463-acf339cf87d5"), alt: "Hoodie hood and drawcord detail" },
    ],
    fabric: "100% cotton loopback fleece, 480 GSM.",
    fit: "Oversized, boxy fit. Model wears size L.",
    featured: true,
    bestseller: true,
    tags: ["hoodie", "fleece", "heavyweight"],
    releasedAt: "2026-10-02",
  },
  {
    id: "p17",
    slug: "studio-sweatshirt",
    name: "Studio Sweatshirt",
    subtitle: "Classic crew sweatshirt",
    description:
      "A clean crewneck sweatshirt with set-in sleeves and a structured neckline. The anti-essential essential.",
    story:
      "Cut from a compact fleece that keeps its shape. Ribbed cuffs and hem are tight enough to stay put without feeling restrictive.",
    price: 2490,
    category: "outerwear",
    collections: ["essentials"],
    colors: [
      { name: "Grey Marl", hex: "#9C9992" },
      { name: "Ecru", hex: "#E4DCCC" },
    ],
    images: [
      { src: image("1509942774463-acf339cf87d5"), alt: "Grey marl studio sweatshirt", color: "Grey Marl" },
      { src: image("1608063615781-e2ef8c73d114"), alt: "Ecru studio sweatshirt", color: "Ecru" },
      { src: image("1556821840-3a63f95609a7"), alt: "Sweatshirt neckline detail" },
    ],
    fabric: "80% cotton, 20% recycled polyester fleece, 400 GSM.",
    fit: "Regular fit. Model wears size M.",
    tags: ["sweatshirt", "fleece", "everyday"],
    releasedAt: "2026-08-14",
  },
  {
    id: "p18",
    slug: "nightfall-bomber",
    name: "Nightfall Bomber",
    subtitle: "Matte technical bomber",
    description:
      "A clean, matte-finish bomber with a ribbed collar, concealed zip and a lightly insulated body. City outerwear, pared back.",
    story:
      "Water-repellent shell, recycled fill, and not a single unnecessary seam. Designed to layer over knitwear without bulk.",
    price: 5990,
    compareAtPrice: 6990,
    category: "outerwear",
    collections: ["statement", "winter-26", "new-arrivals"],
    colors: [
      { name: "Black", hex: "#1A1917" },
      { name: "Olive", hex: "#4C503F" },
    ],
    images: [
      { src: image("1591047139829-d91aecb6caea"), alt: "Black nightfall bomber jacket", color: "Black" },
      { src: image("1551028719-00167b16eac5"), alt: "Olive nightfall bomber jacket", color: "Olive" },
      { src: image("1539533018447-63fcce2678e3"), alt: "Bomber jacket worn open" },
    ],
    fabric: "Recycled nylon shell with water-repellent finish. Recycled fill.",
    fit: "Regular fit with room for a mid-layer. Model wears size M.",
    featured: true,
    newArrival: true,
    tags: ["bomber", "jacket", "technical"],
    releasedAt: "2026-11-25",
  },
  {
    id: "p19",
    slug: "indigo-archive-jacket",
    name: "Indigo Archive Jacket",
    subtitle: "Type-II denim jacket",
    description:
      "A modern Type-II denim jacket in a deep, raw indigo. Slightly oversized with a boxy body and two chest pockets.",
    story:
      "The jacket will fade to your shape. We kept the details minimal — no branding, no distressing, just good denim.",
    price: 4990,
    category: "outerwear",
    collections: ["statement", "essentials"],
    colors: [
      { name: "Indigo", hex: "#2E4562" },
      { name: "Ecru", hex: "#DDD3C1" },
    ],
    images: [
      { src: image("1551028719-00167b16eac5"), alt: "Indigo denim jacket", color: "Indigo" },
      { src: image("1622445275576-721325763afe"), alt: "Ecru denim jacket", color: "Ecru" },
      { src: image("1591047139829-d91aecb6caea"), alt: "Denim jacket back detail" },
    ],
    fabric: "100% cotton selvedge denim, 12 oz.",
    fit: "Boxy, slightly oversized fit. Model wears size M.",
    tags: ["denim", "jacket", "indigo"],
    releasedAt: "2026-09-18",
  },
  {
    id: "p20",
    slug: "warm-grey-overcoat",
    name: "Warm Grey Overcoat",
    subtitle: "Double-faced wool coat",
    description:
      "A long, unstructured overcoat in double-faced wool. Drop shoulders, wide lapels and a belt that can be tied or left loose.",
    story:
      "Our most considered outerwear piece. Cut from Italian double-faced wool so it needs no lining and drapes with weight.",
    price: 8990,
    category: "outerwear",
    collections: ["winter-26", "statement"],
    colors: [
      { name: "Grey", hex: "#8A8780" },
      { name: "Camel", hex: "#B09169" },
    ],
    images: [
      { src: image("1539533018447-63fcce2678e3"), alt: "Warm grey wool overcoat", color: "Grey" },
      { src: image("1473966968600-fa801b869a1a"), alt: "Camel wool overcoat", color: "Camel" },
      { src: image("1496747611176-843222e1e57c"), alt: "Overcoat editorial detail" },
    ],
    fabric: "80% virgin wool, 20% alpaca. Double-faced, unlined.",
    fit: "Oversized fit. Model is 5'10\" and wears size S.",
    tags: ["coat", "wool", "winter"],
    releasedAt: "2026-10-28",
  },
  {
    id: "p21",
    slug: "canvas-day-tote",
    name: "Canvas Day Tote",
    subtitle: "Heavy canvas tote",
    description:
      "A heavyweight cotton canvas tote with a flat base, internal pocket and reinforced handles. Built for the whole day.",
    story:
      "Roomy enough for a laptop, a change of clothes and a paperback. We double-stitch the handles and wash the canvas for softness.",
    price: 1490,
    category: "accessories",
    collections: ["essentials"],
    colors: [
      { name: "Natural", hex: "#D9CDB8" },
      { name: "Black", hex: "#1F1E1B" },
    ],
    sizes: ["OS"],
    images: [
      { src: image("1590874103328-eac38a683ce7"), alt: "Natural canvas day tote", color: "Natural" },
      { src: image("1553062407-98eeb64c6a62"), alt: "Black canvas day tote", color: "Black" },
      { src: image("1591561954557-26941169b49e"), alt: "Tote handle detail" },
    ],
    fabric: "100% cotton canvas, 18 oz. Washed.",
    fit: "One size. 42cm × 36cm × 14cm. 24L capacity.",
    tags: ["tote", "bag", "canvas"],
    releasedAt: "2026-07-20",
  },
  {
    id: "p22",
    slug: "washed-logo-cap",
    name: "Washed Logo Cap",
    subtitle: "Six-panel cotton cap",
    description:
      "A soft, unstructured six-panel cap in washed cotton twill with a tonal embroidered wordmark and an adjustable strap.",
    story:
      "The cap we wear in the studio. Curved brim, low crown and a fabric strap that actually stays adjusted.",
    price: 990,
    category: "accessories",
    collections: ["essentials", "new-arrivals"],
    colors: [
      { name: "Washed Black", hex: "#33312D" },
      { name: "Sand", hex: "#C2B49C" },
    ],
    sizes: ["OS"],
    images: [
      { src: image("1575428652377-a2d80e2277fc"), alt: "Washed black logo cap", color: "Washed Black" },
      { src: image("1521369909029-2afed882baee"), alt: "Sand logo cap", color: "Sand" },
    ],
    fabric: "100% cotton twill, washed. Brass adjuster.",
    fit: "One size, adjustable. Low crown, curved brim.",
    newArrival: true,
    tags: ["cap", "hat", "accessory"],
    releasedAt: "2026-11-12",
  },
  {
    id: "p23",
    slug: "merino-rib-scarf",
    name: "Merino Rib Scarf",
    subtitle: "Fine merino wool scarf",
    description:
      "A long, fine-gauge merino scarf in a deep rib, finished with hand-knotted fringing. Warm without the weight.",
    story:
      "Knitted from the same merino as our polos, so it sits softly against the neck. Long enough to loop twice.",
    price: 1890,
    category: "accessories",
    collections: ["winter-26"],
    colors: [
      { name: "Oat", hex: "#C8B9A0" },
      { name: "Charcoal", hex: "#44433F" },
    ],
    sizes: ["OS"],
    images: [
      { src: image("1578681994506-b8f463449011"), alt: "Oat merino rib scarf", color: "Oat" },
      { src: image("1434389677669-e08b4cac3105"), alt: "Charcoal merino rib scarf", color: "Charcoal" },
    ],
    fabric: "100% extra-fine merino wool.",
    fit: "One size. 180cm × 30cm.",
    tags: ["scarf", "merino", "winter"],
    releasedAt: "2026-10-18",
  },
  {
    id: "p24",
    slug: "signature-chain",
    name: "Signature Chain",
    subtitle: "Sterling silver curb chain",
    description:
      "A substantial curb chain in recycled sterling silver, finished with a custom clasp. Wear it alone or layered.",
    story:
      "Made in a family-run workshop in Jaipur. The links are hand-soldered and tumbled for a soft, brushed shine.",
    price: 2290,
    category: "accessories",
    collections: ["statement"],
    colors: [
      { name: "Silver", hex: "#C0C0BC" },
      { name: "Gold", hex: "#B89B63" },
    ],
    sizes: ["OS"],
    images: [
      { src: image("1611652022419-a9419f74343d"), alt: "Silver signature chain", color: "Silver" },
      { src: image("1599643478518-a784e5dc4c8f"), alt: "Gold signature chain", color: "Gold" },
      { src: image("1523779917675-b6ed3a42a561"), alt: "Chain link detail" },
    ],
    fabric: "Recycled 925 sterling silver. Optional 18k gold vermeil.",
    fit: "One size. 50cm with a 5cm extender.",
    care: "Remove before swimming or showering. Polish with the enclosed cloth.",
    tags: ["jewellery", "chain", "silver"],
    releasedAt: "2026-09-08",
  },
];

export const products: Product[] = drafts.map(build);

/* -------------------------------------------------------------------------- */
/*  Query helpers                                                             */
/* -------------------------------------------------------------------------- */

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function productsInCollection(slug: string): Product[] {
  return products.filter((product) => product.collections.includes(slug));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === product.category) score += 3;
      score += candidate.collections.filter((c) => product.collections.includes(c)).length;
      score += candidate.tags.filter((t) => product.tags.includes(t)).length;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getVariant(product: Product, color: string, size: Size) {
  return product.variants.find(
    (variant) => variant.color === color && variant.size === size,
  );
}

export function getStock(product: Product, color: string, size: Size): number {
  return getVariant(product, color, size)?.stock ?? 0;
}

export function colorInStock(product: Product, color: string): boolean {
  return product.variants.some(
    (variant) => variant.color === color && variant.stock > 0,
  );
}

export function productInStock(product: Product): boolean {
  return product.variants.some((variant) => variant.stock > 0);
}

export function productImagesForColor(
  product: Product,
  color?: string,
): ProductImage[] {
  if (!color) return product.images;
  const matched = product.images.filter((img) => img.color === color);
  const rest = product.images.filter((img) => img.color !== color);
  return [...matched, ...rest];
}

export function productMainImage(product: Product, color?: string): string {
  if (color) {
    const match = product.images.find((img) => img.color === color);
    if (match) return match.src;
  }
  return product.images[0]?.src ?? "";
}

export function discountPercent(product: Product): number | null {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) {
    return null;
  }
  return Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100,
  );
}

export function getSizesInStock(product: Product, color: string): Size[] {
  return product.sizes.filter((size) => getStock(product, color, size) > 0);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/);
  return products
    .map((product) => {
      const haystack = [
        product.name,
        product.subtitle,
        product.description,
        product.category,
        ...product.collections,
        ...product.colors.map((c) => c.name),
        ...product.tags,
      ]
        .join(" ")
        .toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (!haystack.includes(token)) return { product, score: -1 };
        if (product.name.toLowerCase().includes(token)) score += 5;
        if (product.tags.some((tag) => tag.includes(token))) score += 2;
        score += 1;
      }
      return { product, score };
    })
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.product);
}

export interface ProductFilters {
  categories?: string[];
  sizes?: string[];
  colors?: string[];
  collections?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
}

export function filterProducts(
  list: Product[],
  filters: ProductFilters,
): Product[] {
  return list.filter((product) => {
    if (
      filters.categories?.length &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }
    if (
      filters.collections?.length &&
      !product.collections.some((c) => filters.collections?.includes(c))
    ) {
      return false;
    }
    if (filters.sizes?.length) {
      const available = new Set(
        product.variants
          .filter((variant) => variant.stock > 0)
          .map((variant) => variant.size),
      );
      if (!filters.sizes.some((size) => available.has(size as Size))) {
        return false;
      }
    }
    if (filters.colors?.length) {
      if (!product.colors.some((color) => filters.colors?.includes(color.name))) {
        return false;
      }
    }
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;
    if (filters.inStockOnly && !productInStock(product)) return false;
    return true;
  });
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case "newest":
      return copy.sort(
        (a, b) => new Date(b.releasedAt).getTime() - new Date(a.releasedAt).getTime(),
      );
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "best-selling":
      return copy.sort((a, b) => {
        if (a.bestseller !== b.bestseller) return a.bestseller ? -1 : 1;
        return b.reviewCount - a.reviewCount;
      });
    case "featured":
    default:
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.reviewCount - a.reviewCount;
      });
  }
}

export function getFeatured(limit = 8): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return sortProducts(
    products.filter((p) => p.newArrival),
    "newest",
  ).slice(0, limit);
}

export function getBestsellers(limit = 4): Product[] {
  return products.filter((p) => p.bestseller).slice(0, limit);
}

export const priceBounds = {
  min: Math.floor(Math.min(...products.map((p) => p.price)) / 100) * 100,
  max: Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000,
};

export const allColors = Array.from(
  new Map(
    products.flatMap((product) =>
      product.colors.map((color) => [color.name, color] as const),
    ),
  ).values(),
).sort((a, b) => a.name.localeCompare(b.name));

export const allSizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL", "OS"];
