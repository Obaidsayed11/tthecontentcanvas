/**
 * Insights (blog). Articles are plain data so they render on the server and stay crawlable.
 * Only publish genuinely useful articles — thin posts hurt more than they help.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string; // ISO date
  readingTime: string;
  body: Block[];
  relatedService?: string;
};

export const articles: Article[] = [
  {
    slug: "carousel-or-reel",
    title: "Carousel or reel? How to choose the right format for the idea",
    description:
      "Carousels and reels do different jobs. A practical guide to matching your Instagram format to the idea you want to get across.",
    category: "Content",
    published: "2026-11-20",
    readingTime: "4 min read",
    relatedService: "content-creation",
    body: [
      { type: "p", text: "Every week someone asks us whether they should be making more reels or more carousels. It's the wrong question. Formats aren't a strategy — they're containers. The better question is: what is this idea, and which container carries it best?" },
      { type: "h2", text: "What carousels are good at" },
      { type: "p", text: "Carousels reward attention. Someone who swipes has chosen to spend time with you, slide by slide. That makes them ideal for ideas with structure — a process, a before-and-after, a list that builds, an explainer that needs a few steps to land." },
      { type: "ul", items: ["Teaching something people will want to come back to", "Breaking a complicated topic into simple steps", "Telling a story with a reveal at the end", "Content you'd like people to save or send to a friend"] },
      { type: "p", text: "The craft is in the first slide. It needs to make a promise the rest of the carousel keeps — a question, a bold claim, or a visual that only makes sense once you swipe." },
      { type: "h2", text: "What reels are good at" },
      { type: "p", text: "Reels reward energy and personality. They're how new people discover you, and they're best when the idea is felt rather than explained: a moment, a reaction, a transformation, a face talking straight to camera." },
      { type: "ul", items: ["Showing a product or process in motion", "Behind-the-scenes and the people behind the brand", "Quick, opinionated takes with a strong hook", "Moments that would lose their impact as still images"] },
      { type: "p", text: "The craft is in the first three seconds. If the opening frame doesn't give someone a reason to stay, the rest of the reel doesn't get a chance." },
      { type: "h2", text: "A simple test" },
      { type: "quote", text: "If the idea needs to be read, make it a carousel. If it needs to be seen or heard, make it a reel." },
      { type: "p", text: "Many good ideas can live in both formats — a carousel that teaches, and a reel that teases it. That's not repetition; it's meeting different people where they are. What matters is that each version is designed for its format, rather than one being a resized copy of the other." },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Look back at your last ten posts and ask which ones were the right container for their idea. You'll usually find one or two that would have worked better the other way round. That's your first adjustment — and it costs nothing but a little more thought before you design." },
    ],
  },
  {
    slug: "what-a-content-calendar-needs",
    title: "What a content calendar actually needs (and what it doesn't)",
    description:
      "A content calendar isn't a list of dates. Here's what a useful one includes, so your social media stays consistent without becoming a chore.",
    category: "Strategy",
    published: "2026-10-28",
    readingTime: "5 min read",
    relatedService: "social-media-management",
    body: [
      { type: "p", text: "Most content calendars fail quietly. They start as an ambitious spreadsheet, get filled in for two weeks, and then the gaps appear. The problem usually isn't discipline. It's that the calendar was built to record posts instead of helping you decide what to post." },
      { type: "h2", text: "Start with pillars, not dates" },
      { type: "p", text: "Before a single date goes in, decide on three to five content pillars — the recurring themes your brand talks about. A bakery might have the craft, the people, the seasons and the customers. Pillars stop you starting from a blank page every week, and they keep your feed balanced." },
      { type: "h2", text: "The columns that matter" },
      { type: "ul", items: ["Date and platform", "Pillar — which theme this post belongs to", "The idea in one sentence", "Format — carousel, reel, post or story", "The hook — the first line or first frame", "Status — idea, in design, for approval, scheduled", "Goal — what this post should make someone think or do"] },
      { type: "p", text: "The two columns people skip are the idea and the hook — and they're the two that decide whether a post works. If you can't write the idea in one sentence, it isn't ready to design." },
      { type: "h2", text: "What you can leave out" },
      { type: "p", text: "You don't need a separate tab for every platform, colour-coding for every mood, or a post for every single day. A calendar that's realistic about your capacity beats an ambitious one that's abandoned by the third week." },
      { type: "quote", text: "Consistency isn't posting every day. It's posting at a rhythm your audience can rely on — and you can keep up." },
      { type: "h2", text: "Leave room for the moment" },
      { type: "p", text: "Plan around eighty percent of the month and leave the rest open. Things happen — a launch moves, a trend fits your brand, a customer sends something worth sharing. A calendar should give you structure, not stop you from reacting." },
      { type: "h2", text: "Review, then repeat" },
      { type: "p", text: "At the end of each month, look at which pillars and formats your audience responded to and let that shape the next calendar. That small loop is what turns a posting schedule into a strategy." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
