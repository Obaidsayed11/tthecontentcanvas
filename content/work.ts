/**
 * Portfolio. Two kinds of entry:
 *  - status "published": real work, built from posts published on @_thecontentcanvas_. Indexed.
 *  - status "placeholder": a reserved slot with a designed placeholder. NOT indexed and kept out
 *    of the sitemap until real client work, visuals and copy are added.
 *
 * To publish a client project: fill in the fields, drop visuals in /public/projects/<slug>/,
 * set `cover` (and optionally `gallery`) and switch status to "published".
 * Never add results you can't evidence — `results` is optional for a reason.
 */
export type PosterVariant = "quote" | "carousel" | "reel" | "campaign" | "ad" | "browser" | "app";
export type Tone = "terracotta" | "mustard" | "charcoal" | "sage" | "parchment" | "brick";

export type Project = {
  slug: string;
  status: "published" | "placeholder";
  title: string;
  client: string;
  category: string;
  year?: string;
  summary: string;
  services: string[];
  /** Wrap a word in *asterisks* to highlight it. */
  poster: { variant: PosterVariant; tone: Tone; headline: string; sub?: string };
  /** Optional real image: { src: "/projects/slug/cover.jpg", alt, width, height } */
  cover?: { src: string; alt: string; width: number; height: number };
  gallery?: { src: string; alt: string; width: number; height: number }[];
  /** Real Instagram posts (keys from content/instagram.ts) laid out as prints on the project frame. */
  prints?: string[];
  /** Link to the work on Instagram. */
  instagramUrl?: string;
  challenge?: string;
  idea?: string;
  execution?: string[];
  /** Only real, verifiable outcomes. */
  results?: { label: string; value: string }[];
};

export const workCategories = [
  "Social media design",
  "Instagram carousels",
  "Reels",
  "Branding",
  "Meta Ads creatives",
  "Website development",
  "Digital products",
] as const;

