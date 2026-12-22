import {
  HiArrowTrendingUp,
  HiBanknotes,
  HiBuildingStorefront,
  HiCodeBracketSquare,
  HiCpuChip,
  HiCursorArrowRays,
  HiMagnifyingGlass,
  HiMegaphone,
  HiPaintBrush,
  HiPencilSquare,
  HiPrinter,
  HiRectangleGroup,
  HiShoppingBag,
  HiShoppingCart,
  HiSparkles,
  HiUserGroup,
} from "react-icons/hi2";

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
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Solution One", href: "/solutions/solution-one" },
      { label: "Solution Two", href: "/solutions/solution-two" },
      { label: "Solution Three", href: "/solutions/solution-three" },
    ],
  },
  {
    label: "Work",
    href: "/work",
  },
  {
    label: "Industries",
    href: "/solutions/by-sector",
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
          iconSrc: "/icons/menu-monitor.svg",
        },
        {
          label: "Ecommerce",
          description: "Online shops that sell more",
          href: "/services/ecommerce",
          icon: HiShoppingCart,
        },
        {
          label: "Shopify",
          description: "Stores built to sell",
          href: "/services/shopify",
          icon: HiShoppingBag,
        },
        {
          label: "WooCommerce",
          description: "Shops that run on WordPress",
          href: "/services/woocommerce",
          icon: HiBuildingStorefront,
        },
        {
          label: "WordPress",
          description: "Sites your team can edit",
          href: "/services/wordpress",
          icon: HiPencilSquare,
        },
        {
          label: "Webflow",
          description: "Design-led sites, easy to run",
          href: "/services/webflow",
          icon: HiPaintBrush,
        },
        {
          label: "Custom App Development",
          description: "Portals, tools and platforms",
          href: "/services/custom-app-development",
          icon: HiCodeBracketSquare,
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
          icon: HiMagnifyingGlass,
        },
        {
          label: "CRO",
          description: "Turn more visits into sales",
          href: "/services/cro",
          icon: HiCursorArrowRays,
        },
        {
          label: "Google Ads",
          description: "Search ads that pay their way",
          href: "/services/google-ads",
          icon: HiMegaphone,
        },
        {
          label: "Meta Ads",
          description: "Facebook and Instagram campaigns",
          href: "/services/meta-ads",
          icon: HiUserGroup,
        },
        {
          label: "Paid Media",
          description: "Ad spend across every channel",
          href: "/services/paid-media",
          icon: HiBanknotes,
        },
        {
          label: "Growth & Support",
          description: "Monthly improvements after launch",
          href: "/services/growth-support",
          icon: HiArrowTrendingUp,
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
          icon: HiSparkles,
        },
        {
          label: "UI/UX Design",
          description: "Interfaces people enjoy using",
          href: "/services/ui-ux-design",
          icon: HiRectangleGroup,
        },
        {
          label: "Print & Events",
          description: "Print, signage and event pieces",
          href: "/services/print-events",
          icon: HiPrinter,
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
          icon: HiCpuChip,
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
      { label: "Sitemap", href: "/sitemap" },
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
    id: "solution",
    title: "Solution",
    links: [
      { label: "By Sector", href: "/solutions/by-sector" },
      { label: "By Goal", href: "/solutions/by-goal" },
    ],
  },
];
