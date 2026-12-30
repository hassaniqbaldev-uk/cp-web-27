// Industry detail pages (/industries/[slug]). Every page uses the same
// sections; only the content below changes. Recruitment & Staffing is the
// Figma design; the other sectors are drafted in the same shape.
//
// Placeholder: copy for every sector except recruitment-staffing is a draft,
// and their hero and proof images reuse existing assets until real ones land.

const icon = (name) => `/images/common/stat-icons/${name}.svg`;

// Pill label, step title and the circle layout stay the same on every page;
// each sector only writes its own step descriptions.
export const industryProcessLayout = [
  {
    id: "plan",
    label: "Plan",
    icon: "/images/industries/plan-icon-recruitment-process.svg",
    iconWidth: 40,
    iconHeight: 40,
    className: "",
  },
  {
    id: "design",
    label: "Design",
    icon: "/images/industries/design-icon-recruitment-process.svg",
    iconWidth: 40,
    iconHeight: 40,
    className: "mt-[185px] -ml-[95px]",
  },
  {
    id: "build",
    label: "Build",
    icon: "/images/industries/build-icon-recruitment-process.svg",
    iconWidth: 40,
    iconHeight: 40,
    className: "mt-[185px] -ml-[20px]",
  },
  {
    id: "launch",
    label: "Launch",
    icon: "/images/industries/launch-icon-recruitment-process.svg",
    iconWidth: 40,
    iconHeight: 40,
    className: "-ml-[71px]",
  },
];

const processSubtitle =
  "Fixed price, agreed before we start. You get a timeline at kick-off and we stick to it.";

// Second glass card in the hero. Recruitment keeps the copy from Figma.
const defaultHeroCard = {
  before: "Fixed price, ",
  highlight: "agreed",
  after: " before we start.",
  note: "Timeline set at kick-off.",
};

const supportFaq = {
  id: "support",
  question: "Do you offer support after launch?",
  answer:
    "Yes. Hosting, maintenance, SEO and optimisation continue after launch for as long as you need them.",
};

