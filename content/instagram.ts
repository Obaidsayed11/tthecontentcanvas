/**
 * Real posts from @_thecontentcanvas_. Images live in /public/instagram/ (downloaded from the
 * studio's own Instagram). Captions are short excerpts of the studio's own captions.
 *
 * To add a post: save the image to /public/instagram/<name>.jpg, add an entry here with its real
 * pixel size, and link to the post's Instagram URL.
 */
export type IgFormat = "Post" | "Carousel" | "Reel";

export type IgPost = {
  key: string;
  url: string;
  format: IgFormat;
  /** e.g. "Post · 4:5" */
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  date: string; // ISO
};

const ig = (path: string) => `https://www.instagram.com/_thecontentcanvas_/${path}/`;

export const igPosts: IgPost[] = [
  {
    key: "better-content",
    url: ig("p/DdlXzQhtDFj"),
    format: "Post",
    label: "Post · 4:5",
    src: "/instagram/better-content.jpg",
    width: 1440,
    height: 1800,
    alt: "“Your Brand Deserves Better Content.” — a warm, editorial service post with laptop and phone mock-ups on a mood-board desk",
    caption: "Your brand has a story. Let’s make it unforgettable.",
    date: "2026-09-22",
  },
  {
    key: "mood-board",
    url: ig("p/Dgh3krqjXeQ"),
    format: "Carousel",
    label: "Carousel · brand mood board",
    src: "/instagram/mood-board.jpg",
    width: 1600,
    height: 900,
    alt: "Brand mood board with a terracotta logo concept, packaging, textures and an earthy colour palette",
    caption: "A beautiful brand is never created by chance; it’s created with vision.",
    date: "2026-12-04",
  },
  {
    key: "travel-india",
    url: ig("p/DfkLAc-Ddks"),
    format: "Carousel",
    label: "Carousel · travel",
    src: "/instagram/travel-india.jpg",
    width: 1080,
    height: 1350,
    alt: "Travel carousel cover: the pink façade of a historic Indian palace with the title “India — Culture, Colors & Timeless Wonders”",
    caption: "Every destination has a story, and every brand deserves a creative way to tell it.",
    date: "2026-11-10",
  },
  {
    key: "product-reel",
    url: ig("reel/DgaOBq8BXHj"),
    format: "Reel",
    label: "Reel · product promotion",
    src: "/instagram/product-reel.jpg",
    width: 640,
    height: 640,
    alt: "Product reel frame: hands holding a new phone beside white tulips",
    caption: "Making brands stand out, one creative reel at a time.",
    date: "2026-12-01",
  },
  {
    key: "ivf-carousel",
    url: ig("p/Dgu4gr-DW8P"),
    format: "Carousel",
    label: "Carousel · healthcare education",
    src: "/instagram/ivf-carousel.jpg",
    width: 1080,
    height: 1350,
    alt: "Healthcare carousel “Navigating Your Fertility Journey — 5 IVF myths you need to stop believing”",
    caption: "Simplifying a complicated journey, one slide at a time.",
    date: "2026-12-09",
  },
  {
    key: "coffee-reel",
    url: ig("reel/DfCe85uBtEF"),
    format: "Reel",
    label: "Reel · 9:16",
    src: "/instagram/coffee-reel.jpg",
    width: 360,
    height: 640,
    alt: "Reel frame: a layered iced coffee by a café window with white orchids",
    caption: "Great content isn’t just about looking good — it’s about making an impact.",
    date: "2026-10-28",
  },
  {
    key: "travel-cafe",
    url: ig("p/DfuVL_Wjc1b"),
    format: "Carousel",
    label: "Carousel · panoramic swipe",
    src: "/instagram/travel-cafe.jpg",
    width: 1600,
    height: 829,
    alt: "Seamless panoramic carousel of a Parisian street café with fur-draped chairs and lifestyle portraits",
    caption: "Destination carousels designed to be swiped end to end.",
    date: "2026-11-14",
  },
  {
    key: "animation-reel",
    url: ig("reel/DgX0NB0vx7d"),
    format: "Reel",
    label: "Reel · animation",
    src: "/instagram/animation-reel.jpg",
    width: 640,
    height: 360,
    alt: "Animated reel frame: a cheerful cartoon bunny waving in a sunny meadow",
    caption: "From imagination to animation — stories brought to life.",
    date: "2026-11-30",
  },
  {
    key: "creative-web",
    url: ig("p/DgfQlOwjfaR"),
    format: "Carousel",
    label: "Carousel · culture",
    src: "/instagram/creative-web.jpg",
    width: 1366,
    height: 768,
    alt: "Retro desktop-style post: a motion-blurred portrait surrounded by “Culture.jpg” icons and the hashtag #growwiththecontentcanvas",
    caption: "Ideas deserve to be seen, stories deserve to be told.",
    date: "2026-12-03",
  },
  {
    key: "interior-reel",
    url: ig("reel/DfuYAYNhhZ3"),
    format: "Reel",
    label: "Reel · interiors",
    src: "/instagram/interior-reel.jpg",
    width: 360,
    height: 640,
    alt: "Interior reel frame: a calm living room with a linen sofa, plants and a coffee table",
    caption: "Turning creative ideas into beautiful digital experiences.",
    date: "2026-11-14",
  },
  {
    key: "welcome",
    url: ig("p/DdlY2n3Ng11"),
    format: "Post",
    label: "Post · 1:1",
    src: "/instagram/welcome.jpg",
    width: 1440,
    height: 1440,
    alt: "The Content Canvas wordmark on ivory with the line “Content > Strategy > Growth”",
    caption: "Ideas are everywhere. Good content gives them a direction.",
    date: "2026-09-22",
  },
  {
    key: "brand-reel",
    url: ig("reel/Df9vmFYBiaR"),
    format: "Reel",
    label: "Reel · brand film",
    src: "/instagram/brand-reel.jpg",
    width: 361,
    height: 640,
    alt: "Reel end card: the TC monogram on black with #growwiththecontentcanvas",
    caption: "Every brand deserves content that stands out.",
    date: "2026-11-20",
  },
];

export const getIgPost = (key: string) => {
  const p = igPosts.find((x) => x.key === key);
  if (!p) throw new Error(`Unknown Instagram post: ${key}`);
  return p;
};
