export interface JournalEntry {
  slug: string;
  title: string;
  category: "Craft" | "People" | "Style" | "Studio";
  excerpt: string;
  date: string;
  readTime: string;
  imageId: string;
  imageAlt: string;
  intro: string;
  paragraphs: string[];
  pullQuote: string;
  credits?: string;
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "the-weight-of-a-tee",
    title: "The weight of a tee",
    category: "Craft",
    excerpt:
      "Why 240 GSM changes the way a t-shirt falls — and why we spent nine months getting it right.",
    date: "2026-11-20",
    readTime: "4 min read",
    imageId: "1521572163474-6864f9cf17ab",
    imageAlt: "Close detail of a heavyweight cotton tee",
    intro:
      "A t-shirt is the simplest thing we make and the hardest thing to get right. The difference between a tee you keep and one you forget is rarely the print. It is the yarn, the weight and the way the fabric behaves after the tenth wash.",
    paragraphs: [
      "Our Foundation Tee began with a number: 240. That number is grams per square metre, a measure of fabric weight. Most everyday tees sit somewhere between 140 and 180 GSM. At 240, the jersey has enough body to hang cleanly from the shoulder without clinging, and enough density to soften rather than collapse over time.",
      "Weight alone is not the answer. A heavy tee knit too loosely feels stiff and hot. We worked with a mill in Ludhiana on a compact-spun combed cotton that keeps the surface smooth while allowing the fabric to breathe. The yarn is pre-shrunk before cutting, then the finished tee is enzyme washed to relax the hand.",
      "The collar took the longest. A ribbed collar that loses its shape turns a good tee into an old one overnight. We tested four rib structures and two seam constructions across fifty wash cycles. The final collar has a slightly higher rib count and a reinforced seam so it sits flat, wash after wash.",
      "The fit is deliberately boxy: a dropped shoulder, a straight body, and a hem that sits just below the waistband. It is designed to be worn alone in summer and layered under an overshirt when the city cools down. Nothing about it is loud. Everything about it is considered.",
    ],
    pullQuote:
      "A good tee is not the one that looks best on the hanger. It is the one that still looks right after a year of ordinary mornings.",
    credits: "Words — Kairo Studio. Photography — Unsplash.",
  },
  {
    slug: "notes-from-the-mill",
    title: "Notes from the mill",
    category: "People",
    excerpt:
      "Three days in Ahmedabad with the family that has woven our denim since our first collection.",
    date: "2026-10-14",
    readTime: "6 min read",
    imageId: "1441986300917-64674bd600d8",
    imageAlt: "Inside a textile mill with rolls of fabric",
    intro:
      "The best conversations about clothing happen far from the shop floor. We spent three days in Ahmedabad with the family-run mill that weaves the denim for our 90s Relaxed Jean — drinking too much chai and learning how little we knew about indigo.",
    paragraphs: [
      "The mill sits at the end of a narrow lane, behind a gate that looks like it belongs to a much smaller operation. Inside, the noise arrives before the light does: looms moving in a rhythm that feels almost organic. The air smells of cotton dust and machine oil.",
      "Our denim is a 13.5 oz cotton, woven on shuttle looms that run slower than modern equipment. The slower pace produces a tighter, more irregular cloth with a visible slub. It is less efficient and more expensive. It also fades in a way that flat, high-speed denim never does.",
      "The family has been weaving for three generations. The grandfather still walks the floor every morning, touching the fabric as it comes off the loom. He explained that indigo is not a colour so much as a process: the yarn is dipped repeatedly, oxidised between dips, and the shade deepens with each pass. A dark indigo might take eight dips. A mid-wash, four.",
      "We talked about water. Denim is a thirsty fabric, and the industry has a long way to go. This mill recovers and reuses a significant share of its process water, and our jeans are finished with an ozone wash rather than pumice stones. It is not a perfect system. It is a better one, and we would rather improve inside the supply chain than pretend the problem lives somewhere else.",
      "Before we left, we were given a length of raw selvedge as a gift. It is still on the studio wall — a reminder that every piece has a place, a person and a set of hands behind it.",
    ],
    pullQuote:
      "The slower the loom, the more the cloth has to say. You can feel the difference in the first wear.",
    credits: "Words — Kairo Studio. Photography — Unsplash.",
  },
  {
    slug: "a-winter-uniform",
    title: "A winter uniform",
    category: "Style",
    excerpt:
      "Four pieces, endless combinations. How we build a cold-weather wardrobe that actually gets worn.",
    date: "2026-09-30",
    readTime: "3 min read",
    imageId: "1473966968600-fa801b869a1a",
    imageAlt: "Model in a long camel coat on a city street",
    intro:
      "Winter dressing is often treated as a problem of addition. More layers, more colour, more reasons to buy something new. We prefer to start with subtraction: four pieces that work together, then a fifth only if it earns its place.",
    paragraphs: [
      "The base is a fine-gauge merino polo or a heavyweight tee, depending on how cold the day actually is. Merino regulates temperature without bulk, and it can be worn two or three times between washes. A good base layer is the difference between a coat that feels elegant and one that feels like a costume.",
      "Next comes a knit with some texture — a brushed cotton crew or a chunky rib cardigan. Texture matters more than pattern in a small wardrobe. It gives the eye something to hold onto without introducing another colour to coordinate.",
      "The third piece is a trouser with a clean line: a double-pleated wool blend or a rigid 90s denim. Both hold their shape through a long day and both look better with wear. Avoid anything that needs to be babied. Winter already asks enough of you.",
      "The outer layer is where we spend the most. A double-faced wool overcoat or a matte technical bomber will carry the whole outfit, so it should be chosen slowly. Neutral, textured and slightly oversized is a reliable formula. If you can close it over a knit without pulling, you have the right size.",
      "Four pieces. A dozen combinations. The point is not to own less for its own sake, but to make the morning decision easier and the clothes more familiar. A uniform, properly built, is not a limitation. It is a shortcut to feeling like yourself.",
    ],
    pullQuote:
      "A winter wardrobe should feel like a small vocabulary you know well — not a dictionary you have to consult.",
    credits: "Words — Kairo Studio. Photography — Unsplash.",
  },
];

export function getJournalEntry(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}
