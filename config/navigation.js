// Links listed per menu before a "View all" link: Industries in the desktop
// panel, mobile menu and footer, and Services in the mobile menu.
export const VISIBLE_MENU_LINKS = 6;

export const mainNavigation = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Branding", href: "/services/branding" },
      {
        label: "Website Design & Development",
        href: "/services/website-design-development",
      },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "SEO", href: "/services/seo" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Growth & Support", href: "/services/growth-support" },
      { label: "CRO", href: "/services/cro" },
      { label: "Ecommerce", href: "/services/ecommerce" },
      { label: "WordPress", href: "/services/wordpress" },
      { label: "WooCommerce", href: "/services/woocommerce" },
      { label: "Shopify", href: "/services/shopify" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Print & Events", href: "/services/print-events" },
      { label: "Webflow", href: "/services/webflow" },
      { label: "Paid Media", href: "/services/paid-media" },
      {
        label: "Custom App Development",
        href: "/services/custom-app-development",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Recruitment & Staffing",
        href: "/industries/recruitment-staffing",
      },
      { label: "Ecommerce & Retail", href: "/industries/ecommerce-retail" },
      {
        label: "Trades & Home Services",
        href: "/industries/trades-home-services",
      },
      { label: "Health & Wellbeing", href: "/industries/health-wellbeing" },
      {
        label: "Professional Services",
        href: "/industries/consultants-professional-services",
      },
      { label: "Tech & B2B", href: "/industries/tech-b2b" },
      {
        label: "Charities & Non-profits",
        href: "/industries/charities-non-profits",
      },
      { label: "Travel & Hospitality", href: "/industries/travel-hospitality" },
      { label: "Driving Schools", href: "/industries/driving-schools" },
    ],
  },
  {
    label: "Work",
    href: "/work",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "About",
    href: "/about",
  },
];

