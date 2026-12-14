/**
 * Service content. Each entry powers a homepage panel AND an indexable /services/[slug] page,
 * so every service carries its own unique copy — no templated filler.
 */
export type ServiceVisual = "social" | "content" | "strategy" | "ads" | "web" | "software";

export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Two-line display version for big type */
  display: [string, string];
  visual: ServiceVisual;
  accent: "terracotta" | "mustard" | "sage" | "charcoal" | "brick" | "parchment";
  kicker: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  includes: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  goodFit: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "social-media-management",
    number: "01",
    title: "Social Media Management",
    display: ["Social Media", "Management"],
    visual: "social",
    accent: "terracotta",
    kicker: "A feed with a point of view, posted on rhythm.",
    summary:
      "We run your Instagram and social channels end to end — strategy, calendars, posts, stories and community — so your brand shows up consistently and sounds like itself every time.",
    metaTitle: "Social Media Management & Instagram Marketing",
    metaDescription:
      "Instagram and social media management from The Content Canvas: strategy, content calendars, post and story design, community management and monthly reviews.",
    intro: [
      "Most brands don't have a content problem. They have a consistency problem. Posts go out when someone remembers, the tone shifts from week to week, and the feed ends up looking like it was made by five different people.",
      "We take the whole thing off your plate. We set the direction, plan the month, design and write every post, manage stories and replies, and review what's working so the next month is sharper than the last.",
    ],
    includes: [
      { title: "Social media strategy", text: "Content pillars, tone of voice, formats and posting rhythm built around your audience, not around trends for their own sake." },
      { title: "Content calendars", text: "A month planned in advance — every post, reel and story mapped to a goal, shared with you for approval before anything goes live." },
      { title: "Instagram post & story design", text: "Single posts, carousels and stories designed in a consistent visual system so your grid reads as one brand." },
      { title: "Community management", text: "Replying to comments and DMs in your voice, flagging leads and keeping conversations warm." },
      { title: "Profile optimisation", text: "Bio, highlights, link-in-bio and grid structure set up so new visitors understand you in a few seconds." },
      { title: "Monthly reviews", text: "A plain-language look at what resonated, what didn't and what we'll change next month." },
    ],
    approach: [
      { title: "Audit", text: "We study your current channels, audience and competitors to find the gap you can own." },
      { title: "System", text: "We build the content pillars, templates and voice guide that keep everything consistent." },
      { title: "Rhythm", text: "We plan, create and publish on a steady monthly cadence, with your approval at each step." },
      { title: "Refine", text: "We review the month and adjust formats, topics and timing based on what your audience responds to." },
    ],
    deliverables: ["Monthly content calendar", "Designed posts, carousels and stories", "Captions and hashtags", "Story and highlight covers", "Community replies", "Monthly review notes"],
    goodFit: ["Brands posting irregularly or without a plan", "Founders who don't have time to run social themselves", "Businesses whose feed doesn't match the quality of what they sell"],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram is our home ground, and we also manage Facebook and other channels where your audience spends time. We'll recommend where to focus rather than spreading you thin." },
      { q: "Do I get to approve content before it's posted?", a: "Yes. You see the full calendar and designs ahead of time. Nothing goes live without your sign-off unless you ask us to post directly." },
      { q: "Can you work with content we shoot ourselves?", a: "Absolutely. We can design around your photos and videos, guide you on what to shoot, or create everything for you." },
    ],
    related: ["content-creation", "brand-strategy", "meta-ads"],
  },
  {
    slug: "content-creation",
    number: "02",
    title: "Content Creation",
    display: ["Content", "Creation"],
    visual: "content",
    accent: "mustard",
    kicker: "Posts people stop for. Carousels people save.",
    summary:
      "Instagram posts, carousels, reels and campaign visuals designed with an editorial eye — content that earns the pause before the scroll.",
    metaTitle: "Instagram Content Creation, Reels & Carousels",
    metaDescription:
      "Content creation services for Instagram and social: carousel design, reels creation, post design and campaign visuals with clear hooks and a consistent brand look.",
    intro: [
      "On a feed, you get about a second to earn attention. A strong hook, a clear idea and design that looks like it belongs to you — that's what makes someone stop, read, and remember.",
      "We create content in formats that work for how people actually use social: carousels that teach and get saved, reels that open with a reason to keep watching, and posts that say one thing well.",
    ],
    includes: [
      { title: "Carousel design", text: "Multi-slide stories and explainers with a strong first slide, clear flow and a reason to swipe to the end." },
      { title: "Reels creation", text: "Concepts, scripts, on-screen text and editing for short vertical video built around the first three seconds." },
      { title: "Instagram post design", text: "Single-image posts, quote posts and announcements designed in your visual language." },
      { title: "Stories", text: "Interactive story sequences — polls, questions, launches and behind-the-scenes — that keep your audience close." },
      { title: "Campaign visuals", text: "Key visuals and content sets for launches, festive campaigns and promotions across formats." },
      { title: "Copywriting", text: "Hooks, captions and on-image copy written to be read, not skimmed past." },
    ],
    approach: [
      { title: "Idea first", text: "Every piece starts with a single clear idea — what should someone think, feel or do after seeing it?" },
      { title: "Hook", text: "We write the opening — the first slide, first line or first frame — before anything else." },
      { title: "Craft", text: "Design, illustration, typography and edit, built in a consistent system for your brand." },
      { title: "Format", text: "Each idea is shaped for its platform and aspect ratio, not resized as an afterthought." },
    ],
    deliverables: ["Carousel sets", "Reels (concept, script and edit)", "Single post designs", "Story sequences", "Campaign key visuals", "Reusable brand templates"],
    goodFit: ["Brands with a social plan but no design or video capacity", "Teams launching a product, collection or campaign", "Businesses that want their content to look premium and consistent"],
    faqs: [
      { q: "Do you shoot video for reels?", a: "We concept, script and edit reels. Depending on the project we can plan and direct shoots, or work with footage you provide." },
      { q: "Can we buy content without full social media management?", a: "Yes. Content creation can be a standalone engagement — a monthly content set or a one-off campaign." },
      { q: "Will the designs match our existing branding?", a: "We design within your brand guidelines. If you don't have them yet, we'll build a simple content system as part of the work." },
    ],
    related: ["social-media-management", "brand-strategy", "meta-ads"],
  },
  {
    slug: "brand-strategy",
    number: "03",
    title: "Brand & Content Strategy",
    display: ["Brand & Content", "Strategy"],
    visual: "strategy",
    accent: "sage",
    kicker: "Know what you stand for before you say anything.",
    summary:
      "Positioning, identity, storytelling and creative direction — the thinking that makes every post, ad and page feel like it comes from the same brand.",
    metaTitle: "Brand Strategy, Identity & Content Strategy",
    metaDescription:
      "Brand positioning, identity, content strategy and creative direction from The Content Canvas — a clear story and system your marketing can grow from.",
    intro: [
      "Good-looking content without a clear story is decoration. Before we design anything, we help you answer the questions that make marketing easier: who you're for, what you stand for, and why someone should choose you.",
      "From there we build the identity, voice and content strategy that turn those answers into something your audience can see and feel — consistently, across every channel.",
    ],
    includes: [
      { title: "Brand positioning", text: "Your audience, your difference and the one idea you want to own, written down clearly enough to make decisions with." },
      { title: "Brand identity", text: "Logo, colour, typography and graphic language designed as a flexible system rather than a single static logo." },
      { title: "Content strategy", text: "Pillars, formats, themes and a publishing approach that connects content to business goals." },
      { title: "Creative direction", text: "Art direction for shoots, campaigns and content so everything feels intentional." },
      { title: "Brand storytelling", text: "The narrative, messaging and tone of voice that run through your website, social and ads." },
      { title: "Campaign concepts", text: "Big ideas for launches and seasonal moments, developed into executions across formats." },
    ],
    approach: [
      { title: "Listen", text: "Workshops and research with you, your customers and your market." },
      { title: "Define", text: "Positioning, audience and message hierarchy distilled into a short, usable strategy." },
      { title: "Express", text: "Identity, voice and visual system that bring the strategy to life." },
      { title: "Equip", text: "Guidelines and templates so your team — and ours — can apply it consistently." },
    ],
    deliverables: ["Positioning statement", "Audience profiles", "Tone of voice guide", "Visual identity system", "Content pillars and strategy", "Brand guidelines"],
    goodFit: ["New businesses getting ready to launch", "Established brands that have outgrown how they look and sound", "Teams whose marketing feels inconsistent across channels"],
    faqs: [
      { q: "Do we need brand strategy before social media management?", a: "Not always. If your brand foundations are clear, we can start with social. If they're fuzzy, a short strategy phase saves a lot of wasted content." },
      { q: "Can you refresh our identity rather than start from scratch?", a: "Yes. Many projects are refinements — keeping what people recognise and fixing what's holding the brand back." },
      { q: "What do we receive at the end?", a: "A clear strategy document, a visual identity system and practical guidelines your team can actually use." },
    ],
    related: ["content-creation", "social-media-management", "web-development"],
  },
  {
    slug: "meta-ads",
    number: "04",
    title: "Meta Ads & Performance Marketing",
    display: ["Meta Ads &", "Performance"],
    visual: "ads",
    accent: "brick",
    kicker: "Creative that earns the click. Campaigns that earn their budget.",
    summary:
      "Facebook and Instagram advertising planned, designed and managed — audience targeting, creative testing and ongoing optimisation.",
    metaTitle: "Meta Ads Management for Facebook & Instagram",
    metaDescription:
      "Meta Ads management for Facebook and Instagram: campaign setup, audience targeting, ad creatives, testing and performance optimisation with transparent reporting.",
    intro: [
      "On Meta, the creative is the targeting. The platform finds people based on who responds to your ads — which means the ad itself has to do most of the work.",
      "We bring creative and media together: we design the ads, structure the campaigns, test what resonates and move budget towards what's working, with reporting you can actually read.",
    ],
    includes: [
      { title: "Campaign strategy", text: "Objectives, funnel structure, budgets and a testing plan agreed before a rupee is spent." },
      { title: "Ad creatives", text: "Static, carousel and video ads designed for the placement — feed, stories and reels." },
      { title: "Audience targeting", text: "Interest, lookalike and retargeting audiences set up and refined as the data comes in." },
      { title: "Campaign management", text: "Setup, launch, pixel and event checks, and day-to-day monitoring of delivery and spend." },
      { title: "Creative testing", text: "Structured tests of hooks, formats and messages so decisions come from results, not guesswork." },
      { title: "Reporting & optimisation", text: "Clear reports on what was spent, what it achieved and what we're changing next." },
    ],
    approach: [
      { title: "Set up", text: "Account, pixel and conversion tracking checked so results can be measured properly." },
      { title: "Launch", text: "Campaigns go live with several creative angles and audiences to learn from." },
      { title: "Learn", text: "We read the early signals and cut what isn't working." },
      { title: "Scale", text: "Budget moves to the strongest combinations while new creatives keep the account fresh." },
    ],
    deliverables: ["Campaign plan", "Ad creative sets", "Audience setup", "Tracking checks", "Ongoing optimisation", "Regular performance reports"],
    goodFit: ["E-commerce and D2C brands wanting more sales", "Service businesses looking for qualified leads", "Brands whose boosted posts haven't delivered"],
    faqs: [
      { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid directly to Meta from your account, so you always own your data and can see exactly where the money goes." },
      { q: "Do you create the ads as well as run them?", a: "Yes. Creative and campaign management sit together with us, which is how testing stays fast." },
      { q: "How soon will we see results?", a: "Campaigns need a learning period. We'll set realistic expectations up front based on your goals, budget and starting point rather than promise numbers." },
    ],
    related: ["content-creation", "web-development", "social-media-management"],
  },
  {
    slug: "web-development",
    number: "05",
    title: "Web Development",
    display: ["Web", "Development"],
    visual: "web",
    accent: "charcoal",
    kicker: "Websites with the craft of a campaign and the engineering to back it.",
    summary:
      "Business websites, landing pages and e-commerce stores — designed with a strong point of view and built to be fast, responsive and easy to find.",
    metaTitle: "Website Design & Development",
    metaDescription:
      "Website design and development: business websites, landing pages, e-commerce and custom web apps — responsive, fast and built with SEO foundations from day one.",
    intro: [
      "Your website is where attention turns into action. It should look like your brand, load quickly on a phone, and make the next step obvious.",
      "We design and develop sites that do all three, using modern frameworks, clean code and SEO foundations built in from the start rather than bolted on at the end.",
    ],
    includes: [
      { title: "Business websites", text: "Multi-page sites that explain what you do, show your work and turn visitors into enquiries." },
      { title: "Landing pages", text: "Focused campaign pages built for a single goal — pairing perfectly with Meta Ads." },
      { title: "E-commerce websites", text: "Online stores with clean product pages, smooth checkout and the integrations you need." },
      { title: "UI/UX design", text: "User journeys, wireframes and interface design shaped around how your customers actually decide." },
      { title: "Responsive development", text: "Built mobile-first and tested across screen sizes, from phones to large desktops." },
      { title: "Technical SEO & performance", text: "Fast loading, semantic markup, metadata and structured data so search engines understand you." },
    ],
    approach: [
      { title: "Map", text: "Goals, audiences, content and sitemap agreed before design starts." },
      { title: "Design", text: "Interface design in your brand language, reviewed on real screen sizes." },
      { title: "Build", text: "Clean, accessible, performant development with a CMS where you need one." },
      { title: "Launch", text: "Testing, SEO checks, analytics and a handover so you're confident running it." },
    ],
    deliverables: ["Sitemap and wireframes", "UI design", "Responsive development", "CMS or content setup", "SEO and analytics setup", "Launch and handover"],
    goodFit: ["Businesses whose website no longer reflects their quality", "Brands launching a product or campaign", "Teams that need a store or booking flow that just works"],
    faqs: [
      { q: "Which technologies do you use?", a: "We pick the right tool for the job — from modern frameworks like Next.js for custom builds to established platforms for stores and simpler sites." },
      { q: "Will I be able to update the website myself?", a: "Yes. Where you need to edit content regularly, we set up a CMS and show you how to use it." },
      { q: "Is SEO included?", a: "Technical SEO foundations — performance, metadata, structured data, sitemaps and clean URLs — are part of every build." },
    ],
    related: ["software-solutions", "brand-strategy", "meta-ads"],
  },
  {
    slug: "software-solutions",
    number: "06",
    title: "Software Solutions",
    display: ["Software", "Solutions"],
    visual: "software",
    accent: "parchment",
    kicker: "The tools behind the brand, built around how you work.",
    summary:
      "Custom web applications, business automation and internal tools — software that removes busywork and gives your team a better way to run.",
    metaTitle: "Custom Software & Business Automation",
    metaDescription:
      "Custom software development from The Content Canvas: web applications, business automation and internal tools designed around your workflow.",
    intro: [
      "Spreadsheets, copy-paste and five disconnected apps can only take a growing business so far. At some point, the way you work deserves a tool built for it.",
      "We design and build custom web applications and automations — dashboards, portals, booking systems, workflows — with the same care for usability that we bring to brands.",
    ],
    includes: [
      { title: "Custom web applications", text: "Browser-based apps for customers, partners or your team, built to your exact process." },
      { title: "Business automation", text: "Connecting the tools you already use so repetitive tasks happen on their own." },
      { title: "Internal tools & dashboards", text: "Admin panels and dashboards that put the information your team needs in one place." },
      { title: "Portals & booking systems", text: "Client portals, booking and enquiry flows that save time on both sides." },
      { title: "Integrations", text: "Payment gateways, CRMs, messaging and third-party APIs wired together reliably." },
      { title: "Product UI/UX", text: "Interfaces that people understand without a manual." },
    ],
    approach: [
      { title: "Understand", text: "We map your current process and find where the time and errors go." },
      { title: "Prototype", text: "A clickable prototype to agree on the flow before we write production code." },
      { title: "Build", text: "Iterative development with regular demos so there are no surprises." },
      { title: "Support", text: "Launch, training and ongoing improvements as your needs change." },
    ],
    deliverables: ["Process map and scope", "Clickable prototype", "Production application", "Integrations", "Documentation", "Training and support"],
    goodFit: ["Businesses running key processes on spreadsheets", "Teams repeating the same manual tasks every day", "Founders with a product idea that needs a first version"],
    faqs: [
      { q: "How do you price custom software?", a: "After a short discovery we scope the work in phases, so you know what each stage includes and costs before it starts." },
      { q: "Can you work with our existing tools?", a: "Usually, yes. Many projects connect or extend the software you already use rather than replacing it." },
      { q: "Who owns the code?", a: "You do. On completion, the code and accounts are handed over to you." },
    ],
    related: ["web-development", "brand-strategy", "meta-ads"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