export const projects: Project[] = [
  {
    slug: "the-content-canvas-feed",
    status: "published",
    title: "Launching our own canvas",
    client: "The Content Canvas — in-house",
    category: "Social media design",
    year: "2026",
    summary:
      "The launch of our own Instagram: a calm, editorial feed in ivory, cocoa and soft neutrals that introduces the studio and sets the tone for everything we make.",
    services: ["Brand voice", "Art direction", "Post design", "Reels", "Copywriting"],
    poster: { variant: "quote", tone: "terracotta", headline: "Your brand has a *story*.", sub: "Content > Strategy > Growth" },
    prints: ["better-content", "welcome", "creative-web", "brand-reel"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/",
    challenge:
      "A new studio has no portfolio to hide behind. Our own feed had to do the convincing: show the taste, the range and the thinking before anyone ever reads a proposal.",
    idea:
      "Ideas are everywhere; good content gives them a direction. A feed that feels like a mood board come to life — warm photography, editorial type and one consistent signature: #growwiththecontentcanvas.",
    execution: [
      "A wordmark-led welcome post and a services post — “Your Brand Deserves Better Content” — styled as a creative desk flat-lay.",
      "A recurring hashtag pill and the Content > Strategy > Growth line as the sign-off on every piece.",
      "A mix of formats from day one: single posts, panoramic carousels, retro desktop-style culture posts and short brand reels.",
    ],
  },
  {
    slug: "travel-destination-carousels",
    status: "published",
    title: "Travel destination carousels",
    client: "Studio showcase",
    category: "Instagram carousels",
    year: "2026",
    summary:
      "Destination carousels that feel like flipping through a travel magazine — from the colours of India to a seamless, swipe-through Parisian street.",
    services: ["Carousel design", "Photo curation", "Typography", "Captions"],
    poster: { variant: "carousel", tone: "mustard", headline: "Every destination has a *story*.", sub: "1/6" },
    prints: ["travel-india", "travel-cafe"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/p/DfkLAc-Ddks/",
    challenge:
      "Travel content is the most crowded corner of Instagram. Beautiful photos alone don’t earn a swipe any more.",
    idea:
      "Treat each carousel like a magazine feature: a cover that names the story, and slides that flow into one another so the swipe itself becomes the experience.",
    execution: [
      "A cover system with a serif headline and a short tagline — “Culture, Colors & Timeless Wonders”.",
      "A panoramic layout where one image runs across several slides, rewarding every swipe.",
      "Monogram and hashtag placement that keeps the studio signature consistent without shouting.",
    ],
  },
  {
    slug: "product-and-lifestyle-reels",
    status: "published",
    title: "Product & lifestyle reels",
    client: "Studio showcase",
    category: "Reels",
    year: "2026",
    summary:
      "Short-form reels for products, interiors and cafés — aesthetic visuals and unboxing-style moments that give a product the spotlight.",
    services: ["Reel concepts", "Shot planning", "Editing", "Captions"],
    poster: { variant: "reel", tone: "charcoal", headline: "3 seconds. Make them *count*.", sub: "Reel" },
    prints: ["product-reel", "interior-reel", "coffee-reel"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/reel/DgaOBq8BXHj/",
    challenge:
      "A product can be great and still be scrolled past. Reels have a second or two to make someone stop.",
    idea:
      "Let the product live in a mood. Soft light, real surfaces and calm pacing that feel like a moment, not an advert.",
    execution: [
      "Product promotion and unboxing-style sequences built around the first frame.",
      "Interior and café reels that sell an atmosphere as much as an object.",
      "Captions written to turn a view into a DM.",
    ],
  },
  {
    slug: "brand-mood-boards",
    status: "published",
    title: "Brand mood boards & visual identity",
    client: "Studio showcase",
    category: "Branding",
    year: "2026",
    summary:
      "Mood boards, colour palettes and logo concepts that give a brand a personality before a single post goes out — shared as a carousel on our feed.",
    services: ["Mood boards", "Colour palette", "Logo concepts", "Visual identity"],
    poster: { variant: "campaign", tone: "sage", headline: "A *bigger* story.", sub: "Brand mood board" },
    prints: ["mood-board"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/p/Dgh3krqjXeQ/",
    challenge:
      "Most brands start posting before they know how they want to look. The result is a feed that feels like ten different businesses.",
    idea:
      "Start with the feeling, not the logo. Collect textures, objects, type and colour into one board, then design the identity out of it.",
    execution: [
      "An earthy palette of terracotta, clay, sand and stone, presented as swatches the whole team can use.",
      "A logo concept, packaging and product touchpoints styled together so the identity can be judged in context.",
      "Notes on mood, texture and type that turn into a brief for every future post.",
    ],
  },
  {
    slug: "healthcare-education-carousel",
    status: "published",
    title: "Making IVF easier to understand",
    client: "Healthcare · fertility education",
    category: "Instagram carousels",
    year: "2026",
    summary:
      "An educational carousel series that explains the IVF journey in plain language — myths, stages and the questions people are afraid to ask.",
    services: ["Content strategy", "Carousel design", "Copywriting"],
    poster: { variant: "carousel", tone: "sage", headline: "5 myths to stop *believing*.", sub: "1/7" },
    prints: ["ivf-carousel"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/p/Dgu4gr-DW8P/",
    challenge:
      "Fertility treatment is complex and emotional. Clinical language and dense slides push people away exactly when they need clarity.",
    idea:
      "Separate facts from misconceptions, one slide at a time — calm colours, a clear hook and a warm, reassuring voice.",
    execution: [
      "A myth-busting cover that names the fear: “5 IVF myths you need to stop believing.”",
      "Step-by-step slides on what happens during one IVF cycle, from stimulation to embryo transfer.",
      "A closing question that invites the audience to choose the next topic.",
    ],
  },
  {
    slug: "animated-storytelling",
    status: "published",
    title: "From imagination to animation",
    client: "Studio showcase",
    category: "Reels",
    year: "2026",
    summary:
      "Animated reels that turn ideas into characters and stories — for children’s stories as easily as for business promotions.",
    services: ["Storytelling", "Character animation", "Reel editing"],
    poster: { variant: "reel", tone: "mustard", headline: "Let’s make it *magical*.", sub: "Animation" },
    prints: ["animation-reel"],
    instagramUrl: "https://www.instagram.com/_thecontentcanvas_/reel/DgX0NB0vx7d/",
    challenge: "Some ideas are hard to film — and some audiences respond to a character long before they respond to a pitch.",
    idea: "Give the idea a face. A bright, friendly character and a simple story that carries the message for you.",
    execution: [
      "Character-led scenes with a bright, storybook palette.",
      "Short, loopable sequences made for the reel format.",
      "Storytelling that works for children’s content and brand promotion alike.",
    ],
  },
  {
    slug: "the-content-canvas-website",
    status: "published",
    title: "A website that behaves like a canvas",
    client: "The Content Canvas — in-house",
    category: "Website development",
    year: "2026",
    summary:
      "Our own studio website: an editorial, motion-led experience that carries the Instagram identity onto the web — built in Next.js with SEO and performance foundations from day one.",
    services: ["Art direction", "UI/UX", "Motion design", "Next.js development", "Technical SEO"],
    poster: { variant: "browser", tone: "charcoal", headline: "Every brand has a *story*.", sub: "thecontentcanvas" },
    challenge:
      "Translate a recognisable Instagram look — paper, cutouts, doodles, highlighted words — into a website that feels premium rather than like a giant post.",
    idea:
      "A living canvas: pieces of the brand compose themselves as you arrive, and every section is laid out like a spread in a magazine.",
    execution: [
      "A design system of paper tones, three pigments and four typefaces with clear roles.",
      "GSAP and ScrollTrigger choreography with smooth scrolling, respecting reduced-motion preferences.",
      "Server-rendered pages with structured data, sitemaps, canonical URLs and generated social images.",
    ],
  },
  {
    slug: "meta-ads-creatives",
    status: "placeholder",
    title: "Meta Ads creatives",
    client: "Client name — to be added",
    category: "Meta Ads creatives",
    summary: "Reserved for an advertising project: creative angles, formats and what the testing taught us.",
    services: ["Ad creatives", "Audience targeting", "Campaign management"],
    poster: { variant: "ad", tone: "brick", headline: "Made to be *clicked*.", sub: "Sponsored" },
  },
  {
    slug: "digital-product",
    status: "placeholder",
    title: "Digital product",
    client: "Client name — to be added",
    category: "Digital products",
    summary: "Reserved for a software or web-app project: the problem, the product and the interface.",
    services: ["Product UI/UX", "Web application", "Automation"],
    poster: { variant: "app", tone: "parchment", headline: "Less *busywork*.", sub: "Dashboard" },
  },
];

export const publishedProjects = projects.filter((p) => p.status === "published");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
