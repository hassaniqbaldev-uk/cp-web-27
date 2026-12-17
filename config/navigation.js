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
