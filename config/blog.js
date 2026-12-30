// Blog listing copy and the placeholder posts shown until Sanity is connected.
// Placeholder: all copy here is drafted; swap in the real lines when ready.

export const blogHero = {
  titleHighlight: "Ideas, guides",
  title: "and lessons from the work.",
  searchPlaceholder: "Search articles...",
};

export const blogArticle = {
  backLabel: "All articles",
  byLabel: "By",
  minReadLabel: "min read",
  relatedTitle: "More articles",
};

export const blogListing = {
  allLabel: "All articles",
  readLabel: "Read article",
  emptyLabel: "No articles found.",
  loadMoreLabel: "Load more articles",
};

// Same shape as the posts from lib/sanity/queries/posts.js.
export const blogPlaceholderPosts = [
  {
    id: "placeholder-1",
    title: "How we plan a website rebrand without losing search traffic",
    slug: "website-rebrand-without-losing-traffic",
    excerpt:
      "Redirect maps, page-by-page checks and the launch-day list we use whenever a client changes their name.",
    publishedAt: "2026-12-18",
    image: "/images/work/asula-work-card.jpg",
    imageAlt: "The Asula Geospatial website on a laptop",
    category: "SEO",
    author: "CreativePixels",
    readTime: 6,
  },
  {
    id: "placeholder-2",
    title: "What makes a booking website feel easy to use",
    slug: "booking-website-easy-to-use",
    excerpt:
      "Lessons from building a direct-booking site for boutique villas, from the calendar to the checkout.",
    publishedAt: "2026-12-10",
    image: "/images/work/casa-botanica-work-card.jpg",
    imageAlt: "The Casa Botanica website on a laptop",
    category: "Web Design",
    author: "CreativePixels",
    readTime: 5,
  },
  {
    id: "placeholder-3",
    title: "Product pages that sell: a WooCommerce checklist",
    slug: "woocommerce-product-page-checklist",
    excerpt:
      "Photos, reviews, delivery info and the small details that help shoppers add to basket.",
    publishedAt: "2026-12-02",
    image: "/images/work/ivy-duke-dog-beds-work-card.jpg",
    imageAlt: "The Ivy & Duke website on a laptop",
    category: "Ecommerce",
    author: "CreativePixels",
    readTime: 7,
  },
  {
    id: "placeholder-4",
    title: "Tracking every enquiry into your CRM",
    slug: "tracking-enquiries-into-your-crm",
    excerpt:
      "How we connect website forms to HubSpot so no lead gets lost between the site and the sales team.",
    publishedAt: "2026-11-25",
    image: "/images/work/sunbox-work-card.jpg",
    imageAlt: "The Sunbox Campers website on a laptop",
    category: "Web Design",
    author: "CreativePixels",
    readTime: 4,
  },
  {
    id: "placeholder-5",
    title: "Explaining complex services to enterprise buyers",
    slug: "explaining-complex-services",
    excerpt:
      "Turning technical LiDAR work into pages that buyers understand in a few seconds.",
    publishedAt: "2026-11-18",
    image: "/images/work/teleqo-tech-work-card.jpg",
    imageAlt: "The Teleqo Tech website on a laptop",
    category: "Branding",
    author: "CreativePixels",
    readTime: 5,
  },
  {
    id: "placeholder-6",
    title: "Is your Google Ads budget going to the right places?",
    slug: "google-ads-budget-check",
    excerpt:
      "Five quick checks to see which campaigns bring enquiries and which ones only spend.",
    publishedAt: "2026-11-10",
    image: "/images/work/drive-uk-work-card.jpg",
    imageAlt: "The Drive UK website on a laptop",
    category: "Paid Ads",
    author: "CreativePixels",
    readTime: 6,
  },
  {
    id: "placeholder-7",
    title: "Speeding up a Shopify store without a redesign",
    slug: "speeding-up-a-shopify-store",
    excerpt:
      "Apps, images and themes: where the slow-downs hide and how we fix them.",
    publishedAt: "2026-11-03",
    image: "/images/work/lola-blake-work-card.jpg",
    imageAlt: "The Lola & Blake website on a laptop",
    category: "Ecommerce",
    author: "CreativePixels",
    readTime: 5,
  },
  {
    id: "placeholder-8",
    title: "Writing website copy that sounds like you",
    slug: "website-copy-that-sounds-like-you",
    excerpt:
      "A simple way to find your tone of voice and keep it the same on every page.",
    publishedAt: "2026-10-27",
    image: "/images/work/ndifo-safari-work-card.jpg",
    imageAlt: "The Ndifo Safari website on a laptop",
    category: "Branding",
    author: "CreativePixels",
    readTime: 4,
  },
  {
    id: "placeholder-9",
    title: "Made-to-measure pricing on an online shop",
    slug: "made-to-measure-pricing",
    excerpt:
      "How we built live prices for curtains that change with every size and fabric.",
    publishedAt: "2026-10-20",
    image: "/images/work/trend-furnishing-work-card.jpg",
    imageAlt: "The Trend Furnishings website on a laptop",
    category: "Ecommerce",
    author: "CreativePixels",
    readTime: 6,
  },
  {
    id: "placeholder-10",
    title: "A website redesign checklist for small businesses",
    slug: "website-redesign-checklist",
    excerpt:
      "What to gather before you start, so the new site launches on time.",
    publishedAt: "2026-10-13",
    image: "/images/work/fultons-work-card.jpg",
    imageAlt: "The Fultons Jewellery website on a laptop",
    category: "Web Design",
    author: "CreativePixels",
    readTime: 5,
  },
];

