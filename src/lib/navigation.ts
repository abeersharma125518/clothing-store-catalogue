export const primaryNav = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "About", href: "/about" },
];

export const footerLinks = {
  shop: [
    { label: "All Pieces", href: "/shop" },
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Collections", href: "/collections" },
    { label: "Oversized", href: "/collections/oversized" },
    { label: "Accessories", href: "/shop?category=accessories" },
  ],
  help: [
    { label: "Contact", href: "/contact" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "FAQs", href: "/faqs" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Our Story", href: "/about#story" },
    { label: "Journal", href: "/journal" },
    { label: "Instagram", href: "https://instagram.com", external: true },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/returns#refunds" },
  ],
};

export const trendingSearches = [
  "Oversized tees",
  "Linen shirts",
  "Wide-leg trousers",
  "Winter layers",
  "Denim",
  "Knitwear",
];

export const servicePoints = [
  {
    title: "Complimentary shipping",
    body: "On all orders over ₹2,499, delivered anywhere in India.",
    icon: "truck" as const,
  },
  {
    title: "Easy 14-day returns",
    body: "Changed your mind? Send it back — no questions, no fuss.",
    icon: "return" as const,
  },
  {
    title: "Small-run production",
    body: "Made in limited batches with mills and makers we know by name.",
    icon: "craft" as const,
  },
];

export const sizeChart = {
  tops: [
    { size: "XS", chest: "34–36", waist: "28–30", length: "27" },
    { size: "S", chest: "36–38", waist: "30–32", length: "28" },
    { size: "M", chest: "38–40", waist: "32–34", length: "29" },
    { size: "L", chest: "40–43", waist: "34–37", length: "30" },
    { size: "XL", chest: "43–46", waist: "37–40", length: "31" },
    { size: "XXL", chest: "46–49", waist: "40–43", length: "32" },
  ],
  bottoms: [
    { size: "XS", waist: "28–30", hip: "35–37", inseam: "30" },
    { size: "S", waist: "30–32", hip: "37–39", inseam: "30.5" },
    { size: "M", waist: "32–34", hip: "39–41", inseam: "31" },
    { size: "L", waist: "34–37", hip: "41–44", inseam: "31.5" },
    { size: "XL", waist: "37–40", hip: "44–47", inseam: "32" },
    { size: "XXL", waist: "40–43", hip: "47–50", inseam: "32.5" },
  ],
};

export const faqs = [
  {
    q: "How do your sizes run?",
    a: "Our tops are cut relaxed and our bottoms true to size. For a closer fit on oversized styles, size down. Every product page has a size guide with flat measurements, and our team is happy to advise at studio@kairo.in.",
  },
  {
    q: "Where are your pieces made?",
    a: "We work with a small set of mills and tailoring units across India — in Ludhiana, Ahmedabad, Jaipur and Mumbai. Every partner is visited in person and paid above the regional living wage.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 3–5 business days. Express delivery takes 1–2 business days and is available at checkout for ₹199. Orders placed before 2pm are dispatched the same day.",
  },
  {
    q: "What is your returns policy?",
    a: "Unworn pieces with tags attached can be returned within 14 days of delivery. We offer a full refund to the original payment method or store credit. Return shipping is complimentary on the first return per order.",
  },
  {
    q: "Do you ship internationally?",
    a: "Not yet. We currently ship across India only. International shipping is in the works — join the newsletter to hear when it launches.",
  },
  {
    q: "How should I care for my pieces?",
    a: "Wash cold, inside out, with like colours. Line dry in the shade. Knitwear should be folded, never hung. Specific care instructions are printed on every garment label and listed on each product page.",
  },
  {
    q: "Are your materials responsibly sourced?",
    a: "All our cotton is organic or BCI-certified, and our merino is mulesing-free. We use recycled nylon and polyester in outerwear where performance demands it. Our packaging is plastic-free.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "If your order hasn't been dispatched, email us at studio@kairo.in with your order number and we'll do our best. Once dispatched, the order can be returned under our standard policy.",
  },
];

export const journalEntries = [
  {
    slug: "the-weight-of-a-tee",
    title: "The weight of a tee",
    category: "Craft",
    excerpt:
      "Why 240 GSM changes the way a t-shirt falls — and why we spent nine months getting it right.",
    image: "1521572163474-6864f9cf17ab",
    date: "2026-11-20",
    readTime: "4 min read",
  },
  {
    slug: "notes-from-the-mill",
    title: "Notes from the mill",
    category: "People",
    excerpt:
      "Three days in Ahmedabad with the family that has woven our denim since our first collection.",
    image: "1441986300917-64674bd600d8",
    date: "2026-10-14",
    readTime: "6 min read",
  },
  {
    slug: "a-winter-uniform",
    title: "A winter uniform",
    category: "Style",
    excerpt:
      "Four pieces, endless combinations. How we build a cold-weather wardrobe that actually gets worn.",
    image: "1473966968600-fa801b869a1a",
    date: "2026-09-30",
    readTime: "3 min read",
  },
];