// The Services mega menu in the desktop header. Web & Ecommerce follows the
// Figma design; the other three groups list the existing service pages.
// Placeholder: the one-liners under Growth, Brand and AI items are stand-ins
// until the final copy arrives.
// Each page's icon is a duotone icon from public/images/common/stat-icons,
// also used on the services listing cards.
export const servicesMenu = {
  categories: [
    {
      id: "web-ecommerce",
      title: "Web & Ecommerce",
      description: "Sites and shops that load fast and sell.",
      icon: "/images/home/web-ecommerce-icon.svg",
      iconWidth: 30.863,
      iconHeight: 28.784,
      items: [
        {
          label: "Web Design & Development",
          description: "Custom sites built to convert",
          href: "/services/website-design-development",
          icon: "/images/common/stat-icons/layout.svg",
        },
        {
          label: "Ecommerce",
          description: "Online shops that sell more",
          href: "/services/ecommerce",
          icon: "/images/common/stat-icons/cart.svg",
        },
        {
          label: "Shopify",
          description: "Stores built to sell",
          href: "/services/shopify",
          icon: "/images/common/stat-icons/basket.svg",
        },
        {
          label: "WooCommerce",
          description: "Shops that run on WordPress",
          href: "/services/woocommerce",
          icon: "/images/common/stat-icons/pound-coin.svg",
        },
        {
          label: "WordPress",
          description: "Sites your team can edit",
          href: "/services/wordpress",
          icon: "/images/common/stat-icons/document.svg",
        },
        {
          label: "Webflow",
          description: "Design-led sites, easy to run",
          href: "/services/webflow",
          icon: "/images/common/stat-icons/monitor.svg",
        },
        {
          label: "Custom App Development",
          description: "Portals, tools and platforms",
          href: "/services/custom-app-development",
          icon: "/images/common/stat-icons/chip.svg",
        },
      ],
    },
    {
      id: "growth-performance",
      title: "Growth & Performance",
      description: "SEO, CRO and ads that bring the right people.",
      icon: "/images/home/growth-performance-icon.svg",
      iconWidth: 26.975,
      iconHeight: 30.615,
      items: [
        {
          label: "SEO",
          description: "Get found by the right searches",
          href: "/services/seo",
          icon: "/images/common/stat-icons/search.svg",
        },
        {
          label: "CRO",
          description: "Turn more visits into sales",
          href: "/services/cro",
          icon: "/images/common/stat-icons/target.svg",
        },
        {
          label: "Google Ads",
          description: "Search ads that pay their way",
          href: "/services/google-ads",
          icon: "/images/common/stat-icons/globe.svg",
        },
        {
          label: "Meta Ads",
          description: "Facebook and Instagram campaigns",
          href: "/services/meta-ads",
          icon: "/images/common/stat-icons/megaphone.svg",
        },
        {
          label: "Paid Media",
          description: "Ad spend across every channel",
          href: "/services/paid-media",
          icon: "/images/common/stat-icons/chart-up.svg",
        },
        {
          label: "Growth & Support",
          description: "Monthly improvements after launch",
          href: "/services/growth-support",
          icon: "/images/common/stat-icons/refresh.svg",
        },
      ],
    },
    {
      id: "brand-experience",
      title: "Brand & Experience",
      description: "Branding, UI/UX and print that feel like you.",
      icon: "/images/home/brand-experience-icon.svg",
      iconWidth: 32.385,
      iconHeight: 32.586,
      items: [
        {
          label: "Branding",
          description: "Logos and brand systems",
          href: "/services/branding",
          icon: "/images/common/stat-icons/pencil.svg",
        },
        {
          label: "UI/UX Design",
          description: "Interfaces people enjoy using",
          href: "/services/ui-ux-design",
          icon: "/images/common/stat-icons/person.svg",
        },
        {
          label: "Print & Events",
          description: "Print, signage and event pieces",
          href: "/services/print-events",
          icon: "/images/common/stat-icons/printer.svg",
        },
      ],
    },
    {
      id: "ai-automation",
      title: "AI & Automation",
      description: "Less admin, faster replies, joined-up tools.",
      icon: "/images/home/ai-automation-icon.svg",
      iconWidth: 27.165,
      iconHeight: 34.471,
      items: [
        {
          label: "AI & Automation",
          description: "Workflows, agents and integrations",
          href: "/services/ai-automation",
          icon: "/images/common/stat-icons/chat.svg",
        },
      ],
    },
  ],
  cta: {
    title: "Not sure",
    titleSecondLine: "which service you need?",
    description: "We'll look at your site and point you to the right one.",
    label: "book a 15-min call",
  },
};

// The Industries mega menu in the desktop header, from the Figma design:
// sectors on the left, the active sector's summary on the right.
// Placeholder: the Figma design only has copy for Education & Colleges, which
// has no page yet. Each sector's one-liner comes from the industries listing
// and its checklist from "What we build" on its page, until the final copy
// arrives.
const sector = (slug, title, icon, iconWidth, iconHeight, rest) => ({
  id: slug,
  title,
  icon: `/images/industries/${icon}.svg`,
  iconWidth,
  iconHeight,
  href: `/industries/${slug}`,
  ...rest,
});