// Placeholder: the article body shown on every placeholder post, written in
// Sanity's Portable Text shape so it renders exactly like a real post.
const block = (key, text, style = "normal", extra = {}) => ({
  _type: "block",
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  ...extra,
});

const listItem = (key, text, listItemType = "bullet") =>
  block(key, text, "normal", { listItem: listItemType, level: 1 });

export const blogPlaceholderBody = [
  block(
    "p1",
    "Every project starts with the same question: what does the business need the website to do? Before a single page is designed, we sit down with the team and agree on the one or two actions that matter most.",
  ),
  block("h1", "Start with the numbers you already have", "h2"),
  block(
    "p2",
    "Analytics, search console and enquiry records tell you which pages already bring in work. Those pages keep their address, their content and their place in the menu, even if everything around them changes.",
  ),
  listItem("l1", "List every page that gets traffic or enquiries."),
  listItem("l2", "Note the searches each one shows up for."),
  listItem("l3", "Decide which pages stay, merge or go."),
  block("h2", "Plan the launch day before the design", "h2"),
  block(
    "p3",
    "A launch goes smoothly when the checklist is written early. Redirects, forms, tracking and speed checks all get tested on the staging site first, so launch day is a switch, not a scramble.",
  ),
  block(
    "q1",
    "The best launches are the boring ones. Nothing breaks because everything was checked the week before.",
    "blockquote",
  ),
  block("h3", "What we check in the first week", "h3"),
  listItem("n1", "Every old address lands on the right new page.", "number"),
  listItem("n2", "Forms reach the right inbox and CRM.", "number"),
  listItem("n3", "Search rankings hold steady day by day.", "number"),
  {
    _type: "block",
    _key: "p4",
    style: "normal",
    markDefs: [{ _type: "link", _key: "lnk", href: "/call" }],
    children: [
      {
        _type: "span",
        _key: "p4-a",
        text: "Planning a rebuild? ",
        marks: ["strong"],
      },
      {
        _type: "span",
        _key: "p4-b",
        text: "Book a call with us",
        marks: ["lnk"],
      },
      {
        _type: "span",
        _key: "p4-c",
        text: " and we will walk through your current site together.",
        marks: [],
      },
    ],
  },
];