export const industryDetails = [
  {
    slug: "recruitment-staffing",
    hero: {
      gradient: "Recruitment websites",
      rest: "that fill roles.",
      subtitle:
        "Separate routes for employers and candidates, jobs that are easy to find, CV upload in a few taps, and your compliance shown where clients can see it.",
      image: {
        src: "/images/industries/magnifier-recruitment-hero.png",
        width: 691,
        height: 737,
        alt: "3D magnifying glass over a candidate icon",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "job-search",
        icon: icon("search"),
        title: "Job search",
        description: "By role, location and sector",
      },
      {
        id: "two-routes",
        icon: icon("team"),
        title: "Two routes in",
        description: "Employers and candidates",
      },
      {
        id: "cv-upload",
        icon: icon("document"),
        title: "CV upload",
        description: "From any phone, in seconds",
      },
    ],
    problems: {
      title: "Where recruitment sites lose people",
      intro:
        "The same four problems come up with almost every recruiter we talk to. Here is what we do about each one.",
      items: [
        {
          id: "same-place",
          title: "Clients and candidates land in the same place",
          fix: "Two clear routes from the homepage, Request staff and Find a job, so nobody has to work out where to go.",
        },
        {
          id: "cv-form",
          title: "Good candidates drop off at the CV form",
          fix: "A short apply form with CV upload from a phone, no account needed and no retyping their CV.",
        },
        {
          id: "stale-jobs",
          title: "Jobs go stale or never get found",
          fix: "A job board that pulls from your ATS or CRM, marked up so roles show in Google for Jobs.",
        },
        {
          id: "safer-choice",
          title: "Clients can't see why you're the safer choice",
          fix: "Vetting, safeguarding and compliance explained on every sector page, next to the request form.",
        },
      ],
    },
    builds: {
      title: "What we build for recruiters",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "job-board",
          icon: icon("search"),
          title: "Job board & search",
          description:
            "Search by role, location, sector and pay, fed from your ATS.",
        },
        {
          id: "cv-upload",
          icon: icon("document"),
          title: "CV upload & apply",
          description:
            "Quick apply from a phone, CVs straight to your inbox or CRM.",
        },
        {
          id: "request-staff",
          icon: icon("team"),
          title: "Request staff",
          description:
            "Short forms for employers, routed to the right consultant.",
        },
        {
          id: "sector-pages",
          icon: icon("map-pin"),
          title: "Sector & office",
          description: "A page for each division and each office city.",
        },
        {
          id: "ats-crm",
          icon: icon("database"),
          title: "ATS & CRM links",
          description: "Jobs in, applications out, nothing copied by hand.",
        },
        {
          id: "google-jobs",
          icon: icon("google"),
          title: "Google for Jobs",
          description: "Structured data so your roles show in Google search.",
        },
      ],
    },
    proof: {
      label: "Amnis Recruitment",
      title: "Three divisions, one site for clients and candidates",
      image: {
        src: "/images/industries/amnis-recruitment-mockups.png",
        alt: "Amnis Recruitment website pages",
        className:
          "bg-[linear-gradient(216deg,#fff1cf_0%,#ffda7d_100%)] object-cover",
      },
      href: "/work/amnis",
      stats: [
        {
          id: "divisions",
          label: "Divisions:",
          text: "Care, Education and Commercial",
        },
        {
          id: "offices",
          label: "Offices:",
          text: "Manchester, Birmingham and London",
        },
        {
          id: "routes",
          label: "Routes in:",
          text: "Request staff and Submit CV",
        },
      ],
    },
    process: {
      title: ["How a recruitment", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your divisions, offices and both journeys, client and candidate.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your ATS or CRM, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Running more than one division or brand?",
      text: "One site with a section for each sector, or a family of sites sharing one job feed. We'll tell you which suits you.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Losing candidates at the apply form?",
        "We'll show you where, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "timeline",
        question: "How long does a recruitment website take?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      {
        id: "ats-crm",
        question: "Can you connect our ATS or CRM?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      {
        id: "google-jobs",
        question: "Will our jobs show on Google for Jobs?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      {
        id: "no-account",
        question: "Can candidates apply without an account?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      {
        id: "sector-office-pages",
        question: "Can we have pages for each sector and office?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      {
        id: "post-jobs",
        question: "Can our team post jobs themselves?",
        // Add the answer here; the question stays hidden until then.
        answer: "",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "recruitment website?"],
  },

  {
    slug: "ecommerce-retail",
    hero: {
      gradient: "Online shops",
      rest: "that sell more.",
      subtitle:
        "Product pages that answer buyer questions, a checkout with no surprises, and delivery and returns made clear before anyone reaches the basket.",
      image: {
        src: "/images/services/bag-shopify-hero.png",
        width: 838,
        height: 870,
        alt: "3D shopping bag",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "product-pages",
        icon: icon("cart"),
        title: "Product pages",
        description: "Built to answer buyer questions",
      },
      {
        id: "checkout",
        icon: icon("lock"),
        title: "Quick checkout",
        description: "Fewer steps, fewer drop-offs",
      },
      {
        id: "stock-sync",
        icon: icon("refresh"),
        title: "Stock in sync",
        description: "Linked to your orders and stock",
      },
    ],
    problems: {
      title: "Where online shops lose sales",
      intro:
        "The same four problems come up with almost every shop owner we talk to. Here is what we do about each one.",
      items: [
        {
          id: "browse-not-buy",
          title: "Visitors browse but don't buy",
          fix: "Product pages with clear photos, sizes, delivery dates and reviews, so the answer is there before the question.",
        },
        {
          id: "abandoned-baskets",
          title: "Baskets get abandoned at checkout",
          fix: "A short checkout with guest buying, the main payment options and no surprise costs at the last step.",
        },
        {
          id: "slow-on-phones",
          title: "The shop is slow on phones",
          fix: "Lighter pages and images, tested on real phones, so product pages load before people give up.",
        },
        {
          id: "stock-mismatch",
          title: "Stock and orders don't match",
          fix: "Your shop linked to your stock, orders and accounts, so nothing sells that isn't on the shelf.",
        },
      ],
    },
    builds: {
      title: "What we build for online shops",
      cta: { label: "See our ecommerce services", href: "/services/ecommerce" },
      items: [
        {
          id: "product-pages",
          icon: icon("cart"),
          title: "Product pages",
          description:
            "Photos, options, delivery and reviews laid out to help people decide.",
        },
        {
          id: "checkout",
          icon: icon("lock"),
          title: "Checkout",
          description:
            "Guest checkout, the main payment options and no hidden costs.",
        },
        {
          id: "collections",
          icon: icon("search"),
          title: "Collections & search",
          description:
            "Filters by size, colour, price and use, so buyers find it fast.",
        },
        {
          id: "stock-orders",
          icon: icon("refresh"),
          title: "Stock & orders",
          description: "Linked to your stock, orders and accounting tools.",
        },
        {
          id: "reviews",
          icon: icon("shield"),
          title: "Reviews & trust",
          description:
            "Reviews, delivery and returns shown where buyers decide.",
        },
        {
          id: "emails",
          icon: icon("megaphone"),
          title: "Emails & offers",
          description: "Abandoned basket and repeat order emails from day one.",
        },
      ],
    },
    proof: {
      label: "Ivy & Duke",
      title:
        "Dog bed shop. Revenue +16% in the first week after our CRO changes",
      image: {
        src: "/images/services/ivy-duke-custom-app-casestudy.png",
        alt: "Ivy & Duke dog bed shop website on a laptop",
        className: "object-cover",
      },
      href: "/work/ivy-duke",
      stats: [
        { id: "industry", label: "Industry:", text: "Ecommerce & Retail" },
        { id: "service", label: "Service:", text: "Ecommerce" },
        { id: "platform", label: "Built on:", text: "WooCommerce" },
      ],
    },
    process: {
      title: ["How an ecommerce", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your range, your best sellers and how people buy from you.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real product and checkout pages and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your stock and payments, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Selling on more than one channel?",
      text: "Your own shop, marketplaces and social selling can share one stock feed. We'll tell you how to set it up.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Losing sales at the checkout?",
        "We'll show you where, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "platform",
        question: "Which platform should our shop be on?",
        answer:
          "It depends on your range, your team and how you sell. We build on Shopify and WooCommerce and will recommend the one that fits, not the one we prefer.",
      },
      {
        id: "move-shop",
        question: "Can you move our shop from another platform?",
        answer:
          "Yes. We move products, customers and orders across and set up redirects so you keep your search rankings.",
      },
      {
        id: "stock",
        question: "Can the shop link to our stock and accounts?",
        answer:
          "Yes. We connect the shop to the stock, order and accounting tools you already use, so nothing is copied by hand.",
      },
      {
        id: "edit-products",
        question: "Can our team add products themselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so adding products and offers doesn't need us.",
      },
      {
        id: "speed",
        question: "Will the shop be fast on phones?",
        answer:
          "We build and test on real phones and keep pages and images light, so product pages load quickly.",
      },
      {
        id: "existing-shop",
        question: "Can you improve our current shop instead?",
        answer:
          "Often, yes. A CRO review shows where people drop off, and many fixes don't need a full rebuild.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "online shop?"],
  },

  {
    slug: "trades-home-services",
    hero: {
      gradient: "Trade websites",
      rest: "that book jobs.",
      subtitle:
        "Clear services and areas covered, reviews and accreditations up front, and a quote form that's quick to fill in from a phone on the go.",
      image: {
        src: "/images/services/target-cro-hero.png",
        width: 491,
        height: 446,
        alt: "3D target with an arrow in the centre",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "quotes",
        icon: icon("document"),
        title: "Quick quotes",
        description: "A short form from any phone",
      },
      {
        id: "areas",
        icon: icon("map-pin"),
        title: "Local areas",
        description: "A page for each town you cover",
      },
      {
        id: "trust",
        icon: icon("shield"),
        title: "Trust shown",
        description: "Reviews and accreditations up front",
      },
    ],
    problems: {
      title: "Where trade sites lose jobs",
      intro:
        "The same four problems come up with almost every trade business we talk to. Here is what we do about each one.",
      items: [
        {
          id: "not-found",
          title: "Local customers can't find you",
          fix: "A page for each service and each area you cover, set up so you show in local search and on the map.",
        },
        {
          id: "calls-wasted",
          title: "Calls come in for jobs you don't do",
          fix: "Services, areas and typical jobs spelled out clearly, so the enquiries you get are ones you want.",
        },
        {
          id: "quote-form",
          title: "People give up on the quote form",
          fix: "A short form with photo upload from a phone, so customers can show you the job in seconds.",
        },
        {
          id: "trust",
          title: "Customers can't tell you apart from cowboys",
          fix: "Reviews, accreditations, insurance and guarantees shown on every page, next to the quote button.",
        },
      ],
    },
    builds: {
      title: "What we build for trades",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "service-pages",
          icon: icon("gear"),
          title: "Service pages",
          description:
            "One page per service, with prices or ranges where you can.",
        },
        {
          id: "area-pages",
          icon: icon("map-pin"),
          title: "Area pages",
          description:
            "A page for each town you cover, built for local search.",
        },
        {
          id: "quote-forms",
          icon: icon("document"),
          title: "Quote forms",
          description:
            "Short forms with photo upload, sent straight to your phone.",
        },
        {
          id: "booking",
          icon: icon("calendar"),
          title: "Online booking",
          description:
            "Customers pick a slot for surveys and visits themselves.",
        },
        {
          id: "reviews",
          icon: icon("shield"),
          title: "Reviews & badges",
          description:
            "Reviews and accreditations pulled in and shown up front.",
        },
        {
          id: "google",
          icon: icon("google"),
          title: "Google profile",
          description: "Your Google Business Profile set up to match the site.",
        },
      ],
    },
    proof: {
      // Hidden until there is a project from this sector; remove draft to show it.
      draft: true,
      label: "Trend Furnishings",
      title: "Curtain shop with made-to-measure pricing",
      image: {
        src: "/images/services/trend-furnishing-custom-app-casestudy.png",
        alt: "Trend Furnishings curtain shop website on a laptop",
        className: "object-cover",
      },
      href: "/work",
      stats: [
        { id: "industry", label: "Industry:", text: "Home & Interiors" },
        { id: "service", label: "Service:", text: "Ecommerce" },
        { id: "platform", label: "Built on:", text: "WooCommerce" },
      ],
    },
    process: {
      title: ["How a trade", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your services, the areas you cover and the jobs you want more of.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your inbox or job software, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Covering more than one town or trade?",
      text: "Area pages and service pages can grow with you without turning the site into a maze. We'll show you how.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: ["Not getting quote requests?", "We'll show you why, for free."],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "local-search",
        question: "Will we show up in local search?",
        answer:
          "We build a page for each service and area and set up your Google Business Profile to match, which is what local search looks at.",
      },
      {
        id: "areas",
        question: "Can we have a page for every area we cover?",
        answer:
          "Yes. Each area page is written for that town, not copied and pasted, so it's useful to customers and to Google.",
      },
      {
        id: "photos",
        question: "Can customers send photos of the job?",
        answer:
          "Yes. The quote form takes photos from a phone, so you can price the job before you visit.",
      },
      {
        id: "booking",
        question: "Can customers book a visit online?",
        answer:
          "Yes. We can add booking for surveys and visits that works with your calendar.",
      },
      {
        id: "reviews",
        question: "Can you show our reviews on the site?",
        answer:
          "Yes. We pull in reviews from the platforms you use and show them next to the quote button.",
      },
      {
        id: "edit",
        question: "Can we update the site ourselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so adding jobs and photos doesn't need us.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "trade website?"],
  },

  {
    slug: "health-wellbeing",
    hero: {
      gradient: "Health websites",
      rest: "that fill diaries.",
      subtitle:
        "Treatments explained in plain words, practitioners people can trust, and online booking that works on a phone, all with privacy taken seriously.",
      image: {
        src: "/images/services/heart-emoji-branding-social.png",
        width: 393,
        height: 406,
        alt: "3D heart in a speech bubble",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "booking",
        icon: icon("calendar"),
        title: "Online booking",
        description: "Appointments from any phone",
      },
      {
        id: "treatments",
        icon: icon("care"),
        title: "Clear treatments",
        description: "Explained in plain words",
      },
      {
        id: "privacy",
        icon: icon("lock"),
        title: "Privacy first",
        description: "Forms and data handled safely",
      },
    ],
    problems: {
      title: "Where clinic sites lose bookings",
      intro:
        "The same four problems come up with almost every clinic and practitioner we talk to. Here is what we do about each one.",
      items: [
        {
          id: "booking",
          title: "Booking means a phone call",
          fix: "Online booking that shows real availability, so people book when they think of it, even after hours.",
        },
        {
          id: "treatments",
          title: "People don't understand the treatments",
          fix: "A page for each treatment in plain words: what it is, who it helps, what to expect and what it costs.",
        },
        {
          id: "trust",
          title: "New patients aren't sure they can trust you",
          fix: "Practitioners, qualifications, memberships and reviews shown clearly on every treatment page.",
        },
        {
          id: "privacy",
          title: "Forms and data feel risky",
          fix: "Secure forms that collect only what you need, with privacy explained where people fill them in.",
        },
      ],
    },
    builds: {
      title: "What we build for health businesses",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "booking",
          icon: icon("calendar"),
          title: "Online booking",
          description: "Real availability, reminders and easy rescheduling.",
        },
        {
          id: "treatments",
          icon: icon("care"),
          title: "Treatment pages",
          description: "One page per treatment, written in plain words.",
        },
        {
          id: "team",
          icon: icon("person"),
          title: "Practitioner profiles",
          description:
            "Qualifications, memberships and specialisms shown up front.",
        },
        {
          id: "forms",
          icon: icon("lock"),
          title: "Secure forms",
          description:
            "Intake and consent forms that collect only what you need.",
        },
        {
          id: "locations",
          icon: icon("map-pin"),
          title: "Clinic locations",
          description: "A page for each clinic, built for local search.",
        },
        {
          id: "reviews",
          icon: icon("heart"),
          title: "Reviews & results",
          description: "Patient reviews shown where people decide.",
        },
      ],
    },
    proof: {
      // Hidden until there is a project from this sector; remove draft to show it.
      draft: true,
      label: "Biome4Pets",
      title: "Custom Pet Microbiome Testing and Reporting Portal",
      image: {
        src: "/images/services/biome-custom-app-casestudy.png",
        alt: "Pet microbiome testing portal on a laptop",
        className: "object-cover",
      },
      href: "/work",
      stats: [
        { id: "industry", label: "Industry:", text: "Pets" },
        { id: "service", label: "Service:", text: "Custom Development" },
        { id: "platform", label: "Built on:", text: "Laravel" },
      ],
    },
    process: {
      title: ["How a health", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your treatments, your team and how patients find and book you.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your booking system, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Running more than one clinic?",
      text: "One site with a page for each clinic and its team, all sharing one booking system. We'll tell you how it fits.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Losing bookings on your website?",
        "We'll show you where, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "booking",
        question: "Can you connect our booking system?",
        answer:
          "Usually, yes. We work with the booking system you already use, or help you choose one if you don't have one yet.",
      },
      {
        id: "privacy",
        question: "How do you handle patient data?",
        answer:
          "Forms collect only what you need, run over a secure connection and go where you choose. We'll talk through your obligations at the start.",
      },
      {
        id: "treatments",
        question: "Can we have a page for each treatment?",
        answer:
          "Yes. Each treatment gets its own page in plain words, which helps patients and helps you show in search.",
      },
      {
        id: "locations",
        question: "Can we show more than one clinic?",
        answer:
          "Yes. Each clinic gets its own page with its team, hours and map, all on one site.",
      },
      {
        id: "edit",
        question: "Can our team update the site themselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so changing prices or team details doesn't need us.",
      },
      {
        id: "reviews",
        question: "Can you show our reviews?",
        answer:
          "Yes. We pull in reviews from the platforms you use and show them on treatment pages.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "health website?"],
  },

  {
    slug: "consultants-professional-services",
    hero: {
      gradient: "Consultancy websites",
      rest: "that win clients.",
      subtitle:
        "What you do and who you do it for, said in one line, with proof of your work and a simple way to book a first conversation.",
      image: {
        src: "/images/services/target-meta-ads-review.png",
        width: 952,
        height: 646,
        alt: "3D target with a rising bar chart",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "clear-offer",
        icon: icon("target"),
        title: "Clear offer",
        description: "What you do, said in one line",
      },
      {
        id: "proof",
        icon: icon("chart-up"),
        title: "Proof shown",
        description: "Results and case studies",
      },
      {
        id: "booking",
        icon: icon("calendar"),
        title: "Easy booking",
        description: "First call booked in a click",
      },
    ],
    problems: {
      title: "Where consultancy sites lose enquiries",
      intro:
        "The same four problems come up with almost every consultant and firm we talk to. Here is what we do about each one.",
      items: [
        {
          id: "unclear",
          title: "Visitors can't tell what you actually do",
          fix: "A homepage that says what you do, who for and what changes, before anyone has to scroll.",
        },
        {
          id: "no-proof",
          title: "There's no proof you've done it before",
          fix: "Case studies, results and client logos placed next to the services they back up.",
        },
        {
          id: "looks-small",
          title: "The site looks smaller than the firm",
          fix: "A design that matches the size of the clients you work with, so the site isn't what holds a deal back.",
        },
        {
          id: "no-enquiries",
          title: "Good visitors leave without getting in touch",
          fix: "A clear next step on every page, from booking a call to downloading a guide.",
        },
      ],
    },
    builds: {
      title: "What we build for consultants",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "service-pages",
          icon: icon("suitcase"),
          title: "Service pages",
          description: "One page per service, with the problem it solves.",
        },
        {
          id: "case-studies",
          icon: icon("chart-up"),
          title: "Case studies",
          description: "Short, results-led stories that back up each service.",
        },
        {
          id: "team",
          icon: icon("team"),
          title: "Team profiles",
          description:
            "The people clients will work with, and their experience.",
        },
        {
          id: "booking",
          icon: icon("calendar"),
          title: "Call booking",
          description: "Book a first call straight into your calendar.",
        },
        {
          id: "insights",
          icon: icon("pencil"),
          title: "Insights & guides",
          description: "Articles and downloads that show what you know.",
        },
        {
          id: "crm",
          icon: icon("database"),
          title: "CRM links",
          description: "Enquiries sent straight into the CRM you use.",
        },
      ],
    },
    proof: {
      // Hidden until there is a project from this sector; remove draft to show it.
      draft: true,
      label: "Tycoon Enterprise",
      title: "Website redesign for the Tycoon enterprise programme",
      image: {
        src: "/images/services/tycoon-custom-app-casestudy.png",
        alt: "Tycoon enterprise programme website on a laptop",
        className: "object-cover",
      },
      href: "/work",
      stats: [
        { id: "industry", label: "Industry:", text: "Education" },
        { id: "service", label: "Service:", text: "Website Redesign" },
        { id: "platform", label: "Built on:", text: "WordPress" },
      ],
    },
    process: {
      title: ["How a consultancy", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your services, your best clients and what wins you work.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your calendar and CRM, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Offering more than one service line?",
      text: "One clear site with a path for each kind of client, without everything blurring together. We'll show you how.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Site not bringing in enquiries?",
        "We'll show you why, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "copy",
        question: "Can you help us explain what we do?",
        answer:
          "Yes. We work through your offer with you at the start, so the site says it in plain words your clients use.",
      },
      {
        id: "case-studies",
        question: "Can you help write our case studies?",
        answer:
          "Yes. We can interview you about past projects and shape them into short, results-led case studies.",
      },
      {
        id: "booking",
        question: "Can people book a call from the site?",
        answer:
          "Yes. We connect a booking tool to your calendar, so a first call can be booked in a few clicks.",
      },
      {
        id: "crm",
        question: "Can enquiries go into our CRM?",
        answer:
          "Yes. Forms and bookings can go straight into the CRM you already use.",
      },
      {
        id: "insights",
        question: "Can we publish articles and guides?",
        answer:
          "Yes. You get a simple way to publish articles and gated downloads, with training to use it.",
      },
      {
        id: "edit",
        question: "Can we update the site ourselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so most changes don't need us.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "consultancy website?"],
  },

  {
    slug: "tech-b2b",
    hero: {
      gradient: "B2B websites",
      rest: "that buyers get.",
      subtitle:
        "Complex products explained for the people who buy them, proof that de-risks the decision, and a clear path from first visit to demo.",
      image: {
        src: "/images/services/cube-large-shopify-hero.png",
        width: 526,
        height: 495,
        alt: "3D glossy cube",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "explained",
        icon: icon("chip"),
        title: "Product explained",
        description: "In words buyers understand",
      },
      {
        id: "proof",
        icon: icon("shield"),
        title: "Proof shown",
        description: "Case studies and security",
      },
      {
        id: "demos",
        icon: icon("monitor"),
        title: "Demo requests",
        description: "Routed to the right person",
      },
    ],
    problems: {
      title: "Where B2B sites lose buyers",
      intro:
        "The same four problems come up with almost every tech and B2B team we talk to. Here is what we do about each one.",
      items: [
        {
          id: "too-technical",
          title: "Buyers can't tell what the product does",
          fix: "Pages that lead with the problem and the result, with the technical detail there for those who want it.",
        },
        {
          id: "many-buyers",
          title: "Different buyers need different answers",
          fix: "Paths for each role and industry, so the user, the manager and the budget holder all find their case.",
        },
        {
          id: "risk",
          title: "Buyers can't see it's a safe choice",
          fix: "Case studies, logos, security and integration details placed where the decision gets made.",
        },
        {
          id: "demos",
          title: "Demo requests are slow or go nowhere",
          fix: "Short demo forms that go straight into your CRM and to the right person on the team.",
        },
      ],
    },
    builds: {
      title: "What we build for tech and B2B",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "product-pages",
          icon: icon("chip"),
          title: "Product pages",
          description: "Problem, result and features, in that order.",
        },
        {
          id: "solutions",
          icon: icon("team"),
          title: "Solution pages",
          description: "A page for each role and industry you sell to.",
        },
        {
          id: "case-studies",
          icon: icon("chart-up"),
          title: "Case studies",
          description: "Results-led stories with the numbers buyers ask for.",
        },
        {
          id: "demos",
          icon: icon("monitor"),
          title: "Demo requests",
          description: "Short forms routed into your CRM and calendar.",
        },
        {
          id: "integrations",
          icon: icon("database"),
          title: "Integrations",
          description: "What it connects to, shown clearly on the site.",
        },
        {
          id: "security",
          icon: icon("lock"),
          title: "Security & trust",
          description: "Security, compliance and support explained up front.",
        },
      ],
    },
    proof: {
      label: "Teleqo Tech",
      title: "Complex LiDAR work, now clear to enterprise buyers",
      image: {
        src: "/images/work/teleqo-tech-work-card.jpg",
        alt: "The Teleqo Tech website on a laptop",
        className: "object-cover",
      },
      href: "/work/teleqo-tech",
      stats: [
        { id: "industry", label: "Industry:", text: "Tech & B2B" },
        { id: "service", label: "Service:", text: "Redesign & rebrand" },
        { id: "buyers", label: "Buyers:", text: "Enterprise" },
      ],
    },
    process: {
      title: ["How a B2B", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your product, your buyers and the questions they ask on sales calls.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description: "Built, linked to your CRM, and tested on real devices.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Selling more than one product?",
      text: "One site with a clear home for each product, or a family of sites sharing one brand. We'll tell you which suits you.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: ["Visitors not booking demos?", "We'll show you why, for free."],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "technical",
        question: "Can you explain a technical product?",
        answer:
          "Yes. We work with your team to understand it, then write for the buyer first, with the detail there for those who want it.",
      },
      {
        id: "crm",
        question: "Can demo requests go into our CRM?",
        answer:
          "Yes. We connect forms and bookings to the CRM you use, so leads reach the right person straight away.",
      },
      {
        id: "audiences",
        question: "Can we have pages for each industry we sell to?",
        answer:
          "Yes. Solution pages for each role or industry help each buyer find their own case.",
      },
      {
        id: "docs",
        question: "Can you link to our docs or app?",
        answer:
          "Yes. We link the marketing site to your docs, app or help centre so it all feels like one place.",
      },
      {
        id: "case-studies",
        question: "Can you help with case studies?",
        answer:
          "Yes. We can interview your customers or team and shape the results into short case studies.",
      },
      {
        id: "edit",
        question: "Can our team update the site themselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so marketing can publish without developers.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "B2B website?"],
  },

  {
    slug: "charities-non-profits",
    hero: {
      gradient: "Charity websites",
      rest: "that raise more.",
      subtitle:
        "Your cause told clearly, donating made simple on any phone, and the impact of every gift shown so supporters come back.",
      image: {
        src: "/images/services/rocket-growth-hero.png",
        width: 493,
        height: 698,
        alt: "3D rocket",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "donations",
        icon: icon("pound-coin"),
        title: "Easy donations",
        description: "One-off or monthly, on any phone",
      },
      {
        id: "impact",
        icon: icon("heart"),
        title: "Impact shown",
        description: "What each gift makes happen",
      },
      {
        id: "volunteers",
        icon: icon("team"),
        title: "Get involved",
        description: "Volunteers and events signed up",
      },
    ],
    problems: {
      title: "Where charity sites lose supporters",
      intro:
        "The same four problems come up with almost every charity we talk to. Here is what we do about each one.",
      items: [
        {
          id: "donating-hard",
          title: "Donating takes too many steps",
          fix: "A short donation form with one-off and monthly giving, Gift Aid and the main payment options.",
        },
        {
          id: "impact",
          title: "Supporters can't see where the money goes",
          fix: "Clear stories and numbers that show what each gift makes happen, next to the donate button.",
        },
        {
          id: "audiences",
          title: "Everyone lands on the same page",
          fix: "Clear routes for donors, volunteers, people you help and partners, from the homepage.",
        },
        {
          id: "updates",
          title: "The site is hard for the team to update",
          fix: "A simple admin so news, events and appeals go live without waiting on a developer.",
        },
      ],
    },
    builds: {
      title: "What we build for charities",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "donations",
          icon: icon("pound-coin"),
          title: "Donation forms",
          description: "One-off and monthly giving, with Gift Aid built in.",
        },
        {
          id: "appeals",
          icon: icon("megaphone"),
          title: "Appeal pages",
          description: "Pages for each campaign, quick for the team to launch.",
        },
        {
          id: "impact",
          icon: icon("chart-up"),
          title: "Impact stories",
          description: "Stories and numbers that show what support achieves.",
        },
        {
          id: "volunteers",
          icon: icon("team"),
          title: "Volunteer sign-up",
          description:
            "Simple forms for volunteers, routed to the right person.",
        },
        {
          id: "events",
          icon: icon("calendar"),
          title: "Events",
          description: "Event listings with sign-up and fundraising pages.",
        },
        {
          id: "help",
          icon: icon("care"),
          title: "Get help pages",
          description: "Clear, calm pages for the people you support.",
        },
      ],
    },
    proof: {
      label: "Peter Jones Foundation",
      title: "Website redesign for the Tycoon enterprise programme",
      image: {
        src: "/images/services/peter-jones-custom-app-casestudy.png",
        alt: "Peter Jones Foundation Tycoon website on a laptop",
        className: "object-cover",
      },
      href: "/work",
      stats: [
        { id: "industry", label: "Industry:", text: "Charities & Non-profits" },
        { id: "service", label: "Service:", text: "Website design & build" },
        { id: "platform", label: "Built on:", text: "WordPress" },
      ],
    },
    process: {
      title: ["How a charity", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your cause, your supporters and the people you help.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your donation and CRM tools, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Running more than one campaign or programme?",
      text: "One site with a home for each programme and appeal, all sharing one donation system. We'll show you how.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Losing donors on the way to give?",
        "We'll show you where, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "donations",
        question: "Can you connect our donation platform?",
        answer:
          "Usually, yes. We work with the donation and payment tools you already use, or help you choose one.",
      },
      {
        id: "gift-aid",
        question: "Can donors add Gift Aid?",
        answer:
          "Yes. Gift Aid can be added to the donation form so supporters tick it as they give.",
      },
      {
        id: "monthly",
        question: "Can supporters give monthly?",
        answer:
          "Yes. The donation form can offer one-off and monthly giving side by side.",
      },
      {
        id: "appeals",
        question: "Can our team launch appeals themselves?",
        answer:
          "Yes. Appeal pages are built from ready-made blocks, so the team can launch one without us.",
      },
      {
        id: "accessible",
        question: "Will the site be accessible?",
        answer:
          "We design and build with accessibility in mind, from contrast and text size to keyboard use and screen readers.",
      },
      {
        id: "budget",
        question: "Do you work with smaller charities?",
        answer:
          "Yes. We'll scope the site to what you need now, with room to add more as you grow.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "charity website?"],
  },

  {
    slug: "travel-hospitality",
    hero: {
      gradient: "Travel websites",
      rest: "that take bookings.",
      subtitle:
        "Places and stays that look as good as they are, availability people can trust, and booking direct made easier than the big platforms.",
      image: {
        src: "/images/home/testimonials-banner-rocket.png",
        width: 331,
        height: 489,
        alt: "3D rocket",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "booking",
        icon: icon("calendar"),
        title: "Direct booking",
        description: "Fewer fees to the big platforms",
      },
      {
        id: "places",
        icon: icon("map-pin"),
        title: "Places shown",
        description: "Rooms, trips and the local area",
      },
      {
        id: "languages",
        icon: icon("globe"),
        title: "Guests worldwide",
        description: "Currencies and languages",
      },
    ],
    problems: {
      title: "Where travel sites lose bookings",
      intro:
        "The same four problems come up with almost every travel and hospitality business we talk to. Here is what we do about each one.",
      items: [
        {
          id: "platform-fees",
          title: "Most bookings go through the big platforms",
          fix: "Booking direct made quick and clear, with the reasons to book with you shown on every page.",
        },
        {
          id: "looks",
          title: "The site doesn't look as good as the place",
          fix: "Large photos and video, laid out to show rooms, trips and the area the way guests will see them.",
        },
        {
          id: "availability",
          title: "Guests can't see what's available",
          fix: "Live availability and prices linked to your booking system, so nobody has to email to ask.",
        },
        {
          id: "questions",
          title: "The same questions fill your inbox",
          fix: "Travel, amenities and policies answered on the page, before guests think to ask.",
        },
      ],
    },
    builds: {
      title: "What we build for travel and hospitality",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "booking",
          icon: icon("calendar"),
          title: "Booking engine",
          description: "Live availability and prices, booked direct.",
        },
        {
          id: "rooms",
          icon: icon("key"),
          title: "Rooms & trips",
          description: "A page for each room, trip or package.",
        },
        {
          id: "area",
          icon: icon("map-pin"),
          title: "Local guides",
          description: "The area, getting there and things to do.",
        },
        {
          id: "languages",
          icon: icon("globe"),
          title: "Languages",
          description: "Translated pages and local currencies.",
        },
        {
          id: "reviews",
          icon: icon("heart"),
          title: "Guest reviews",
          description: "Reviews pulled in and shown where guests decide.",
        },
        {
          id: "offers",
          icon: icon("megaphone"),
          title: "Offers & emails",
          description: "Direct-booking offers and guest emails set up.",
        },
      ],
    },
    proof: {
      label: "Casa Botanica Panama",
      title: "Boutique villa website with a custom booking system",
      image: {
        src: "/images/services/casabotanica-custom-app-casestudy.png",
        alt: "Casa Botanica villa website on a laptop",
        className: "object-cover",
      },
      href: "/work/casa-botanica",
      stats: [
        { id: "industry", label: "Industry:", text: "Travel & Hospitality" },
        { id: "service", label: "Service:", text: "Website design & build" },
        { id: "platform", label: "Built on:", text: "WordPress" },
      ],
    },
    process: {
      title: ["How a travel", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your stays or trips, your guests and how they book today.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your booking system, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Running more than one property or tour?",
      text: "One site with a home for each property or trip, all sharing one booking system. We'll tell you how it fits.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: [
        "Losing guests to the big platforms?",
        "We'll show you why, for free.",
      ],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "booking",
        question: "Can you connect our booking system?",
        answer:
          "Usually, yes. We work with the booking or channel manager you use, or build custom booking where it fits better.",
      },
      {
        id: "direct",
        question: "Can the site help us get more direct bookings?",
        answer:
          "That's the aim. A quick booking flow and clear reasons to book direct make it easier than the big platforms.",
      },
      {
        id: "languages",
        question: "Can the site be in more than one language?",
        answer:
          "Yes. We can add translated pages and local currencies for guests from abroad.",
      },
      {
        id: "photos",
        question: "Can you help with photos and video?",
        answer:
          "We design around great imagery and can advise on what to shoot so the site shows the place at its best.",
      },
      {
        id: "reviews",
        question: "Can you show our guest reviews?",
        answer:
          "Yes. We pull in reviews from the platforms you use and show them where guests decide.",
      },
      {
        id: "edit",
        question: "Can we update prices and offers ourselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so offers go live without us.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "travel website?"],
  },

  {
    slug: "driving-schools",
    hero: {
      gradient: "Driving school websites",
      rest: "that fill lessons.",
      subtitle:
        "Prices and areas made clear, instructors learners can trust, and lessons booked online in a few taps from a phone.",
      image: {
        src: "/images/services/arrow-growth-hero.png",
        width: 561,
        height: 286,
        alt: "3D rising arrow",
      },
      card: defaultHeroCard,
    },
    features: [
      {
        id: "booking",
        icon: icon("calendar"),
        title: "Online booking",
        description: "Lessons booked from any phone",
      },
      {
        id: "areas",
        icon: icon("map-pin"),
        title: "Local areas",
        description: "A page for each area covered",
      },
      {
        id: "prices",
        icon: icon("pound-coin"),
        title: "Clear prices",
        description: "Lessons and packages up front",
      },
    ],
    problems: {
      title: "Where driving school sites lose learners",
      intro:
        "The same four problems come up with almost every driving school we talk to. Here is what we do about each one.",
      items: [
        {
          id: "booking",
          title: "Booking means calls and messages",
          fix: "Online booking for lessons and packages, so learners book when they're ready, not when you're free.",
        },
        {
          id: "prices",
          title: "Learners can't find your prices",
          fix: "Lessons, packages and intensive courses priced clearly, with what's included spelled out.",
        },
        {
          id: "local",
          title: "Local learners don't find you",
          fix: "A page for each area and test centre you cover, set up to show in local search.",
        },
        {
          id: "instructors",
          title: "Learners don't know who'll teach them",
          fix: "Instructor profiles with experience, pass rates and reviews, so learners and parents feel safe booking.",
        },
      ],
    },
    builds: {
      title: "What we build for driving schools",
      cta: {
        label: "See our web services",
        href: "/services/website-design-development",
      },
      items: [
        {
          id: "booking",
          icon: icon("calendar"),
          title: "Lesson booking",
          description: "Lessons and packages booked and paid for online.",
        },
        {
          id: "prices",
          icon: icon("pound-coin"),
          title: "Prices & packages",
          description: "Clear prices for lessons, blocks and intensives.",
        },
        {
          id: "areas",
          icon: icon("map-pin"),
          title: "Area pages",
          description: "A page for each area and test centre you cover.",
        },
        {
          id: "instructors",
          icon: icon("person"),
          title: "Instructor profiles",
          description:
            "Experience, pass rates and reviews for each instructor.",
        },
        {
          id: "join",
          icon: icon("car"),
          title: "Instructor recruitment",
          description: "A route for instructors who want to join you.",
        },
        {
          id: "google",
          icon: icon("google"),
          title: "Google profile",
          description: "Your Google Business Profile set up to match the site.",
        },
      ],
    },
    proof: {
      label: "Drive UK",
      title: "Complete Website Redesign for Drive UK Services",
      image: {
        src: "/images/services/driveuk-custom-app-casestudy.png",
        alt: "Drive UK Services website on a laptop",
        className: "object-cover",
      },
      href: "/work",
      stats: [
        { id: "industry", label: "Industry:", text: "Driving Schools" },
        { id: "service", label: "Service:", text: "Redesign & rebrand" },
        { id: "platform", label: "Built on:", text: "WordPress" },
      ],
    },
    process: {
      title: ["How a driving school", "site project runs"],
      subtitle: processSubtitle,
      steps: [
        {
          title: "Discovery & sitemap",
          description:
            "We map your lessons, areas, instructors and how learners book today.",
        },
        {
          title: "Design in Figma",
          description:
            "You see real pages, not mood boards, and sign off each one.",
        },
        {
          title: "Build & connect",
          description:
            "Built, linked to your booking system, and tested on real phones.",
        },
        {
          title: "Launch & training",
          description:
            "We go live, train your team and fix anything for 3 months.",
        },
      ],
    },
    banner: {
      title: "Growing a team of instructors?",
      text: "One site for learners and for instructors who want to join you, with bookings shared across the team. We'll show you how.",
      ctaLabel: "Book a free call",
    },
    testimonialsBanner: {
      lines: ["Learners not booking online?", "We'll show you why, for free."],
      ctaLabel: "Free audit",
      href: "/website-review",
    },
    faqs: [
      {
        id: "booking",
        question: "Can learners book and pay online?",
        answer:
          "Yes. We can add online booking and payment for lessons and packages that works with your diary.",
      },
      {
        id: "areas",
        question: "Can we have a page for each area we cover?",
        answer:
          "Yes. Each area and test centre gets its own page, written for that place, to help you show in local search.",
      },
      {
        id: "instructors",
        question: "Can each instructor have a profile?",
        answer:
          "Yes. Each instructor can have a profile with their experience, areas and reviews.",
      },
      {
        id: "recruit",
        question: "Can the site help us recruit instructors?",
        answer:
          "Yes. We can add a section for instructors who want to join you, with its own application form.",
      },
      {
        id: "prices",
        question: "Can we change prices ourselves?",
        answer:
          "Yes. You get a simple admin and a short training session, so prices and offers don't need us.",
      },
      {
        id: "reviews",
        question: "Can you show our reviews and pass rates?",
        answer:
          "Yes. We pull in reviews from the platforms you use and show them next to the booking button.",
      },
      supportFaq,
    ],
    footerTitle: ["Planning a new", "driving school website?"],
  },
];

export const getIndustryDetail = (slug) =>
  industryDetails.find((industry) => industry.slug === slug);