export const industriesMenu = {
  layout: "sectors",
  categories: [
    sector("recruitment-staffing", "Recruitment & Staffing", "team", 54, 54, {
      // The team icon is drawn in white; flip it so it shows on the white circle.
      iconInvert: true,
      description:
        "Sites that win clients and candidates, with jobs, CV upload and compliance up front.",
      listTitle: "What we usually do for recruiters",
      items: [
        "Job board & search",
        "CV upload & apply",
        "Request staff",
        "Sector & office",
        "ATS & CRM links",
        "Google for Jobs",
      ],
      linkLabel: "see the recruitment page",
    }),
    sector("ecommerce-retail", "Ecommerce & Retail", "basket", 46, 54, {
      description:
        "Shopify and WooCommerce shops that turn browsers into buyers.",
      listTitle: "What we usually do for online shops",
      items: [
        "Product pages",
        "Checkout",
        "Collections & search",
        "Stock & orders",
        "Reviews & trust",
        "Emails & offers",
      ],
      linkLabel: "see the ecommerce page",
    }),
    sector("trades-home-services", "Trades & Home Services", "house", 49, 50, {
      description: "Sites that get the phone ringing and quotes booked in.",
      listTitle: "What we usually do for trades",
      items: [
        "Service pages",
        "Area pages",
        "Quote forms",
        "Online booking",
        "Reviews & badges",
        "Google profile",
      ],
      linkLabel: "see the trades page",
    }),
    sector("health-wellbeing", "Health & Wellbeing", "heart", 50, 45, {
      description: "Calm, trustworthy sites that make booking easy.",
      listTitle: "What we usually do for clinics",
      items: [
        "Online booking",
        "Treatment pages",
        "Practitioner profiles",
        "Secure forms",
        "Clinic locations",
        "Reviews & results",
      ],
      linkLabel: "see the health page",
    }),
    sector(
      "consultants-professional-services",
      "Professional Services",
      "chat",
      47,
      48,
      {
        description: "Clear, compliant sites for firms that run on trust.",
        listTitle: "What we usually do for consultants",
        items: [
          "Service pages",
          "Case studies",
          "Team profiles",
          "Call booking",
          "Insights & guides",
          "CRM links",
        ],
        linkLabel: "see the professional services page",
      },
    ),
    sector("tech-b2b", "Tech & B2B", "gear", 48, 45, {
      description: "Explain complex products simply and bring in better leads.",
      listTitle: "What we usually do for tech firms",
      items: [
        "Product pages",
        "Solution pages",
        "Case studies",
        "Demo requests",
        "Integrations",
        "Security & trust",
      ],
      linkLabel: "see the tech & B2B page",
    }),
    sector("charities-non-profits", "Charities & Non-profits", "care", 52, 45, {
      description:
        "Accessible sites that grow sign-ups, donations and support.",
      listTitle: "What we usually do for charities",
      items: [
        "Donation forms",
        "Appeal pages",
        "Impact stories",
        "Volunteer sign-up",
        "Events",
        "Get help pages",
      ],
      linkLabel: "see the charities page",
    }),
    sector("travel-hospitality", "Travel & Hospitality", "plane", 61, 45, {
      description: "More direct bookings and less reliance on booking sites.",
      listTitle: "What we usually do for travel brands",
      items: [
        "Booking engine",
        "Rooms & trips",
        "Local guides",
        "Languages",
        "Guest reviews",
        "Offers & emails",
      ],
      linkLabel: "see the travel page",
    }),
    sector("driving-schools", "Driving Schools", "car", 73, 55, {
      description: "Local pages and price checks that fill the diary.",
      listTitle: "What we usually do for driving schools",
      items: [
        "Lesson booking",
        "Prices & packages",
        "Area pages",
        "Instructor profiles",
        "Instructor recruitment",
        "Google profile",
      ],
      linkLabel: "see the driving schools page",
    }),
  ],
  cta: {
    title: "Don’t see your sector?",
    description: "We work across most industries. Tell us about yours.",
    label: "book a 15-min call",
  },
};

export const contactPhone = {
  label: "0161 820 2667",
  href: "tel:+441618202667",
  // WhatsApp needs the international number with no + or spaces.
  whatsapp: "441618202667",
};

export const footerNavigation = [
  {
    id: "quick-links",
    title: "Quick links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  {
    id: "services",
    title: "Services",
    links: [
      {
        label: "Web & Ecommerce",
        href: "/services/website-design-development",
      },
      { label: "Brand & Experience", href: "/services/branding" },
      { label: "Growth & Performance", href: "/services/growth-support" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
  },
  {
    id: "legal",
    title: "Legal",
    links: [
      { label: "Legal Hub", href: "/legal" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Cookies Policy", href: "/legal/cookies-policy" },
    ],
  },
  {
    id: "industries",
    title: "Industries",
    // The same six sectors as the header menus, then the full list.
    links: [
      ...mainNavigation
        .find(({ href }) => href === "/industries")
        .children.slice(0, VISIBLE_MENU_LINKS),
      { label: "View all industries", href: "/industries" },
    ],
  },
];
