import { BOOK_CALL_HREF } from "@/lib/cal";
import {
  Ban,
  CalendarClock,
  CalendarDays,
  CircleArrowUp,
  Clock,
  Code2,
  Compass,
  FileCheck,
  ClipboardList,
  LifeBuoy,
  Mail,
  Monitor,
  MessageSquare,
  Palette,
  Phone,
  TrendingUp,
  UserRoundCheck,
  Workflow,
} from "lucide-react";
import {
  HiChartBar,
  HiCircleStack,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineCurrencyPound,
  HiOutlineMapPin,
  HiOutlineUserGroup,
  HiOutlineXCircle,
  HiShoppingCart,
  HiUsers,
  HiLink,
} from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { FaMeta, FaShopify, FaWebflow, FaWordpress } from "react-icons/fa6";
import {
  LuCircleUserRound,
  LuCoins,
  LuFileText,
  LuFolderCode,
  LuLocateFixed,
  LuMeh,
  LuMessageSquareText,
  LuNavigation,
  LuPanelBottom,
  LuPanelsTopLeft,
  LuRoute,
  LuSearchCheck,
  LuShieldCheck,
  LuSiren,
  LuSquarePlay,
  LuStar,
  LuTarget,
  LuToggleLeft,
  LuTriangleAlert,
  LuZap,
} from "react-icons/lu";
import { SiWoo } from "react-icons/si";
import { contactPhone } from "./navigation";
import { RiFileEditFill } from "react-icons/ri";
import { TbChartBarPopular, TbMessageStar } from "react-icons/tb";

// Work cards on the home hero.
export const heroPopovers = [
  {
    id: "tycoon",
    title: "Tycoon",
    href: "/work/tycoon",
    image: "/images/home/tycoon-hero-popover.jpg",
    className: "right-[150px] top-[40px] max-xl:right-[27%] max-xl:top-[7%]",
    squareClassName: "size-[8px] bg-white",
    orientation: "bottom",
  },
  {
    id: "sunbox-campers",
    title: "Sunbox Campers",
    href: "/work/sunbox",
    image: "/images/home/sunbox-hero-popover.jpg",
    className: "left-[150px] top-[50px] max-xl:left-[27%] max-xl:top-[8.5%]",
    squareClassName: "size-[8px] bg-white",
    orientation: "bottom",
  },
  {
    id: "smokey-carter",
    title: "The Smokey Carter",
    href: "/work/smokey-carter",
    image: "/images/home/smokey-hero-popover.jpg",
    className:
      "left-[70px] bottom-[290px] max-xl:left-[12.5%] max-xl:bottom-[49%]",
    squareClassName: "size-[8px] bg-white",
    orientation: "bottom",
  },
  {
    id: "casa-botanica",
    title: "Casa Botanica",
    href: "/work/casa-botanica",
    image: "/images/home/casa-popover-img.png",
    className:
      "right-[70px] bottom-[290px] max-xl:right-[12.5%] max-xl:bottom-[49%]",
    squareClassName: "size-[8px] bg-white",
    orientation: "bottom",
  },
];

// Clutch badge, rating lines and logo are hidden until there's a public Clutch
// profile to link to. Set to true to bring them all back.
export const SHOW_CLUTCH = false;

export const heroBadges = [
  {
    id: "clutch",
    src: "/images/home/clutch-logo.png",
    alt: "Clutch reviews",
    width: 110,
    height: 30,
  },
  {
    id: "wordpress-partner",
    src: "/images/home/wp-partner-logo.png",
    alt: "WordPress partner",
    width: 95,
    height: 35,
  },
  {
    id: "shopify-partner",
    src: "/images/home/shopify-partner-logo.png",
    alt: "Shopify partner",
    width: 83,
    height: 30,
  },
];

export const clientLogos = [
  {
    id: "casabotanica",
    src: "/images/home/casa-logo.png",
    alt: "Casabotanica Client",
    href: "/work/casa-botanica",
    width: 141,
    height: 30,
    className: "w-[141px] h-[30px]",
  },
  {
    id: "ivy-duke",
    src: "/images/home/ivy-duke-logo.png",
    alt: "Ivy & Duke Client",
    href: "/work/ivy-duke",
    width: 94,
    height: 45,
    className: "w-[94px] h-[45px]",
  },
  {
    id: "fultons",
    src: "/images/home/fultons-logo.png",
    alt: "Fultons Client",
    href: "/work",
    width: 91,
    height: 21,
    className: "w-[91px] h-[21px]",
  },
  {
    id: "game-art-brain",
    src: "/images/home/game-art-logo.png",
    alt: "Game Art Brain Client",
    href: "/work",
    width: 73,
    height: 34,
    className: "w-[73px] h-[34px]",
  },
  {
    id: "ayoa",
    src: "/images/home/ayoa-logo.png",
    alt: "Ayoa Client",
    href: "/work",
    width: 95,
    height: 29,
    className: "w-[95px] h-[29px]",
  },
  {
    id: "peter-jones-foundation",
    src: "/images/home/peter-jones-logo.png",
    alt: "Peter Jones Foundation Client",
    href: "/work",
    width: 113,
    height: 35,
    className: "w-[113px] h-[35px]",
  },
];

export const heroStats = [
  {
    id: "google-ai",
    icon: "/images/common/stat-icons/globe.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Google & AI",
    description: "Show up when people search on Google or ask AI.",
  },
  {
    id: "more-revenue",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "More revenue",
    description: "Websites and online stores that are easy to buy from.",
  },
  {
    id: "ongoing-support",
    icon: "/images/common/stat-icons/chart-up.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Ongoing support",
    description: "We stay after launch to fix, update and improve your site.",
  },
];

export const caseStudyMetrics = [
  {
    id: "baseline",
    label: "Baseline",
    labelClassName: "bg-blue",
    value: "9 in 10",
    valueClassName: "text-white",
    description: "Product viewers left without adding anything to the basket",
  },
  {
    id: "change",
    label: "Change",
    labelClassName: "bg-orange",
    value: "49 fixes",
    valueClassName: "text-white",
    description:
      "Across 10 workstreams in about a week: buy box, checkout, speed, reviews, email",
  },
  {
    id: "result",
    label: "Result",
    labelClassName: "bg-dark-pink",
    value: "+16%",
    valueClassName:
      "bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text text-transparent pr-[5px]",
    description: "Revenue in the first full week, with the same sale running",
  },
];

export const caseStudyStats = [
  {
    id: "google-reviews",
    icon: "/images/home/google-icon.svg",
    iconAlt: "Google",
    width: 28,
    height: 30,
    iconBgClassName: "bg-white",
    value: "0 → 146",
    description: "Google review stars",
  },
  {
    id: "homepage-size",
    icon: "/images/home/storage-icon.svg",
    iconAlt: "",
    width: 28,
    height: 26,
    iconBgClassName: "bg-orange",
    value: "9.4 MB → 0.7 MB",
    description: "Homepage",
  },
  {
    id: "add-ons",
    icon: "/images/home/addon-icon.svg",
    iconAlt: "",
    width: 25,
    height: 28,
    iconBgClassName: "bg-blue",
    value: "8.3%",
    description: "of orders now include an add-on",
  },
];

export const brandLogos = [
  {
    id: "game-art-brain",
    src: "/images/home/game-art-brain-logo-dark.png",
    alt: "Game Art Brain",
    href: "/work",
    width: 73,
    height: 34,
  },
  {
    id: "ayoa",
    src: "/images/home/ayoa-logo-dark.png",
    alt: "Ayoa",
    href: "https://www.ayoa.com/",
    width: 95,
    height: 29,
  },
  {
    id: "peter-jones-foundation",
    src: "/images/home/peter-jones-foundation-logo-dark.png",
    alt: "Peter Jones Foundation",
    href: "/work",
    width: 113,
    height: 35,
  },
  {
    id: "ivy-duke",
    src: "/images/home/ivy-duke-logo-dark.png",
    alt: "Ivy & Duke",
    href: "https://ivyandduke.co.uk/",
    width: 94,
    height: 45,
  },
  {
    id: "fultons",
    src: "/images/home/fultons-logo-dark.png",
    alt: "Fultons",
    href: "https://fultonjewellery.co.uk/",
    width: 91,
    height: 21,
  },
  {
    id: "casabotanica",
    src: "/images/home/casabotanica-logo-dark.png",
    alt: "Casa Botanica",
    href: "https://www.casabotanicapanama.com/",
    width: 141,
    height: 30,
  },
];

export const aboutQuote =
  "I started CreativePixels at 13 to make a difference. That same drive still runs through the team today: creating work that’s thoughtful and well designed.";

export const teamMembers = [
  {
    id: "team-one",
    src: "/images/home/team-one.jpg",
    name: "Team Member One",
    width: 130,
    height: 130,
  },
  {
    id: "team-two",
    src: "/images/home/team-two.jpg",
    name: "Team Member Two",
    width: 130,
    height: 130,
  },
  {
    id: "team-three",
    src: "/images/home/team-three.jpg",
    name: "Team Member Three",
    width: 130,
    height: 130,
  },
  {
    id: "team-four",
    src: "/images/home/team-four.jpg",
    name: "Team Member Four",
    width: 130,
    height: 130,
  },
  {
    id: "team-five",
    src: "/images/home/team-five.jpg",
    name: "Team Member Five",
    width: 130,
    height: 130,
  },
  {
    id: "team-six",
    src: "/images/home/team-six.jpg",
    name: "Team Member Six",
    width: 130,
    height: 130,
  },

  {
    id: "team-seven",
    src: "/images/home/team-seven.jpg",
    name: "Team Member Seven",
    width: 130,
    height: 130,
  },
];

export const serviceDisciplines = [
  {
    id: "web-ecommerce",
    triggerIcon: "/images/home/web-ecommerce-icon.svg",
    title: "Web & Ecommerce",
    categories: ["Websites", "Ecommerce", "Custom Apps"],
    iconClassName: "text-[#49B277]",
    dotClassName: "bg-[#49B277]",
    bgClassName: "bg-[#49B277]/10",
    ctaHoverClassName: "hover:bg-[#49B277]",
    detail: {
      highlights: [
        { id: "web-ecommerce-payments", text: "Staged payments" },
        { id: "web-ecommerce-guarantee", text: "3-month guarantee" },
      ],
      title: "Websites, stores and apps built to sell.",
      subtitle:
        "From business websites to online stores and custom software, we design and build around your customers, goals and systems. Not a favourite template or technology.",
      features: [
        "Web Design",
        "WordPress",
        "Ecommerce",
        "WooCommerce",
        "Shopify",
        "Custom Software",
      ],
      pricing: [
        { id: "web-ecommerce-web", label: "Websites from", price: "£1,500" },
        {
          id: "web-ecommerce-stores",
          label: "Stores from",
          price: "£3,500",
        },
        { id: "web-ecommerce-apps", label: "Apps from", price: "£5,000" },
      ],
      cta: { label: "Explore Web & Ecommerce", href: "/services/ecommerce" },
    },
    featured: {
      image: "/images/home/peter-jones-foundation-service-img.png",
      imageAlt: "Tycoon project",
      width: 440,
      height: 536,
      label: "Featured project",
      title: "Tycoon",
      categories: ["Web Design", "WordPress"],
      href: "/work/tycoon",
    },
  },
  {
    id: "brand-experience",
    triggerIcon: "/images/home/brand-experience-icon.svg",
    title: "Brand & Experience",
    categories: ["Branding", "UI/UX Design", "Digital Identity"],
    iconClassName: "text-[#3078FF]",
    dotClassName: "bg-[#3078FF]",
    bgClassName: "bg-[#3078FF]/10",
    ctaHoverClassName: "hover:bg-[#3078FF]",
    detail: {
      highlights: [
        {
          id: "brand-experience-direction",
          text: "You approve the direction first",
        },
        { id: "brand-experience-files", text: "You own every file" },
      ],
      title: "Brands and journeys people trust.",
      subtitle:
        "We shape how your business looks, sounds and works on screen, from a brand refresh to a full redesign of your site or app. So people get it quickly and want to buy.",
      features: [
        "Brand refresh",
        "Full brand identity",
        "UI/UX redesign",
        "Wireframes and prototypes",
        "Monthly design support",
      ],
      pricing: [
        {
          id: "brand-experience-branding",
          label: "Branding from",
          price: "£1,000",
        },
        {
          id: "brand-experience-identity",
          label: "Full identity from",
          price: "£2,500",
        },
        {
          id: "brand-experience-uiux",
          label: "UI/UX from",
          price: "£1,500",
        },
      ],
      cta: { label: "Explore Brand & Experience", href: "/services/branding" },
    },
    featured: {
      image: "/images/home/sunbox-service-img.png",
      imageAlt: "Sunbox Campers project",
      width: 440,
      height: 536,
      label: "Featured project",
      title: "Sunbox Campers",
      categories: ["WordPress"],
      href: "/work/sunbox",
    },
  },
  {
    id: "growth-performance",
    triggerIcon: "/images/home/growth-performance-icon.svg",
    title: "Growth & Performance",
    categories: ["CRO", "SEO", "Paid Media", "Support"],
    iconClassName: "text-[#EC3593]",
    dotClassName: "bg-[#EC3593]",
    bgClassName: "bg-[#EC3593]/10",
    ctaHoverClassName: "hover:bg-[#EC3593]",
    detail: {
      highlights: [
        { id: "growth-performance-monthly", text: "Rolling monthly" },
        {
          id: "growth-performance-contracts",
          text: "No lock-in contracts",
        },
      ],
      title: "More visitors. More of them buying.",
      subtitle:
        "We help the right people find you, turn more of them into customers, and keep your site fast, safe and up to date. Measured against a baseline we agree at the start.",
      features: ["SEO", "CRO", "Growth & Support", "Paid Media"],
      pricing: [
        {
          id: "growth-performance-seo",
          label: "SEO from",
          price: "£500",
          suffix: "a month",
        },
        {
          id: "growth-performance-cro",
          label: "CRO review from",
          price: "£750",
        },
        {
          id: "growth-performance-support",
          label: "Support from",
          price: "£300",
          suffix: "a month",
        },
      ],
      cta: {
        label: "Explore Growth & Performance",
        href: "/services/growth-support",
      },
    },
    featured: {
      image: "/images/home/drive-uk-service-img.png",
      imageAlt: "Drive UK project",
      width: 440,
      height: 536,
      label: "Featured project",
      title: "Drive UK",
      categories: ["WordPress"],
      href: "/work/drive-uk",
    },
  },
  {
    id: "ai-automation",
    triggerIcon: "/images/home/ai-automation-icon.svg",
    title: "AI & Automation",
    categories: ["AI Agents", "Integration", "Workflows"],
    iconClassName: "text-[#EC9122]",
    dotClassName: "bg-[#EC9122]",
    bgClassName: "bg-[#EC9122]/10",
    ctaHoverClassName: "hover:bg-[#EC9122]",
    detail: {
      highlights: [
        { id: "ai-automation-workflow", text: "Start with one workflow" },
        { id: "ai-automation-live", text: "Live in 2 to 4 weeks" },
      ],
      title: "Less admin. Fewer mistakes.",
      subtitle:
        "We automate the repetitive work your team does every week, from leads and invoices to reports, and connect the tools you already use. We start with one workflow, so you see results before spending more.",
      features: [
        "Workflow automation",
        "AI agents and assistants",
        "System integrations",
        "Custom software",
      ],
      pricing: [
        {
          id: "ai-automation-first",
          label: "First automation from",
          price: "£1,500",
        },
        {
          id: "ai-automation-apps",
          label: "Custom apps from",
          price: "£5,000",
        },
        {
          id: "ai-automation-support",
          label: "Ongoing support from",
          price: "£300",
          suffix: "a month",
        },
      ],
      cta: {
        label: "Explore AI & Automation",
        href: "/services/ai-automation",
      },
    },
    featured: {
      image: "/images/home/smokey-carter-service-img.png",
      imageAlt: "Smokey Carter project",
      width: 440,
      height: 536,
      label: "Featured project",
      title: "Smokey Carter",
      categories: ["Woocommerce"],
      href: "/work/smokey-carter",
    },
  },
];

// One card per industry page. Hover colours cycle pink, blue, orange so no
// two neighbours match, even where the marquee loops back to the start.
export const whoWeHelpCards = [
  {
    id: "recruitment-staffing",
    href: "/industries/recruitment-staffing",
    icon: "/images/common/stat-icons/team.svg",
    iconWidth: 54,
    iconHeight: 54,
    title: (
      <>
        Recruitment <br /> and staffing
      </>
    ),
    description:
      "Sites that win clients and candidates, with jobs that are easy to find.",
    hoverClassName: "hover:bg-dark-pink active:bg-dark-pink",
  },
  {
    id: "ecommerce-retail",
    href: "/industries/ecommerce-retail",
    icon: "/images/common/stat-icons/basket.svg",
    iconWidth: 48,
    iconHeight: 54,
    title: (
      <>
        Ecommerce <br /> and retail
      </>
    ),
    description: "Shopify and WooCommerce shops built around the checkout.",
    hoverClassName: "hover:bg-blue active:bg-blue",
  },
  {
    id: "trades-home-services",
    href: "/industries/trades-home-services",
    icon: "/images/industries/house.svg",
    iconWidth: 49,
    iconHeight: 50,
    // Only a black version exists, so it is inverted to white.
    iconClassName: "invert",
    title: (
      <>
        Trades and <br /> home services
      </>
    ),
    description: "Quote forms and local pages that get the phone ringing.",
    hoverClassName: "hover:bg-orange active:bg-orange",
  },
  {
    id: "health-wellbeing",
    href: "/industries/health-wellbeing",
    icon: "/images/common/stat-icons/heart.svg",
    iconWidth: 54,
    iconHeight: 54,
    title: (
      <>
        Health and <br /> wellbeing
      </>
    ),
    description: "Calm, clear sites with booking that works on any phone.",
    hoverClassName: "hover:bg-dark-pink active:bg-dark-pink",
  },
  {
    id: "consultants-professional-services",
    href: "/industries/consultants-professional-services",
    icon: "/images/common/stat-icons/chat.svg",
    iconWidth: 54,
    iconHeight: 54,
    title: (
      <>
        Professional <br /> services
      </>
    ),
    description: "Clear, compliant sites with every enquiry sent to your CRM.",
    hoverClassName: "hover:bg-blue active:bg-blue",
  },
  {
    id: "tech-b2b",
    href: "/industries/tech-b2b",
    icon: "/images/common/stat-icons/gear.svg",
    iconWidth: 54,
    iconHeight: 54,
    title: (
      <>
        Tech <br /> and B2B
      </>
    ),
    description: "Complex products explained simply, and better demo requests.",
    hoverClassName: "hover:bg-orange active:bg-orange",
  },
  {
    id: "charities-non-profits",
    href: "/industries/charities-non-profits",
    icon: "/images/common/stat-icons/care.svg",
    iconWidth: 60,
    iconHeight: 52,
    title: (
      <>
        Charities and <br /> non-profits
      </>
    ),
    description: "Accessible sites that grow sign-ups, donations and support.",
    hoverClassName: "hover:bg-dark-pink active:bg-dark-pink",
  },
  {
    id: "travel-hospitality",
    href: "/industries/travel-hospitality",
    icon: "/images/industries/plane.svg",
    iconWidth: 61,
    iconHeight: 45,
    // Only a black version exists, so it is inverted to white.
    iconClassName: "invert",
    title: (
      <>
        Travel and <br /> hospitality
      </>
    ),
    description: "More direct bookings and less paid to booking sites.",
    hoverClassName: "hover:bg-blue active:bg-blue",
  },
  {
    id: "driving-schools",
    href: "/industries/driving-schools",
    icon: "/images/common/stat-icons/car.svg",
    iconWidth: 54,
    iconHeight: 54,
    title: (
      <>
        Driving <br /> schools
      </>
    ),
    description: "Price checks and area pages that fill the diary.",
    hoverClassName: "hover:bg-orange active:bg-orange",
  },
];

export const howWeWorkItems = [
  {
    id: "fixed-price",
    title: "Fixed price before we start",
    description:
      "No open-ended hourly billing. If the scope changes, we tell you first.",
  },
  {
    id: "ownership",
    title: "You own everything",
    description: "Code, files and accounts. No lock-in.",
  },
  {
    id: "honest-fit",
    title: "We'll tell you if it's not a fit",
    description: "Even if that means pointing you somewhere else.",
  },
  {
    id: "guarantee",
    title: "3-month guarantee",
    description:
      "Anything not right is fixed free. Then monthly plans if you want them.",
  },
];

// Not shown for now (removed from the How we work section); kept to bring back.
export const howWeWorkCaseStudy = {
  image: "/images/home/unicef-how-we-work-img.jpg",
  imageAlt: "Unicef fundraising campaign",
  logo: "/images/home/unicef-how-we-work-logo.png",
  logoAlt: "Unicef",
  logoWidth: 123,
  logoHeight: 29,
  title: "£478k",
  subtitle: "raised at one event",
  ctaLabel: "View Case Study",
  href: "/work",
};

export const processSteps = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery",
    description:
      "We dive deep into your business goals, audience, and competitors to build a solid strategy.",
    accentClassName: "bg-orange",
    borderClassName: "border-orange",
    textClassName: "text-orange",
  },
  {
    id: "design",
    step: "02",
    title: "Design",
    description:
      "We create high-fidelity prototypes and visual systems that align with your brand identity.",
    accentClassName: "bg-blue",
    borderClassName: "border-blue",
    textClassName: "text-blue",
  },
  {
    id: "develop",
    step: "03",
    title: "Develop",
    description:
      "Our engineers build pixel-perfect, clean code that is fast, secure, and scalable.",
    accentClassName: "bg-dark-pink",
    borderClassName: "border-dark-pink",
    textClassName: "text-dark-pink",
  },
  {
    id: "launch-grow",
    step: "04",
    title: "Launch & Grow",
    description:
      "We deploy your site and provide ongoing support, SEO, and optimisation to ensure growth.",
    accentClassName: "bg-[#6FDC8C]",
    borderClassName: "border-[#6FDC8C]",
    textClassName: "text-[#6FDC8C]",
  },
];

export const workProjects = [
  {
    id: "casa-botanica",
    category: "web",
    image: "/images/home/casa-work-img.jpg",
    imageAlt: "Casa Botanica website homepage",
    title: "Casa Botanica",
    subtitle: "Luxury safari website redesigned.",
    ctaLabel: "Visit live site",
    href: "https://example.com",
  },
  {
    id: "ivy-and-duke",
    category: "ecommerce",
    image: "/images/home/ivy-work-img.jpg",
    imageAlt: "Ivy & Duke website homepage",
    title: "Ivy & Duke",
    subtitle: "Luxury safari website redesigned.",
    ctaLabel: "Visit live site",
    href: "https://example.com",
  },
  {
    id: "ndifo-safari",
    category: "web",
    image: "/images/home/ndifo-work-img.jpg",
    imageAlt: "Ndifo Safari website homepage",
    title: "Ndifo Safari",
    subtitle: "Luxury safari website redesigned.",
    ctaLabel: "Visit live site",
    href: "https://example.com",
  },
  {
    id: "fultons-jewellery",
    category: "ecommerce",
    image: "/images/home/fultons-work-img.jpg",
    imageAlt: "Fultons Jewellery website homepage",
    title: "Fultons Jewellery",
    subtitle: "Luxury safari website redesigned.",
    ctaLabel: "Visit live site",
    href: "https://example.com",
  },
];

export const workReviewProject = {
  id: "casa-botanica",
  image: "/images/common/casabotanica-work-reviews-img.png",
  imageAlt: "Casa Botanica website homepage",
  title: "Casa Botanica",
  subtitle: "Boutique villa website with a custom booking system",
  ctaLabel: "View case study",
  href: "/work/casa-botanica",
};

// Placeholder review for the Casa Botanica project until the client's own
// words and photo are in. No photo yet, so the card shows the initials.
export const workReviewTestimonial = {
  id: "casa-botanica-review",
  avatar: null,
  initials: "CB",
  logo: "/images/home/casabotanica-logo-dark.png",
  logoAlt: "Casa Botanica",
  logoWidth: 567,
  logoHeight: 121,
  quote:
    "CreativePixels rebuilt our website around how guests actually book. The new booking system and tracked Google Ads mean we can finally see where our enquiries come from.",
  name: "Scott Burkhardt",
  role: "Boutique villas, Panama",
  rating: 5,
};

export const homeWorkProjects = [
  {
    id: "peter-jones-foundation",
    image: "/images/home/peter-jones-foundation-work.png",
    imageAlt: "Peter Jones Foundation Tycoon website on a laptop",
    tag: "WordPress",
    title: "Website redesign for the Tycoon enterprise programme",
    ctaLabel: "Case study",
    href: "/work/tycoon",
  },
  {
    id: "casabotanica",
    image: "/images/home/casabotanica-work-img.png",
    imageAlt: "Casa Botanica villa website on a laptop",
    tag: "WordPress",
    title: "Boutique villa website with a custom booking system",
    ctaLabel: "Case study",
    href: "/work/casa-botanica",
  },
  {
    id: "sunbox",
    image: "/images/home/sunbox-work-img.png",
    imageAlt: "Campervan Converters in Sussex website on a laptop",
    tag: "WordPress",
    title: "Campervan conversion website, with lead tracking into HubSpot",
    ctaLabel: "Case study",
    href: "/work/sunbox",
  },
  {
    id: "smokey-carter",
    image: "/images/home/smokey-carter-work-img.png",
    imageAlt: "Smokey Carter BBQ store website on a monitor",
    tag: "WordPress",
    title: "Complete Website Redesign for BBQ Rubs and Sauces Store",
    ctaLabel: "Case study",
    href: "/work/smokey-carter",
  },
];

export const consultationBenefits = [
  {
    id: "duration",
    icon: Clock,
    title: "15 minutes",
    subtitle: "No obligation",
  },
  {
    id: "availability",
    icon: CalendarDays,
    title: "Same week",
    subtitle: "Available slots",
  },
  {
    id: "advice",
    icon: UserRoundCheck,
    title: "Expert advice",
    subtitle: "Tailored to you",
  },
  {
    id: "scope",
    icon: MessageSquare,
    title: "Ask anything",
    subtitle: "Design & brand",
  },
];

// Reviews without a photo yet show the reviewer's initials; logo and role
// are optional. Long reviews are trimmed to fit the card design.
export const testimonials = [
  {
    id: "alert-force",
    avatar: "/images/home/alertforce-testimonials-avatar.png",
    initials: "BT",
    logo: "/images/home/loop-testimonials-logo.png",
    logoAlt: "Alert Force",
    logoWidth: 192,
    logoHeight: 93,
    quote:
      "CreativePixels are a real professional and an absolute pleasure to work with. Great guiding advice, exceeded my expectations.",
    name: "Brendan Torazzi",
    role: "Alert Force, Founder",
    rating: 5,
  },
  {
    id: "ben",
    avatar: null,
    initials: "B",
    quote:
      "Fantastic! One of the best! Hassan and his team are really very talented and built an outstanding website",
    name: "Ben",
    rating: 5,
  },
  {
    id: "sandra",
    avatar: null,
    initials: "S",
    quote:
      "It was a pleasure working with CreativePixels on designing our brand new website. I highly recommend his service.",
    name: "Sandra",
    rating: 5,
  },
  {
    id: "loop",
    avatar: "/images/home/loop-testimonials-avatar.png",
    initials: "A",
    logo: "/images/home/loop-testimonials-logo.png",
    logoAlt: "Loop",
    logoWidth: 192,
    logoHeight: 93,
    quote:
      "CreativePixels did an incredible job helping us to create branding material from scratch. They were extremely flexible, and exceeded our expectations.",
    name: "Alex",
    role: "Loop, Founder",
    rating: 5,
  },
  {
    id: "ayoa",
    avatar: "/images/home/ayoa-testimonials-avatar.png",
    initials: "JB",
    logo: "/images/home/ayoa-testimonials-logo.png",
    logoAlt: "Ayoa",
    logoWidth: 276,
    logoHeight: 83,
    quote:
      "I would highly recommend CreativePixels, they were excellent throughout the process of designing and developing our new website.",
    name: "James Brian",
    role: "Ayoa, Founder",
    rating: 5,
  },
  {
    id: "anthony",
    avatar: null,
    initials: "A",
    quote:
      "CreativePixels have been exceptional. They followed a less than ideal brief so well and came up with exactly what we had in mind.",
    name: "Anthony",
    rating: 5,
  },
  {
    id: "tim",
    avatar: null,
    initials: "T",
    quote:
      "We couldn't be happier with the work CreativePixels produced. They took our brief and elevated it to the next level.",
    name: "Tim",
    rating: 5,
  },
  {
    id: "abdul",
    avatar: null,
    initials: "A",
    quote:
      "The team were incredibly helpful, friendly, and professional. Their attention to detail really stood out. I highly recommend CreativePixels!",
    name: "Abdul",
    rating: 5,
  },
  {
    id: "casa-botanica",
    avatar: null,
    initials: "SB",
    logo: "/images/home/casabotanica-logo-dark.png",
    logoAlt: "Casa Botanica",
    logoWidth: 567,
    logoHeight: 121,
    quote:
      "CreativePixels were fantastic to work with. Nothing ever felt like too much trouble, and they delivered the website on time and within budget.",
    name: "Scott Burkhardt",
    role: "Casa Botanica",
    rating: 5,
  },
  {
    id: "gareth",
    avatar: null,
    initials: "G",
    quote:
      "CreativePixels are the best website developers I have ever worked with! We got a new enquiry the day the site went live.",
    name: "Gareth",
    rating: 5,
  },
];

export const contactLinks = [
  {
    id: "email",
    icon: Mail,
    label: "hello@cp.agency",
    href: "mailto:hello@cp.agency",
  },
  {
    id: "phone",
    icon: Phone,
    label: contactPhone.label,
    href: contactPhone.href,
  },
  {
    id: "schedule",
    icon: CalendarClock,
    label: "Schedule a time",
    href: "/call",
  },
];

// Office address shown on the contact page and in the footer. Keep it exactly
// as in the Organization schema (lib/seo/jsonLd.jsx) and Google Business
// Profile.
export const officeAddress = {
  label: "Bartle House, Oxford Court, Manchester, M2 3WQ",
  href: "https://www.google.com/maps/search/?api=1&query=Bartle+House%2C+Oxford+Court%2C+Manchester%2C+M2+3WQ",
};

export const contactTopics = [
  {
    id: "web",
    icon: Monitor,
    label: "Web & Ecommerce",
    value: "web-ecommerce",
    iconClassName: "text-blue",
    selectedClassName: "has-[:checked]:border-blue has-[:checked]:bg-blue/10",
  },
  {
    id: "brand",
    icon: Palette,
    label: "Brand & Experience",
    value: "brand-experience",
    iconClassName: "text-dark-pink",
    selectedClassName:
      "has-[:checked]:border-dark-pink has-[:checked]:bg-dark-pink/10",
  },
  {
    id: "growth",
    icon: CircleArrowUp,
    label: "Growth & Performance",
    value: "growth-performance",
    iconClassName: "text-orange",
    selectedClassName:
      "has-[:checked]:border-orange has-[:checked]:bg-orange/10",
  },
  {
    id: "unsure",
    icon: Ban,
    label: "Not sure yet",
    value: "not-sure",
    iconClassName: "text-blue",
    selectedClassName: "has-[:checked]:border-blue has-[:checked]:bg-blue/10",
  },
];

export const faqs = [
  {
    id: "different",
    question: "What makes CreativePixels different?",
    answer:
      "Strategy, design and build sit in one team, so nothing is handed over and lost in translation.",
  },
  {
    id: "timeline",
    question: "How long does a website take?",
    answer:
      "Most projects run six to twelve weeks, depending on how much content and functionality is involved.",
  },
  {
    id: "start",
    question: "How do you start a new project?",
    answer:
      "With a discovery session covering your goals, audience and competitors, which becomes the brief everything else works to.",
  },
  {
    id: "improve",
    question: "Can you improve an existing website?",
    answer:
      "Yes. We audit what you have, then improve it in place where that is the better value, and rebuild only where it is not.",
  },
  {
    id: "design-and-build",
    question: "Do you design and build websites?",
    answer:
      "Both, in the same team, which is why our designs are always buildable and our builds match the design.",
  },
  {
    id: "support",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Hosting, maintenance, SEO and optimisation continue after launch for as long as you need them.",
  },
];

export const customAppHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £5,000",
    description: "First release in 4 to 10 weeks",
  },
  {
    id: "code",
    icon: "/images/common/stat-icons/key.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "You own the code",
    description: "Staged payments, no lock-in",
  },
  {
    id: "discovery",
    icon: "/images/common/stat-icons/search.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Discovery first",
    description: "£750 Sprint, Build-Credited",
  },
];

// Gradient highlights bar under every service hero (hidden for now).
export const showHeroHighlights = false;

export const customAppHeroHighlights = [
  { id: "years", icon: HiOutlineCalendarDays, text: "12+ years in business" },
  { id: "own-work", icon: HiOutlineBriefcase, text: "You own the work" },
  {
    id: "fixed-price",
    icon: HiOutlineCurrencyPound,
    text: "Fixed price before we start",
  },
  {
    id: "locations",
    icon: HiOutlineMapPin,
    text: "Working with businesses in the UK, US and Australia",
  },
];

export const webDesignHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £1,500",
    description: "Websites live in 3 to 8 weeks",
  },
  {
    id: "ownership",
    icon: "/images/common/stat-icons/key.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "You own the site",
    description: "Domain, content and code",
  },
  {
    id: "guarantee",
    icon: "/images/common/stat-icons/shield.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "3-month guarantee",
    description: "Anything not right is fixed free",
  },
];

export const webDesignNeeds = [
  {
    id: "redesign",
    title: "A redesign fits when:",
    description:
      "The message is unclear, enquiries go missing, or the platform gets in the way of your team.",
    cta: { label: "Plan a redesign", href: "/contact" },
    image: "/images/services/redesign-web-design-needs.png",
    imageWidth: 758,
    imageHeight: 638,
    imageAlt: "Safari tour website redesign",
    className: "bg-[#F4E6D9]",
  },
  {
    id: "new-site",
    title: "A new site fits when:",
    description:
      "You’re launching a new business, or you’ve outgrown your existing website platform.",
    cta: { label: "Plan a new site", href: "/contact" },
    image: "/images/services/new-site-web-design-needs.png",
    imageWidth: 758,
    imageHeight: 638,
    imageAlt: "Casa Botanica villa website",
    className: "bg-[#D2DBDB]",
  },
  {
    id: "online-store",
    title: "An online store fits when:",
    description:
      "You’re selling online and need a properly built, scalable e-commerce store.",
    cta: { label: "Plan my store", href: "/contact" },
    image: "/images/services/online-store-web-design-needs.png",
    imageWidth: 758,
    imageHeight: 638,
    imageAlt: "Ivy & Duke dog bed shop website",
    className: "bg-[#F2F4E6]",
  },
];

export const webDesignIncluded = [
  {
    id: "strategy",
    title: "Strategy and structure",
    description:
      "We start with what the site needs to achieve, who it’s for and what they’re looking for. That shapes the page list, the navigation and what each page has to do.",
  },
  {
    id: "ux",
    title: "UX and content hierarchy",
    description:
      "Wireframes for the key pages, so the order of content, calls to action and forms are agreed before any visual design.",
  },
  {
    id: "design",
    title: "Custom design",
    description:
      "A design made for your business, not a template. You see it on desktop and mobile and get two rounds of changes.",
  },
  {
    id: "development",
    title: "Development and CMS",
    description:
      "Built on WordPress, Shopify or Webflow, with a CMS your team can edit without breaking the layout. Training is included.",
  },
  {
    id: "seo",
    title: "SEO and performance foundations",
    description:
      "Page titles, headings, structured data, redirects from your old site, fast loading and image compression, all set up before launch.",
  },
  {
    id: "integrations",
    title: "Integrations and accessibility",
    description:
      "Forms, CRM, booking and email tools connected, and the site built to WCAG AA so more people can use it.",
  },
];

export const webDesignProcess = [
  {
    id: "understand",
    icon: "/images/services/understand-icon-web-design-process.svg",
    iconWidth: 28,
    iconHeight: 42,
    label: "Week 1",
    title: "Understand",
    description:
      "We review your current site, goals & what customers need to find.",
  },
  {
    id: "shape",
    icon: "/images/services/shape-icon-web-design-process.svg",
    iconWidth: 35,
    iconHeight: 35,
    label: "Week 1 to 2",
    title: "Shape",
    description: "Page structure and wireframes, agreed before any design.",
  },
  {
    id: "design-build",
    icon: "/images/services/design-build-icon-web-design-process.svg",
    iconWidth: 33,
    iconHeight: 33,
    label: "Weeks 2 to 6",
    title: "Design & build",
    description:
      "Full design, then a working site you can review as it’s built.",
  },
  {
    id: "launch",
    icon: "/images/services/launch-icon-web-design-process.svg",
    iconWidth: 31,
    iconHeight: 35,
    label: "Week 6 to 8",
    title: "Launch",
    description: "Content moved, redirects set, team trained, site live.",
  },
];

export const webDesignPlatforms = [
  {
    id: "wordpress",
    name: "WordPress",
    icon: FaWordpress,
    description:
      "Flexible and widely used, great for content-led sites and teams who edit often. We build with Elementor where your team wants to drag and drop.",
    bestFor: ["Marketing sites.", "Blogs and resources.", "WooCommerce."],
    cta: {
      label: "When WordPress is the right choice",
      href: "/services/wordpress",
    },
  },
  {
    id: "shopify",
    name: "Shopify",
    icon: FaShopify,
    description:
      "The simplest way to sell online. Hosting, security and checkout are handled by Shopify, so your team can focus on products and orders.",
    bestFor: ["Online stores.", "Low upkeep.", "Fast, trusted checkout."],
    cta: { label: "Is Shopify right for us?", href: "/services/shopify" },
  },
  {
    id: "webflow",
    name: "Webflow",
    icon: FaWebflow,
    description:
      "Design-led sites your marketing team can edit visually. Hosting is managed by Webflow, so there are no plugins to update.",
    bestFor: ["Marketing sites.", "Landing pages.", "Startups and SaaS."],
    cta: { label: "Is Webflow right for us?", href: "/services/webflow" },
  },
];

export const webDesignPricingPlans = [
  {
    id: "focused-website",
    name: "Focused website",
    prefix: "From",
    price: "£1,500",
    timeline: "3 to 4 weeks.",
    youGet:
      "Up to 5 pages, mobile-first design, contact forms, SEO setup, training.",
    bestFor: "Small businesses and new launches.",
    ctaLabel: "Get started",
    ctaHref: "/contact",
  },
  {
    id: "business-website",
    name: "Business website",
    prefix: "From",
    price: "£3,500",
    timeline: "6 to 8 weeks.",
    youGet:
      "Custom design, full content structure, blog or case studies, integrations, migration with redirects.",
    bestFor: "Redesigns of growing business sites.",
    ctaLabel: "Get a website quote",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "online-store",
    name: "Online store",
    prefix: "From",
    price: "£3,500",
    timeline: "4 to 6 weeks.",
    youGet:
      "Shopify or WooCommerce, product setup, payments, shipping, email flows.",
    bestFor: "Brands selling online.",
    ctaLabel: "Plan my store",
    ctaHref: "/contact",
  },
];

export const uiUxHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £1,500",
    description: "UX redesigns in 3 to 4 weeks",
  },
  {
    id: "wireframes",
    icon: "/images/common/stat-icons/layout.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Wireframes first",
    description: "Approved before visual design",
  },
  {
    id: "delivery",
    icon: "/images/common/stat-icons/team.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "One-Team Delivery",
    description: "No handover gaps",
  },
];

export const uiUxHeroTools = [
  {
    id: "figma",
    icon: "/images/services/figma-icon-ui-ux-hero.png",
    iconAlt: "Figma",
  },
  {
    id: "illustrator",
    icon: "/images/services/illustrator-icon-ui-ux-hero.png",
    iconAlt: "Adobe Illustrator",
  },
  {
    id: "photoshop",
    icon: "/images/services/photoshop-icon-ui-ux-hero.png",
    iconAlt: "Adobe Photoshop",
  },
  {
    id: "affinity",
    icon: "/images/services/affinity-icon-ui-ux-hero.png",
    iconAlt: "Affinity",
  },
  {
    id: "canva",
    icon: "/images/services/canva-icon-ui-ux-hero.png",
    iconAlt: "Canva",
  },
];

export const uiUxNeeds = [
  {
    id: "audit",
    title: "A UX audit fits when:",
    description:
      "Your site or store gets traffic, but people drop out at a step and you don’t know why.",
    cta: { label: "Get a UX audit", href: "/contact" },
  },
  {
    id: "redesign",
    title: "A UX redesign fits when:",
    description:
      "You know which journey is broken (checkout, booking, sign-up) and want it designed properly.",
    cta: { label: "Plan a UX redesign", href: "/contact" },
  },
  {
    id: "product",
    title: "Product UX fits when:",
    description: "You’re building or improving an app, portal or SaaS product.",
    cta: { label: "Talk about my product", href: "/contact" },
  },
];

export const uiUxFlowIssues = [
  { id: "value-prop", icon: LuMeh, title: "Unclear\nvalue prop" },
  { id: "cta", icon: LuToggleLeft, title: "Weak\nCTA" },
  { id: "navigation", icon: LuNavigation, title: "Navigation\nconfusion" },
  { id: "dropoff", icon: LuTriangleAlert, title: "High\ndropoff" },
];

export const uiUxIncluded = [
  {
    id: "journeys",
    title: "User journeys and IA",
    description:
      "We map how people move through the site or product and organise the content and navigation around the tasks they came to do.",
  },
  {
    id: "wireframes",
    title: "Wireframes and prototypes",
    description:
      "Clickable wireframes of the key screens, tested and agreed before visual design, so layout problems are fixed when they’re cheap to fix.",
  },
  {
    id: "interface",
    title: "Interface systems",
    description:
      "A set of components, colours and type styles, so every new screen looks consistent and developers build it faster.",
  },
  {
    id: "interaction",
    title: "Interaction and states",
    description:
      "Every state is designed: empty, loading, error, success and hover, not just the main screen.",
  },
];

export const uiUxProcess = [
  {
    id: "review",
    icon: "/images/services/review-icon-ui-ux-process.svg",
    iconWidth: 38,
    iconHeight: 38,
    label: "Week 1",
    title: "Review",
    description:
      "Analytics, heatmaps and session recordings show where people drop out.",
  },
  {
    id: "map",
    icon: "/images/services/map-icon-ui-ux-process.svg",
    iconWidth: 32,
    iconHeight: 32,
    label: "Week 1",
    title: "Map",
    description: "We map the current journey and agree the new one with you.",
  },
  {
    id: "wireframe",
    icon: "/images/services/wireframe-icon-ui-ux-process.svg",
    iconWidth: 39,
    iconHeight: 30,
    label: "Week 2",
    title: "Wireframe",
    description: "The new flow in grey boxes, approved before visual design.",
  },
  {
    id: "design",
    icon: "/images/services/design-icon-ui-ux-process.svg",
    iconWidth: 31,
    iconHeight: 31,
    label: "Weeks 3 to 4",
    title: "Design & hand over",
    description:
      "Final UI with every state, built by our developers or handed to yours.",
  },
];

export const uiUxPricingPlans = [
  {
    id: "ux-audit",
    name: "UX audit",
    prefix: "From",
    price: "£500",
    suffix: "credited against\na redesign.",
    timeline: "1 week.",
    youGet:
      "Review of one key journey, video walkthrough, prioritised fix list.",
    bestFor: "A site or store losing people at one step.",
    ctaLabel: "Get a UX audit",
    ctaHref: "/contact",
  },
  {
    id: "ux-redesign",
    name: "UX redesign",
    prefix: "From",
    price: "£1,500",
    timeline: "3 to 4 weeks.",
    youGet:
      "Journey map, wireframes, UI for the key flows, developer-ready Figma files.",
    bestFor: "Fixing checkout, booking or sign-up flows.",
    ctaLabel: "Plan my UX",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "product-ux",
    name: "Product UX",
    prefix: "From",
    price: "£3,000",
    timeline: "6 to 10 weeks.",
    youGet:
      "Research, user flows, wireframes, full UI, design system, prototype.",
    bestFor: "Apps, portals and SaaS products.",
    ctaLabel: "Talk about my product",
    ctaHref: "/contact",
  },
];

export const seoHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "£500 a month",
    description: "Rolling monthly, no lock-in",
  },
  {
    id: "rankings",
    icon: "/images/common/stat-icons/shield.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Rankings kept",
    description: "Through redesigns and migrations",
  },
  {
    id: "enquiries",
    icon: "/images/common/stat-icons/chat.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Enquiry-Focused",
    description: "Not just rankings",
  },
];

export const seoHeroPopovers = [
  {
    id: "aeo",
    title: "AEO",
    href: "/contact",
    image: "/images/services/aeo-popover-seo-hero.png",
    className: "top-[55px] left-[28px] max-sm:top-[11.3%] max-sm:left-[4.4%]",
    orientation: "bottom",
  },
  {
    id: "geo",
    title: "GEO",
    href: "/contact",
    image: "/images/services/geo-popover-seo-hero.png",
    className:
      "top-[198px] left-[559px] max-sm:top-[40.7%] max-sm:left-[87.9%]",
    orientation: "bottom",
  },
  {
    id: "seo",
    title: "SEO",
    href: "/contact",
    image: "/images/services/seo-popover-seo-hero.png",
    className: "top-[458px] left-[552px] max-sm:top-[94%] max-sm:left-[86.8%]",
    orientation: "top",
  },
];

export const seoHeroCards = [
  {
    id: "monthly",
    title: "Monthly SEO from",
    price: "£500.",
    description: "Rolling monthly, measured against a baseline.",
    className:
      "top-[-28px] left-[455px] max-sm:top-[-20%] max-sm:right-[-8px] max-sm:left-auto",
  },
  {
    id: "audit",
    title: "SEO audit from",
    price: "£750.",
    description: "A clear plan of what to fix first, ranked by impact.",
    className: "top-[356px] left-0 max-sm:top-[70%] max-sm:left-[-8px]",
  },
];

export const seoNeeds = [
  {
    id: "audit",
    title: "An SEO audit fits:",
    description:
      "You’re getting little from search and want to know why, with a plan you can act on.",
    cta: { label: "Get an SEO audit", href: "/contact" },
  },
  {
    id: "monthly",
    title: "Monthly SEO fits:",
    description:
      "You know search can bring you work and want steady growth you can measure.",
    cta: { label: "Start monthly SEO", href: "/contact" },
  },
  {
    id: "migration",
    title: "Migration SEO fits:",
    description:
      "You’re redesigning or changing platform and need to keep your rankings and traffic.",
    cta: { label: "Safe migration", href: "/contact" },
  },
];

export const seoMonthly = [
  {
    id: "keyword-map",
    icon: "/images/common/stat-icons/map-pin.svg",
    title: "Keyword and page map",
    description:
      "Every search mapped to one page, so pages stop competing with each other.",
  },
  {
    id: "tech-audit",
    icon: "/images/common/stat-icons/search.svg",
    title: "Tech audit with priorities",
    description:
      "Technical problems found and ranked by impact, so the biggest fixes come first.",
  },
  {
    id: "performance",
    icon: "/images/common/stat-icons/chart-up.svg",
    title: "Monthly performance",
    description:
      "What we did, what moved, and the enquiries it brought in. One page, plain English.",
  },
];

export const seoProcess = [
  {
    id: "demand",
    icon: "/images/services/demand-icon-seo-process.svg",
    iconWidth: 39,
    iconHeight: 40,
    title: "Demand",
    description:
      "What people search for, how much, and which searches actually turn into work.",
    label: "Month 1",
    className: "",
  },
  {
    id: "architecture",
    icon: "/images/services/architecture-icon-seo-process.svg",
    iconWidth: 36,
    iconHeight: 36,
    title: "Architecture",
    description:
      "One page per search, with the site structure and internal links to match.",
    label: "Month 1",
    className: "mt-[185px] -ml-[95px]",
  },
  {
    id: "content",
    icon: "/images/services/content-icon-seo-process.svg",
    iconWidth: 41,
    iconHeight: 43,
    title: "Content",
    description:
      "New and improved pages written to answer each search properly.",
    label: "Month 2 onwards",
    className: "mt-[185px] -ml-[20px]",
  },
  {
    id: "measurement",
    icon: "/images/services/measurement-icon-seo-process.svg",
    iconWidth: 43,
    iconHeight: 43,
    title: "Measurement",
    description:
      "Enquiries and sales from search, tracked against the baseline.",
    label: "Every month",
    className: "-ml-[71px]",
  },
];

export const seoFormServices = [
  "SEO audit",
  "Local SEO",
  "Growth SEO",
  "Ecommerce SEO",
  "Migration SEO",
];

export const seoPricingPlans = [
  {
    id: "local-seo",
    name: "Local SEO",
    prefix: "From",
    price: "£500",
    suffix: "/ Month",
    timeline: "Rolling monthly",
    youGet:
      "Google Business Profile, local pages, citations, reviews plan, monthly report",
    bestFor: "One location, a handful of services",
    ctaLabel: "Start local SEO",
    ctaHref: "/contact",
  },
  {
    id: "growth-seo",
    name: "Growth SEO",
    prefix: "From",
    price: "£750",
    suffix: "/ Month",
    timeline: "Rolling monthly",
    youGet:
      "Page map, technical fixes, new and improved pages each month, AI search, monthly report",
    bestFor: "Service businesses competing nationally",
    ctaLabel: "Get my SEO plan",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "ecommerce-seo",
    name: "Ecommerce SEO",
    prefix: "From",
    price: "£1,000",
    suffix: "/ Month",
    timeline: "Rolling monthly",
    youGet:
      "Category and product page SEO, technical and feed fixes, content, monthly report",
    bestFor: "Shopify and WooCommerce stores",
    ctaLabel: "Grow my store",
    ctaHref: "/contact",
  },
];

export const aiHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £1,500",
    description: "First workflow live in 2 to 4 weeks",
  },
  {
    id: "review",
    icon: "/images/common/stat-icons/person.svg",
    iconAlt: "",
    width: 60,
    height: 59,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Human review",
    description: "Wherever judgement matters",
  },
  {
    id: "ownership",
    icon: "/images/common/stat-icons/lock.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Data Ownership",
    description: "In your accounts, documented",
  },
];

export const aiHeroTools = [
  {
    id: "deepseek",
    image: "/images/services/deepseek-icon-ai-hero.png",
    imageAlt: "DeepSeek",
    size: 118,
    className:
      "top-[37px] left-[14px] w-[118px] max-sm:top-[7.6%] max-sm:left-[2.7%] max-sm:w-[22.3%]",
    glowClassName: "bg-[#3078FF]",
  },
  {
    id: "claude",
    image: "/images/services/claude-icon-ai-hero.png",
    imageAlt: "Claude",
    size: 118,
    className:
      "top-[20px] left-[408px] w-[118px] max-sm:top-[4.1%] max-sm:left-[77.3%] max-sm:w-[22.3%]",
    glowClassName: "bg-[#D89777]",
  },
  {
    id: "chatgpt",
    image: "/images/services/chatgpt-icon-ai-hero.png",
    imageAlt: "ChatGPT",
    size: 140,
    className:
      "top-[299px] left-[391px] w-[140px] max-sm:top-[61.4%] max-sm:left-[74%] max-sm:w-[26.5%]",
    glowClassName: "bg-[#5C897E]",
  },
];

export const aiNeeds = [
  {
    id: "workflow",
    icon: "/images/common/stat-icons/refresh.svg",
    title: "A workflow fits when:",
    description:
      "Your team repeats the same steps between tools every day: copying, chasing, re‑typing.",
    cta: { label: "Automate one workflow", href: "/contact" },
  },
  {
    id: "agent",
    icon: "/images/common/stat-icons/chat.svg",
    title: "An AI agent fits when:",
    description:
      "The work needs reading or writing: sorting enquiries, drafting replies, answering questions from your documents.",
    cta: { label: "Add an AI agent", href: "/contact" },
  },
  {
    id: "systems",
    icon: "/images/common/stat-icons/globe.svg",
    title: "Connected systems fit when:",
    description:
      "Your CRM, store, accounts and inbox don’t talk to each other, so the same data is entered more than once.",
    cta: { label: "Connect my systems", href: "/contact" },
  },
];

export const aiAutomate = [
  {
    id: "workflow",
    title: "Workflow automation",
    description:
      "Triggers, transforms and deliveries across your tools, using n8n, Make, Zapier or custom code.",
  },
  {
    id: "crm",
    title: "CRM and API integrations",
    description:
      "Orders, leads, invoices and records moving between systems without anyone re‑typing them.",
  },
  {
    id: "agents",
    title: "AI\nagents",
    description:
      "Triage, drafting, classification and answering, with a human review step wherever it matters.",
  },
  {
    id: "knowledge",
    title: "Document and knowledge",
    description:
      "Systems that answer from your own documents, and reports generated from your data.",
  },
];

export const aiResult = {
  tabs: [
    {
      id: "before",
      label: "Before",
      steps: [
        {
          id: "data",
          icon: "/images/common/stat-icons/document.svg",
          title: "Data arrives",
          text: "Emailed as files",
        },
        {
          id: "generate",
          icon: "/images/common/stat-icons/pencil.svg",
          title: "Copied into a template",
          text: "By hand, hours each week",
        },
        {
          id: "review",
          icon: "/images/common/stat-icons/person.svg",
          title: "Checked and formatted",
          text: "Manually, one by one",
        },
        {
          id: "reports",
          icon: "/images/common/stat-icons/check.svg",
          title: "Sent out",
          text: "Days later",
        },
      ],
    },
    {
      id: "after",
      label: "After",
      steps: [
        {
          id: "data",
          icon: "/images/common/stat-icons/document.svg",
          title: "Data in",
          text: "Trigger",
        },
        {
          id: "generate",
          icon: "/images/common/stat-icons/pencil.svg",
          title: "Report drafted",
          text: "Automated",
        },
        {
          id: "review",
          icon: "/images/common/stat-icons/person.svg",
          title: "Human review",
          text: "A person checks it",
        },
        {
          id: "reports",
          icon: "/images/common/stat-icons/check.svg",
          title: "Report sent",
          text: "Delivered",
        },
      ],
    },
  ],
  stat: {
    value: "Same-day reports",
    description: "Instead of copying and pasting for days",
  },
  quote: {
    text: "The repetitive part runs in the background. A person still checks every report before it goes out.",
  },
  cta: { label: "Show us your manual process", href: "/contact" },
};

export const aiSafetyTools = [
  {
    id: "slack",
    icon: "/images/services/slack-icon-ai-safety.png",
    iconAlt: "Slack",
  },
  {
    id: "google-drive",
    icon: "/images/services/google-drive-icon-ai-safety.png",
    iconAlt: "Google Drive",
  },
  {
    id: "notion",
    icon: "/images/services/notion-icon-ai-safety.png",
    iconAlt: "Notion",
  },
];

export const aiSafetySteps = [
  {
    id: "agent",
    icon: "/images/common/stat-icons/gear.svg",
    iconClassName: "bg-blue/15 text-blue",
    title: "Agent",
    text: "Suggests",
    className: "",
  },
  {
    id: "human",
    icon: "/images/common/stat-icons/person.svg",
    iconClassName: "bg-dark-pink/15 text-dark-pink",
    title: "Human",
    text: "Reviews",
    className: "ml-[133px]",
  },
  {
    id: "action",
    icon: "/images/common/stat-icons/check.svg",
    iconClassName: "bg-orange/15 text-orange",
    title: "Action",
    text: "Approved",
    className: "ml-[267px]",
  },
];

export const aiSafetyTiles = [
  {
    id: "claude",
    image: "/images/services/claude-tile-ai-safety.png",
    imageAlt: "Claude",
  },
  {
    id: "chatgpt",
    image: "/images/services/chatgpt-tile-ai-safety.png",
    imageAlt: "ChatGPT",
  },
];

export const aiFormServices = [
  "Workflow automation",
  "CRM and API integrations",
  "AI agents",
  "Document and knowledge",
  "Automation programme",
];

export const aiPricingPlans = [
  {
    id: "first-workflow",
    name: "First workflow",
    prefix: "From",
    price: "£1,500",
    suffix: "one-off",
    timeline: "2 to 4 weeks",
    youGet:
      "One process mapped and automated across your tools, tested and documented",
    bestFor: "One painful, repetitive job",
    ctaLabel: "Scope my first workflow",
    ctaHref: "/contact",
  },
  {
    id: "ai-agent",
    name: "AI agent or document automation",
    prefix: "From",
    price: "£3,000",
    suffix: "one-off",
    timeline: "4 to 6 weeks",
    youGet:
      "An agent or RAG system built on your documents, with human review built in",
    bestFor: "Triage, drafting, answering from your knowledge",
    ctaLabel: "Plan an AI agent",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "automation-programme",
    name: "Automation programme",
    prefix: "From",
    price: "£5,000",
    suffix: "all one-off",
    timeline: "Phased over 2 to 3 months",
    youGet: "3 to 5 workflows across a team, plus integrations and reporting",
    bestFor: "A team running on manual work",
    ctaLabel: "Plan a programme",
    ctaHref: "/contact",
  },
];

export const growthHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/calendar.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "£300 a month",
    description: "Rolling, stop with notice",
  },
  {
    id: "other-sites",
    icon: "/images/common/stat-icons/monitor.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Other-Built Sites",
    description: "We take them on too",
  },
  {
    id: "rate",
    icon: "/images/common/stat-icons/clock.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "£75 an hour",
    description: "Clear agency rate on every plan",
  },
];

export const growthNeeds = [
  {
    id: "care",
    icon: "/images/common/stat-icons/care.svg",
    title: "Care fits when:",
    description:
      "Your site works and you want it kept safe, updated and backed up, with small changes when you need them.",
    cta: { label: "Start with Care", href: "/contact" },
    image: "/images/services/driveuk-custom-app-casestudy.png",
    imageAlt: "Drive UK website",
  },
  {
    id: "grow",
    icon: "/images/common/stat-icons/chart-up.svg",
    title: "Grow fits when:",
    description:
      "You want it to get better every month: conversion fixes, new sections, content changes.",
    cta: { label: "Start with Grow", href: "/contact" },
    image: "/images/services/grow-growth-needs.png",
    imageAlt: "Grow plan website",
  },
  {
    id: "scale",
    icon: "/images/common/stat-icons/team.svg",
    title: "Scale fits when:",
    description:
      "Your site drives a big share of your sales and needs a team on it every week: new features, CRO and fast fixes.",
    cta: { label: "Talk about Scale", href: "/contact" },
    image: "/images/services/ivy-duke-custom-app-casestudy.png",
    imageAlt: "Ivy & Duke website",
  },
];

export const growthMonth = [
  {
    id: "review",
    label: "Week 1",
    title: "Review",
    description:
      "Last month’s numbers against where you started. What moved, what didn’t, what we learned.",
  },
  {
    id: "plan",
    label: "Week 1",
    title: "Plan",
    description:
      "The month’s priorities agreed with you: fixes, updates and one or two improvements.",
  },
  {
    id: "ship",
    label: "Weeks 2–3",
    title: "Ship",
    description:
      "Prioritised items built and checked on a staging link before they go live.",
  },
  {
    id: "report",
    label: "Week 4",
    title: "Report",
    description:
      "A one-page report in plain English: what we did, what changed, what’s next.",
  },
];

export const growthChecks = [
  {
    id: "left",
    className: "",
    items: [
      {
        id: "technical",
        icon: LuSearchCheck,
        iconClassName: "bg-dark-pink",
        title: "Technical health check",
      },
      {
        id: "seo",
        icon: LuFolderCode,
        iconClassName: "bg-orange",
        title: "SEO Performance",
      },
    ],
  },
  {
    id: "right",
    className: "mt-[280px] ml-[467px]",
    items: [
      {
        id: "ux",
        icon: LuCircleUserRound,
        iconClassName: "bg-blue",
        title: "UX & Conversion",
      },
      {
        id: "content",
        icon: LuFileText,
        iconClassName: "bg-text-body",
        title: "Content & Competitors",
      },
    ],
  },
];

export const growthTimeline = [
  {
    id: "month-1",
    label: "Month 1",
    text: "Health check, updates and the urgent fixes.",
  },
  {
    id: "month-3",
    label: "Month 3",
    text: "Speed improvements and tracking set up properly.",
  },
  {
    id: "month-6",
    label: "Month 6",
    text: "A new section or landing page.",
  },
  {
    id: "month-9",
    label: "Month 9",
    text: "Conversion changes on the key pages.",
  },
  {
    // Hidden until the real content is added; remove draft to show it.
    draft: true,
    id: "month-12",
    label: "Month 12",
    text: "Result, e.g. “Enquiries up X% on the same traffic.”",
  },
].filter(({ draft }) => !draft);

export const growthPricingDetails = [
  {
    key: "hours",
    label: "Hours",
    icon: "/images/services/timeline-icon-pricing.svg",
  },
  {
    key: "covered",
    label: "What’s covered",
    icon: "/images/services/you-get-icon-pricing.svg",
  },
  {
    key: "extras",
    label: "Extras",
    icon: "/images/services/best-for-icon-pricing.svg",
  },
  { key: "response", label: "Urgent response", icon: LuSiren },
];

export const growthPricingPlans = [
  {
    id: "care",
    name: "Care",
    prefix: "From",
    price: "£300",
    suffix: "/ Month",
    hours: "Up to 4",
    covered:
      "Updates, security, backups, uptime and performance monitoring, small fixes.",
    extras: "Monthly report · Priority fixes · Staging reviews.",
    response: "Next working day.",
    ctaLabel: "Start with Care",
    ctaHref: "/contact",
  },
  {
    id: "grow",
    name: "Grow",
    prefix: "From",
    price: "£750",
    suffix: "/ Month",
    hours: "Up to 10",
    covered:
      "Everything in Care, plus conversion improvements, new sections and content changes.",
    extras:
      "CRO changes shipped monthly · Analytics review · Quarterly roadmap.",
    response: "Same working day.",
    ctaLabel: "Start with Grow",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    prefix: "From",
    price: "£1,500",
    suffix: "/ Month",
    hours: "From 20",
    covered:
      "A standing development and growth allocation for stores and products that change every month.",
    extras:
      "Named developer · SEO or paid included by scope · Weekly check-ins.",
    response: "Within 4 hours",
    ctaLabel: "Start with Scale",
    ctaHref: "/contact",
  },
];

export const growthFormServices = ["Care plan", "Grow plan", "Scale plan"];

export const croHeroStats = [
  {
    id: "ivy-duke",
    icon: "/images/common/stat-icons/chart-up.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Ivy & Duke",
    description: "Revenue +16% in the first\nfull week after launch",
  },
  {
    id: "implement",
    icon: "/images/common/stat-icons/gear.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "We implement",
    description: "We put the recommendations\ninto action.",
  },
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £750",
    description: "Fixed-price CRO review",
  },
];

export const croHeroCards = [
  {
    id: "conversions",
    icon: HiChartBar,
    title: "Revenue in\nweek one",
    value: "+16%",
    valueClassName: "text-dark-pink",
    className: "top-[-16px] left-0 max-sm:top-[-4%] max-sm:left-[-8px]",
  },
  {
    id: "sales",
    icon: HiShoppingCart,
    title: "Orders with\nan add-on",
    value: "8.3%",
    valueClassName: "text-orange",
    className: "top-[303px] left-[39px] max-sm:top-[64%] max-sm:left-[2%]",
  },
  {
    id: "drop-off",
    icon: HiUsers,
    title: "Lighter\nhomepage",
    value: "−92%",
    valueClassName: "text-blue",
    className:
      "top-[270px] left-[413px] max-sm:top-[52%] max-sm:right-[-8px] max-sm:left-auto",
  },
];

export const croNeeds = [
  {
    id: "review",
    icon: "/images/common/stat-icons/search.svg",
    title: "A CRO review\nfits when:",
    description:
      "you have traffic but not enough sales or enquiries, and want to know where they’re lost.",
    className: "",
  },
  {
    id: "ongoing",
    icon: "/images/common/stat-icons/refresh.svg",
    title: "Ongoing CRO\nfits when:",
    description:
      "your traffic is steady and you want gains every month, measured against a baseline.",
    className: "mt-[40px]",
  },
  {
    id: "checkout",
    icon: "/images/common/stat-icons/cart.svg",
    title: "A checkout fix\nfits when:",
    description:
      "people reach the basket or checkout and leave, or payments fail.",
    className: "mt-[70px]",
  },
];

export const croProcess = [
  {
    id: "find",
    title: "Find",
    description:
      "Recordings, analytics, forms and the page on a phone show where people drop off.",
  },
  {
    id: "prioritise",
    title: "Prioritise",
    description: "Each fix is ranked by likely impact, confidence and effort.",
  },
  {
    id: "change",
    title: "Change",
    description:
      "We make the changes: layout, messaging, forms, checkout, speed.",
  },
  {
    id: "measure",
    title: "Measure",
    description:
      "Results are read against a baseline agreed before anything changed.",
  },
];

export const croFixes = [
  {
    id: "messaging",
    icon: "/images/common/stat-icons/chat.svg",
    iconClassName: "text-orange",
    title: "Messaging\nand hierarchy",
    description:
      "More refined propositions, a clearer and more structured page flow, and stronger, more compelling calls to action.",
    className: "bg-[#FCEFDE]",
  },
  {
    id: "forms",
    icon: "/images/common/stat-icons/pencil.svg",
    iconClassName: "text-dark-pink",
    title: "Forms and\nlead journeys",
    description:
      "Lower effort, clearer fields, better qualification and stronger post-submit flow.",
    className: "bg-[#FCE1EF]",
  },
  {
    id: "ecommerce",
    icon: "/images/common/stat-icons/basket.svg",
    iconClassName: "text-blue",
    title: "Ecommerce\njourneys",
    description:
      "Product, basket and checkout changes that reduce problems without relying on discounts.",
    className: "bg-[#E0EBFF]",
  },
  {
    id: "landing-pages",
    icon: "/images/common/stat-icons/monitor.svg",
    iconClassName: "text-[#2FAE6A]",
    title: "Landing\npages",
    description:
      "Pages that say what the ad or search promised, so visitors know they’re in the right place.",
    className: "bg-[#E1F3E8]",
  },
];

export const croCaseStudyStats = [
  {
    id: "google-reviews",
    icon: FcGoogle,
    iconBgClassName: "bg-white/20",
    iconClassName: "",
    value: "0 → 146",
    description: "Google review stars",
  },
  {
    id: "homepage-size",
    icon: HiCircleStack,
    iconBgClassName: "bg-orange/30",
    iconClassName: "text-orange",
    value: "9.4 MB → 0.7 MB",
    description: "Homepage",
  },
  {
    id: "add-ons",
    icon: HiShoppingCart,
    iconBgClassName: "bg-blue/30",
    iconClassName: "text-blue",
    value: "8.3%",
    description: "of orders now include an add-on",
  },
];

export const croFormServices = ["CRO review", "Ongoing CRO", "Checkout fix"];

export const croPricingPlans = [
  {
    id: "cro-review",
    name: "CRO review",
    prefix: "From",
    price: "£750",
    suffix: "fixed",
    timeline: "1 to 2 weeks.",
    youGet:
      "Analytics and recordings review, mobile walk-through, prioritised fix list, a clear report.",
    bestFor: "A second look at a site, checkout or landing page.",
    ctaLabel: "Get a CRO review",
    ctaHref: "/contact",
  },
  {
    id: "ongoing-cro",
    name: "Ongoing CRO",
    prefix: "From",
    price: "£750",
    suffix: "a month, rolling",
    timeline: "Monthly cycles, first measured read at 4 weeks.",
    youGet:
      "Monthly fixes and tests, tracking set up properly, a monthly read against the baseline.",
    bestFor: "Stores and lead-gen sites with steady traffic.",
    ctaLabel: "Start ongoing CRO",
    ctaHref: "/contact",
    featured: true,
  },
];

export const ecommerceHeroStats = [
  {
    id: "ivy-duke",
    icon: "/images/common/stat-icons/chart-up.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Ivy & Duke",
    description: "Revenue +16% in the first\nweek after our changes",
  },
  {
    id: "trend",
    icon: "/images/common/stat-icons/pencil.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Trend Furnishings",
    description:
      "Made-to-measure curtains, priced\nlive as customers enter their sizes",
  },
  {
    id: "shopify",
    icon: "/images/common/stat-icons/cart.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Shopify",
    description: "We build both and\nhelp you choose",
  },
];

export const ecommerceNeeds = [
  {
    id: "rebuild",
    icon: "/images/common/stat-icons/layout.svg",
    title: "A rebuild fits when:",
    description:
      "Your store works but loses sales: slow, hard to use on a phone, or clumsy to manage.",
    cta: { label: "Plan a rebuild", href: "/contact" },
  },
  {
    id: "migration",
    icon: "/images/common/stat-icons/refresh.svg",
    title: "A migration fits when:",
    description:
      "You’re outgrowing your platform, or an old build is holding you back.",
    cta: { label: "Plan a migration", href: "/contact" },
  },
];

export const ecommercePlatformRows = [
  { id: "best", label: "Best for" },
  { id: "checkout", label: "Checkout" },
  { id: "logic", label: "Custom product logic" },
  { id: "costs", label: "Running Costs" },
  { id: "recommend", label: "We recommend it when" },
];

export const ecommercePlatforms = [
  {
    id: "shopify",
    name: "Shopify",
    icon: FaShopify,
    iconClassName: "text-[#95BF47]",
    headerClassName: "bg-[linear-gradient(#95BF47_130px,transparent_130px)]",
    buttonClassName: "bg-[#95BF47]",
    values: {
      best: "Brands that want hosting, payments and checkout handled, and a large app ecosystem.",
      checkout:
        "Locked but excellent. Shop Pay, Apple Pay and Google Pay out of the box.",
      logic: "Apps or custom code; some limits on variants.",
      costs: "Monthly plan plus apps and transaction fees.",
      recommend:
        "Speed to market and reliability matter more than deep customisation.",
    },
    cta: { label: "Explore Shopify", href: "/services/shopify" },
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    icon: SiWoo,
    iconClassName: "text-[#9B5C8F]",
    headerClassName: "bg-[linear-gradient(#9B5C8F_130px,transparent_130px)]",
    buttonClassName: "bg-[#9B5C8F]",
    values: {
      best: "Content-heavy stores, unusual product logic, or a business already invested in WordPress.",
      checkout:
        "Fully customisable. Express payments via Stripe and PayPal need setting up properly.",
      logic: "Anything, including measured-to-order pricing and configurators.",
      costs: "Hosting, plugins and maintenance. No platform fee.",
      recommend:
        "The product or content model does not fit a standard catalogue.",
    },
    cta: { label: "Explore WooCommerce", href: "/services/woocommerce" },
  },
];

// Each option adds points to a platform; the highest total is suggested.
export const platformQuizSteps = [
  {
    id: "products",
    question: "How many products do you sell?",
    optionsClassName: "flex-col",
    options: [
      {
        id: "under-50",
        label: "Under 50",
        className: "flex-none",
        points: { shopify: 1 },
      },
      { id: "50-500", label: "50 to 500", className: "flex-none" },
      {
        id: "500-plus",
        label: "500 to 1000+",
        className: "flex-none",
        points: { woocommerce: 1 },
      },
    ],
  },
  {
    id: "custom",
    question: "Do your products need\ncustom options or pricing?",
    optionsClassName: "flex-col",
    options: [
      {
        id: "yes",
        label: "Yes",
        className: "flex-none uppercase",
        points: { woocommerce: 2 },
      },
      {
        id: "no",
        label: "No",
        className: "flex-none uppercase",
        points: { shopify: 1 },
      },
    ],
  },
  {
    id: "content",
    question: "How much content do you\npublish (blog, guides)?",
    optionsClassName: "",
    options: [
      {
        id: "a-lot",
        label: "A lot",
        className: "uppercase",
        points: { woocommerce: 2 },
      },
      { id: "some", label: "Some", className: "uppercase" },
      {
        id: "very-little",
        label: "Very little",
        className: "uppercase",
        points: { shopify: 1 },
      },
    ],
  },
  {
    id: "hosting",
    question: "Do you want to manage hosting\nand updates yourself?",
    optionsClassName: "flex-col",
    options: [
      {
        id: "happy-to",
        label: "Happy to",
        className: "flex-none uppercase",
        points: { woocommerce: 1 },
      },
      {
        id: "rather-not",
        label: "Rather not",
        className: "flex-none uppercase",
        points: { shopify: 2 },
      },
    ],
  },
];

export const platformQuizResults = [
  {
    id: "shopify",
    icon: FaShopify,
    iconClassName: "text-[#95BF47]",
    title: "We’d suggest Shopify because:",
    text: "It’s easy to set up and manage, great for product-focused stores, handles hosting, updates and security, and scales well as your business grows.",
    cta: { label: "Talk it through with us", href: "/contact" },
  },
  {
    id: "woocommerce",
    icon: SiWoo,
    iconClassName: "text-[#9B5C8F]",
    title: "We’d suggest WooCommerce because:",
    text: "It’s fully customisable, handles unusual product logic and pricing, suits content-heavy stores, and has no platform fee.",
    cta: { label: "Talk it through with us", href: "/contact" },
  },
];

export const ecommerceIncluded = [
  {
    id: "discovery",
    icon: "/images/common/stat-icons/search.svg",
    title: "Product discovery",
    description:
      "Collections, filters, search & merchandising that help people find the right product fast.",
  },
  {
    id: "product-pages",
    icon: "/images/common/stat-icons/layout.svg",
    title: "Product pages that convert",
    description:
      "Images, options, sizing, delivery and returns where the buyer needs them, on a phone first.",
  },
  {
    id: "checkout",
    icon: "/images/common/stat-icons/basket.svg",
    title: "Basket and checkout",
    description:
      "Express payments, fewer fields, clear delivery costs, and every step tested on real phones.",
  },
];

export const ecommerceFeaturedWork = {
  image: "/images/home/ivy-work-img.jpg",
  imageAlt: "The Ivy & Duke homepage on a laptop",
  tags: ["Featured", "Ecommerce", "WooCommerce", "CRO"],
  title: "Ivy & Duke",
  description:
    "A family-run maker of handmade dog beds. 49 fixes across the buy box, checkout and speed lifted revenue 16% in the first full week.",
  facts: [
    { label: "Role", value: "Store audit, CRO, build" },
    { label: "Platform", value: "WooCommerce" },
  ],
  cta: { label: "View case study", href: "/work/ivy-duke" },
};

export const ecommerceWork = [
  {
    id: "ndifo-safari",
    image: "/images/services/ndifo-custom-app-casestudy.png",
    imageAlt: "The Ndifo Safari website on a laptop",
    title: "Ndifo Safari",
    subtitle: "Luxury safari website redesigned.",
    cta: { label: "Visit live site", href: "/work" },
  },
  {
    id: "fultons",
    image: "/images/services/fultons-custom-app-casestudy.png",
    imageAlt: "The Fultons Jewellery website on a laptop",
    title: "Fultons Jewellery",
    subtitle: "WooCommerce shop for a jeweller in Keswick.",
    cta: { label: "Visit live site", href: "/work" },
  },
  {
    // Not in the Figma section for now; remove draft to show it again.
    draft: true,
    id: "trend-furnishings",
    image: "/images/services/trend-furnishing-custom-app-casestudy.png",
    imageAlt: "The Trend Furnishings website on a laptop",
    title: "Trend Furnishings",
    subtitle:
      "Made-to-measure curtains, priced live as customers enter their sizes.",
    cta: { label: "Visit live site", href: "/work" },
  },
  {
    // Not in the Figma section for now; remove draft to show it again.
    draft: true,
    id: "smokey-carter",
    image: "/images/services/smokey-carter-custom-app-casestudy.png",
    imageAlt: "The Smokey Carter website on a laptop",
    title: "The Smokey Carter",
    subtitle: "Award-winning BBQ rubs and sauces, made easy to shop.",
    cta: { label: "Visit live site", href: "/work/smokey-carter" },
  },
  {
    // Not in the Figma section for now; remove draft to show it again.
    draft: true,
    id: "lola-blake",
    image: "/images/services/lola-blake-custom-app-casestudy.png",
    imageAlt: "The Lola + Blake website on a laptop",
    title: "Lola + Blake",
    subtitle: "Faster nightwear shop, with speed and checkout work.",
    cta: { label: "Visit live site", href: "/work" },
  },
].filter(({ draft }) => !draft);

export const ecommerceFormServices = [
  "Launch store",
  "Growth store",
  "Store migration",
];

export const ecommercePricingPlans = [
  {
    id: "launch-store",
    name: "Launch store",
    prefix: "From",
    price: "£3,500",
    timeline: "4 to 6 weeks.",
    youGet:
      // Add the product limit here (it was "up to [X] products").
      "Shopify or WooCommerce, payments, shipping, core emails, training.",
    bestFor: "New brands and small catalogues.",
    ctaLabel: "Plan my store",
    ctaHref: "/contact",
  },
  {
    id: "growth-store",
    name: "Growth store",
    prefix: "From",
    price: "£6,000",
    timeline: "8 to 12 weeks.",
    youGet:
      "Custom design, product filters and discovery, custom product logic, integrations, email flows.",
    bestFor: "Growing stores that need more than a theme.",
    ctaLabel: "Plan a growth",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "store-migration",
    name: "Store migration",
    prefix: "From",
    price: "£2,500",
    timeline: "6 to 10 weeks.",
    youGet:
      "Products, customers, orders and URLs moved, redirects set, rankings protected, then a redesign if needed.",
    bestFor: "Stores leaving another platform or an old build.",
    ctaLabel: "Plan a migration",
    ctaHref: "/contact",
  },
];

export const wordpressHeroStats = [
  {
    id: "no-templates",
    icon: "/images/common/stat-icons/layout.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "No Templates",
    description: "Custom design every time",
  },
  {
    id: "easy-edit",
    icon: "/images/common/stat-icons/pencil.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Easy to edit",
    description: "Elementor or block editor",
  },
  {
    id: "support",
    icon: "/images/common/stat-icons/care.svg",
    iconAlt: "",
    width: 60,
    height: 52,
    iconClassName: "h-[39px] w-[45px] max-sm:h-[31px] max-sm:w-[36px]",
    value: "3 months support",
    description: "Included with every build",
  },
];

export const wordpressFit = [
  {
    id: "good-fit",
    icon: "/images/common/stat-icons/check.svg",
    title: "Good fit:",
    points: [
      "Content-led marketing sites.",
      "Complex page and content structures.",
      "WooCommerce.",
      "Teams that need familiar editing.",
      "Businesses that value a large ecosystem.",
    ],
    cta: { label: "Discuss your WordPress site", href: "/contact" },
    featured: true,
  },
  {
    id: "another-route",
    icon: "/images/common/stat-icons/map-pin.svg",
    title: "Consider another route",
    points: [
      "A highly bespoke application workflow may belong in a custom app.",
      "A simple design-led marketing site may be better served by Webflow.",
    ],
    note: "We recommend the route that creates the least long-term problems.",
    cta: {
      label: "See custom software",
      href: "/services/custom-app-development",
    },
  },
];

export const wordpressServices = [
  {
    id: "design-build",
    icon: "/images/common/stat-icons/pencil.svg",
    iconClassName: "text-dark-pink",
    title: "Custom design\nand build",
    description:
      "Original designs built around your content and how your team edits it. No pre-made themes.",
    className: "bg-dark-pink/10",
  },
  {
    id: "woocommerce",
    icon: "/images/common/stat-icons/cart.svg",
    iconClassName: "text-orange",
    title: "WooCommerce\nstore",
    description:
      "Stores with checkout, payments and product setup. See Ecommerce for store pricing.",
    className: "bg-orange/10",
  },
  {
    id: "functionality",
    icon: "/images/common/stat-icons/gear.svg",
    iconClassName: "text-dark-pink",
    title: "Custom\nfunctionality",
    description:
      "Plugins, custom post types and integrations when off-the-shelf plugins don’t fit.",
    className: "bg-dark-pink/10",
  },
  {
    id: "learndash",
    icon: "/images/common/stat-icons/monitor.svg",
    iconClassName: "text-blue",
    title: "LearnDash and\nmembership",
    description:
      "Courses, member areas and gated content, with payments built in.",
    className: "bg-blue/10",
  },
];

export const wordpressProcess = [
  {
    id: "plan",
    title: "Plan the content\nstructure",
    description: "Pages, content types and how everything links together.",
    className: "col-start-1 row-start-1 justify-end gap-[41px] pr-[176px]",
    cardClassName: "w-[225px]",
    numberClassName: "mt-[49px]",
  },
  {
    id: "build",
    title: "Build the editing\nexperience",
    description:
      "Templates and blocks your team can use without breaking the design.",
    className: "col-start-1 row-start-2 justify-end gap-[60px] pr-[73px]",
    cardClassName: "w-[267px]",
    numberClassName: "mt-[6px]",
  },
  {
    id: "test",
    title: "Test performance\nand integrations",
    description:
      "Speed, forms, tracking and every integration checked before launch.",
    className:
      "col-start-2 row-start-2 flex-row-reverse justify-end gap-[60px] pl-[73px]",
    cardClassName: "w-[262px]",
    numberClassName: "mt-[6px]",
  },
  {
    id: "hand-over",
    title: "Hand over,\nguarantee, support",
    description: "Training, then 3 months of support included after delivery.",
    className:
      "col-start-2 row-start-1 flex-row-reverse justify-end gap-[41px] pl-[176px]",
    cardClassName: "w-[249px]",
    numberClassName: "mt-[49px]",
  },
];

export const wordpressFormServices = [
  "Focused WordPress site",
  "Custom WordPress build",
  "Membership / learning site",
];

export const wordpressPricingPlans = [
  {
    id: "focused",
    name: "Focused WordPress site",
    prefix: "From",
    price: "£1,500",
    timeline: "3 to 4 weeks.",
    youGet:
      "Custom design, up to 5 pages, Elementor or block editor, SEO setup, training.",
    bestFor: "Small business sites.",
    ctaLabel: "Get started",
    ctaHref: "/contact",
  },
  {
    id: "custom",
    name: "Custom WordPress build",
    prefix: "From",
    price: "£3,500",
    timeline: "6 to 8 weeks.",
    youGet:
      "Full custom design, content structure, custom post types, integrations, migration with redirects.",
    bestFor: "Growing businesses with lots of content.",
    ctaLabel: "Tell us what you need",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "membership",
    name: "Membership / learning site",
    prefix: "From",
    price: "£4,000",
    timeline: "8 to 12 weeks.",
    youGet:
      "LearnDash or membership setup, payments, member areas, course structure.",
    bestFor: "Course creators, clubs, member organisations.",
    ctaLabel: "Plan my membership site",
    ctaHref: "/contact",
  },
];

export const woocommerceHeroStats = [
  {
    id: "trend-furnishings",
    icon: "/images/common/stat-icons/pencil.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Trend Furnishings",
    description:
      "Made-to-measure curtains, priced\nlive as customers enter their sizes",
  },
  {
    id: "ivy-duke",
    icon: "/images/common/stat-icons/chart-up.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Ivy & Duke",
    description: "Revenue +16% in the first week\nafter our changes",
  },
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £3,500",
    description: "Stores built around your\nproducts",
  },
];

export const woocommerceFit = [
  {
    id: "good-fit",
    icon: "/images/common/stat-icons/target.svg",
    title: "Good fit",
    points: [
      "Products need configurators, custom sizes or unusual variants.",
      "Trade accounts, memberships or content and commerce on one site.",
      "The business already runs on WordPress.",
      "You want no platform fee and full control of the checkout.",
    ],
  },
  {
    id: "another-route",
    icon: "/images/common/stat-icons/map-pin.svg",
    title: "Consider another route",
    points: [
      "A standard catalogue where speed to market matters.",
      "You want hosting, payments and checkout handled for you.",
      "The team prefers a locked-down admin.",
    ],
    dark: true,
    showNote: true,
  },
];

export const woocommerceChecks = [
  {
    id: "store-url",
    icon: HiLink,
    iconClassName: "bg-blue",
    title: "Enter Your\nstore URL",
  },
  {
    id: "hardest-product",
    icon: LuTarget,
    iconClassName: "bg-dark-pink",
    title: "Hardest\nproduct to sell",
  },
];

export const woocommerceIncluded = [
  {
    id: "product-logic",
    icon: "/images/common/stat-icons/gear.svg",
    iconClassName: "bg-dark-pink",
    title: "Product logic (first)",
    description:
      "Variable products, configurators, made-to-measure pricing, add-ons and trade price tiers.",
  },
  {
    id: "theme",
    icon: "/images/common/stat-icons/pencil.svg",
    iconClassName: "bg-orange",
    title: "Custom theme",
    description:
      "Designed for the range, built lean so it stays fast under a large catalogue.",
  },
  {
    id: "checkout",
    icon: "/images/common/stat-icons/cart.svg",
    iconClassName: "bg-blue",
    title: "Checkout and payments",
    description:
      "Stripe, PayPal, Apple Pay and Google Pay set up properly, fewer fields, tested on phones.",
  },
  {
    id: "performance",
    icon: "/images/common/stat-icons/shield.svg",
    iconClassName: "bg-dark-pink",
    title: "Performance and security",
    description:
      "Caching, image handling, updates and backups, so the store stays quick and safe.",
  },
];

export const woocommerceFormServices = [
  "WooCommerce store",
  "Custom product store",
  "Migration to WooCommerce",
];

export const woocommercePricingDetails = [
  {
    key: "timeline",
    label: "Timeline",
    icon: "/images/services/timeline-icon-pricing.svg",
  },
  {
    key: "youGet",
    label: "You get",
    icon: "/images/services/you-get-icon-pricing.svg",
  },
];

export const woocommercePricingPlans = [
  {
    id: "store",
    name: "WooCommerce store",
    prefix: "From",
    price: "£3,500",
    timeline: "4 to 6 weeks.",
    youGet:
      "Custom theme, products set up, payments, shipping, core emails, training.",
    ctaLabel: "Talk through your store",
    ctaHref: "/contact",
  },
  {
    id: "custom-product",
    name: "Custom product store",
    prefix: "From",
    price: "£6,000",
    timeline: "8 to 12 weeks.",
    youGet:
      "Everything in the store tier, plus made-to-measure pricing, configurators, add-ons or trade accounts.",
    ctaLabel: "Show hardest product",
    ctaHref: "#woocommerce-check",
    featured: true,
  },
  {
    id: "migration",
    name: "Migration to\nWooCommerce",
    prefix: "From",
    price: "£2,500",
    timeline: "6 to 10 weeks.",
    youGet:
      "Products, customers, orders and URLs moved from Shopify, Magento or Squarespace, redirects set.",
    ctaLabel: "Plan my migration",
    ctaHref: "/contact",
  },
];

export const shopifyHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £3,500",
    description: "Shopify stores built for your range",
  },
  {
    id: "running-costs",
    icon: "/images/common/stat-icons/document.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Running costs",
    description: "Every app named and costed",
  },
  {
    id: "ownership",
    icon: "/images/common/stat-icons/key.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "You own it",
    description: "Store and theme code are\nyours",
  },
];

export const shopifyBuild = [
  {
    id: "theme",
    icon: "/images/common/stat-icons/pencil.svg",
    title: "Custom\ntheme design:",
    description:
      "Designed for the range, not adapted from a marketplace theme with the logo swapped.",
  },
  {
    id: "integrations",
    icon: "/images/common/stat-icons/gear.svg",
    title: "Integrations:",
    description:
      "Stock, fulfilment, accounting, email and marketplaces connected properly.",
  },
  {
    id: "checkout",
    icon: "/images/common/stat-icons/cart.svg",
    title: "Checkout and\npayments:",
    description:
      "Shopify Payments, Shop Pay, express payments and discount logic, tested on real phones.",
  },
];

export const shopifyBuildPoints = [
  "Online Store 2.0 sections your team can edit.",
  "Klaviyo email flows.",
  "Product data and filters.",
  "Apps only where needed.",
];

export const shopifyProjects = [
  {
    id: "superfeet",
    image: "/images/services/superfeet-shopify-projects.png",
    imageWidth: 1120,
    imageHeight: 1026,
    imageAlt: "Superfeet online store pages",
    accent: "#FFB81C",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description:
          "A big HO and N scale range that was hard to browse from the homepage.",
      },
      {
        icon: "built",
        title: "What we built:",
        description:
          "A redesigned homepage that takes collectors straight to their scale, brand and new arrivals.",
      },
    ],
    ctaLabel: "See all our ecommerce work",
    href: "/work",
  },
  {
    // Hidden for now; remove draft to show it.
    draft: true,
    id: "project-2",
    image: "/images/services/project-2-shopify-projects.png",
    imageWidth: 1120,
    imageHeight: 1026,
    imageAlt: "Shopify store project",
    accent: "#FFB81C",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description:
          "Hundreds of products to load, with filters that didn’t match how customers shop.",
      },
      {
        icon: "built",
        title: "What we built:",
        description:
          "A product upload template and filter setup, so the range can be added fast and filtered properly.",
      },
    ],
    ctaLabel: "See all our ecommerce work",
    href: "/work",
  },
  {
    // Hidden until the real content is added; remove draft to show it.
    draft: true,
    id: "project-3",
    image: "/images/services/project-3-shopify-projects.png",
    imageWidth: 1120,
    imageHeight: 1026,
    imageAlt: "Shopify store project",
    accent: "#FFB81C",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description: "[one line, ideally in the client’s words]",
      },
      {
        icon: "built",
        title: "What we built:",
        description: "[one line, ideally in the client’s words]",
      },
    ],
    ctaLabel: "See all our ecommerce work",
    href: "/work",
  },
  {
    // Hidden until the real content is added; remove draft to show it.
    draft: true,
    id: "project-4",
    image: "/images/services/project-4-shopify-projects.png",
    imageWidth: 1120,
    imageHeight: 1026,
    imageAlt: "Shopify store project",
    accent: "#FFB81C",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description: "[one line, ideally in the client’s words]",
      },
      {
        icon: "built",
        title: "What we built:",
        description: "[one line, ideally in the client’s words]",
      },
    ],
    ctaLabel: "See all our ecommerce work",
    href: "/work",
  },
].filter(({ draft }) => !draft);

export const shopifyPricingDetails = [
  {
    key: "timeline",
    label: "Timeline",
    icon: "/images/services/timeline-icon-pricing.svg",
  },
  {
    key: "bestFor",
    label: "For",
    icon: "/images/services/you-get-icon-pricing.svg",
  },
  {
    key: "includes",
    label: "Includes",
    icon: "/images/services/best-for-icon-pricing.svg",
  },
];

export const shopifyPricingPlans = [
  {
    id: "starter",
    name: "Starter store",
    prefix: "From",
    price: "£3,500",
    timeline: "4 to 6 weeks.",
    bestFor: "New brands and smaller ranges.",
    includes:
      "Premium theme set up and styled to your brand · Key pages · Products loaded · Payments and shipping · SEO basics.",
    ctaLabel: "Get started",
    ctaHref: "/contact",
  },
  {
    id: "growth",
    name: "Growth store",
    prefix: "From",
    price: "£6,000",
    timeline: "8 to 12 weeks.",
    bestFor: "Growing brands with a bigger range or custom needs.",
    includes:
      "Custom theme designed for your range · Filters and product data · Integrations · Klaviyo flows · Speed work.",
    ctaLabel: "Tell us what you need",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "migration",
    name: "Migration to Shopify",
    prefix: "From",
    price: "£2,500",
    timeline: "6 to 10 weeks.",
    bestFor: "Stores moving from WooCommerce, Magento or Squarespace.",
    includes:
      "Products, customers, orders, redirects and SEO moved · Theme rebuilt or restyled · Rankings checked after launch.",
    ctaLabel: "Plan my migration",
    ctaHref: "/contact",
  },
];

export const shopifyFormServices = [
  "Starter store",
  "Growth store",
  "Migration to Shopify",
];

export const googleAdsHeroStats = [
  {
    id: "pages",
    icon: "/images/common/stat-icons/layout.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "In-House Pages",
    description: "By the same team",
  },
  {
    id: "tracking",
    icon: "/images/common/stat-icons/target.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Tracking in week one",
    description: "Conversions set up properly",
  },
  {
    id: "reporting",
    icon: "/images/common/stat-icons/document.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Clear Reporting",
    description: "Every month",
  },
];

export const googleAdsFit = [
  {
    id: "good-fit",
    title: "Good fit:",
    description:
      "People already search for what you sell, you can handle more enquiries, and you have at least £500 to £1,000 a month for ad spend on top of our fee.",
    cta: { label: "Get audit", href: "/contact" },
  },
  {
    id: "also-a-fit",
    title: "Also a fit:",
    description:
      "You’re already running ads, but you’re struggling to understand which campaigns are actually generating quality enquiries and bringing real potential customers.",
    cta: { label: "Get audit", href: "/contact" },
  },
  {
    id: "not-a-fit",
    title: "Not a fit:",
    description:
      "Nobody searches for your product yet, or the budget is under £500 a month. We’ll suggest SEO or Meta ads instead.",
    cta: { label: "Get audit", href: "/contact" },
  },
];

export const googleAdsProcess = [
  {
    id: "keywords",
    icon: "/images/common/stat-icons/search.svg",
    title: "Keywords\nwith intent",
    description:
      "Searches that mean someone wants to buy or enquire, grouped tightly so each ad group has one clear message.",
  },
  {
    id: "ads",
    icon: "/images/common/stat-icons/megaphone.svg",
    title: "Ads that state\nthe offer",
    description:
      "Price, proof and the next step in the ad itself, so the click is already half qualified.",
  },
  {
    id: "landing-page",
    icon: "/images/common/stat-icons/layout.svg",
    title: "A landing page\nper ad group",
    description:
      "Built with the campaign, using the same components as the site. Reduced header, one primary action, short form.",
  },
  {
    id: "tracking",
    icon: "/images/common/stat-icons/chart-up.svg",
    title: "Tracking past\nthe click",
    description:
      "Conversion events tagged with budget, fit and timing where the form captures them, fed back into bidding.",
  },
];

export const googleAdsResults = [
  {
    id: "sunbox",
    image: "/images/services/sunbox-google-ads-results.png",
    imageAlt: "Sunbox Campers website pages",
    title: "Sunbox Campers",
    description:
      "Campervan conversions with search ads and enquiries tracked in HubSpot.",
    stats: [
      {
        id: "conversion",
        icon: "/images/common/stat-icons/chart-up.svg",
        value: "37",
        label: "Conversion",
      },
      {
        id: "enquiries",
        icon: "/images/common/stat-icons/person.svg",
        value: "142",
        label: "Enquiries",
      },
      {
        id: "result",
        icon: "/images/common/stat-icons/calendar.svg",
        value: "30 days",
        label: "Results after",
      },
    ],
  },
  {
    id: "casabotanica",
    image: "/images/services/casabotanica-google-ads-results.png",
    imageAlt: "Casa Botanica Panama website pages",
    title: "Casa Botanica Panama",
    description:
      "Casa Botanica Panama Google Ads with bookings tracked end to end.",
    stats: [
      {
        id: "conversion",
        icon: "/images/common/stat-icons/chart-up.svg",
        value: "28",
        label: "Conversion",
      },
      {
        id: "enquiries",
        icon: "/images/common/stat-icons/person.svg",
        value: "96",
        label: "Enquiries",
      },
      {
        id: "result",
        icon: "/images/common/stat-icons/calendar.svg",
        value: "30 days",
        label: "Results after",
      },
    ],
  },
];

export const googleAdsChecks = [
  {
    id: "traffic",
    icon: LuLocateFixed,
    iconClassName: "bg-dark-pink",
    title: "Wasted\nkeywords",
  },
  {
    id: "cpc",
    icon: LuCoins,
    iconClassName: "bg-orange",
    title: "Tracking\ngaps",
  },
  {
    id: "conversions",
    icon: TbChartBarPopular,
    iconClassName: "bg-blue",
    title: "Ad-to-page\nmatch",
  },
  {
    id: "roi",
    icon: LuShieldCheck,
    iconClassName: "bg-[#3A3A36]",
    title: "Cost per\nenquiry",
  },
];

export const googleAdsPricingDetails = [
  {
    key: "adSpend",
    label: "Ad spend",
    icon: "/images/services/timeline-icon-pricing.svg",
  },
  {
    key: "bestFor",
    label: "For",
    icon: "/images/services/you-get-icon-pricing.svg",
  },
  {
    key: "includes",
    label: "Includes",
    icon: "/images/services/best-for-icon-pricing.svg",
  },
];

export const googleAdsPricingPlans = [
  {
    id: "starter",
    name: "Starter",
    prefix: "From",
    price: "£500",
    suffix: "a month",
    priceNote: "ad spend up to £2,000 a month",
    adSpend: "Up to £2,000 a month.",
    bestFor: "Local and niche services.",
    includes:
      "Search campaign · Keyword and negative keyword lists · Conversion tracking · Monthly report.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
  {
    id: "growth",
    name: "Growth",
    prefix: "From",
    price: "£750",
    suffix: "a month",
    priceNote: "(up to £5,000)",
    adSpend: "Up to £5,000 a month.",
    bestFor: "Growing businesses and online stores.",
    includes:
      "Everything in Starter · Shopping or Performance Max · Remarketing · Monthly call.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    prefix: "From",
    price: "£1,000",
    suffix: "a month",
    priceNote: "(£5,000+)",
    adSpend: "£5,000+ a month.",
    bestFor: "Bigger budgets, several campaigns.",
    includes:
      "Everything in Growth · Several campaigns and locations · Landing page testing · Fortnightly check-ins.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
];

export const googleAdsFormServices = ["Starter", "Growth", "Scale"];

export const metaAdsHeroStats = [
  {
    id: "creative",
    icon: "/images/common/stat-icons/megaphone.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Creative Included",
    description: "In every plan",
  },
  {
    id: "pages",
    icon: "/images/common/stat-icons/layout.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "In-House Pages",
    description: "By the same team",
  },
  {
    id: "reply",
    icon: "/images/common/stat-icons/chat.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Human Reply",
    description: "Within one working day",
  },
];

export const metaAdsProcess = [
  {
    id: "offer",
    title: "One specific offer:",
    description:
      "Something a stranger would genuinely want: a free review, a sample, a practical guide or a first session. A real reason to act, not a generic “get in touch”.",
  },
  {
    id: "creative",
    title: "Creative that names the problem:",
    description:
      "We open with the problem your customer has, before we mention what you sell. Static and video ads that feel familiar to them, with founder-led video where it builds trust.",
  },
  {
    id: "page",
    title: "A page that continues the ad:",
    description:
      "Same headline and offer as the ad, so people know they’re in the right place. A short form, three fields at most, on a page built for the campaign instead of your homepage.",
  },
  {
    id: "follow-up",
    title: "Follow-up that happens:",
    description:
      "An instant confirmation email, then a real person replies within one working day. A short email sequence keeps the lead warm until they’re ready to talk.",
  },
];

export const metaAdsFit = [
  {
    id: "worth-it",
    title: "Usually worth it",
    points: [
      "Ecommerce brands with a visual product and a margin that supports paid acquisition.",
      "Local services with a clear first offer: lessons, consultations, clinics.",
      "Lead generation with a specific deliverable, like a review or a guide.",
      "Remarketing to people who visited the site or store.",
    ],
    featured: true,
  },
  {
    id: "not",
    title: "Usually not",
    points: [
      "High-value B2B with a long cycle and no first offer: LinkedIn or search usually does better.",
      "A store with a checkout that leaks: fix that first, then buy traffic.",
      "“Brand awareness” with nothing to measure.",
    ],
    note: "We will tell you which it is before you spend.",
  },
];

// One result only, so ServiceResults shows it as a single wide card.
// Placeholder: the Drive UK description and numbers are waiting on the
// real Meta Ads figures.
export const metaAdsResults = [
  {
    id: "drive-uk",
    image: "/images/services/driveuk-custom-app-casestudy.png",
    imageAlt: "Drive UK Services website on a laptop",
    title: "Drive UK",
    description: "Drive UK Meta Ads results, with leads tracked end to end.",
    // Add the conversion and enquiry figures; the stats stay hidden until then.
    stats: [
      {
        id: "conversion",
        icon: "/images/common/stat-icons/chart-up.svg",
        value: "",
        label: "Conversion",
      },
      {
        id: "enquiries",
        icon: "/images/common/stat-icons/person.svg",
        value: "",
        label: "Enquiries",
      },
      {
        id: "result",
        icon: "/images/common/stat-icons/calendar.svg",
        value: "30 days",
        label: "Results after",
      },
    ],
  },
];

// Monthly management has no build timeline, so that row is left out.
export const metaAdsPricingDetails = shopifyPricingDetails.filter(
  ({ key }) => key !== "timeline",
);

export const metaAdsPricingPlans = [
  {
    id: "starter",
    name: "Starter",
    prefix: "From",
    price: "£500",
    suffix: "a month",
    bestFor: "Local services with one offer.",
    includes:
      "One campaign · Ad copy and static creative · Pixel and conversion tracking · Monthly report.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
  {
    id: "growth",
    name: "Growth",
    prefix: "From",
    price: "£750",
    suffix: "a month",
    bestFor: "Online stores and growing businesses.",
    includes:
      "Everything in Starter · Short video direction · Remarketing · Creative tested weekly · Monthly call.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    prefix: "From",
    price: "£1,000",
    suffix: "a month",
    bestFor: "Several offers, products or locations.",
    includes:
      "Everything in Growth · Several campaigns · Landing page testing · Fortnightly check-ins.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
];

export const metaAdsFormServices = ["Starter", "Growth", "Scale"];

export const printEventsHeroStats = [
  {
    id: "revisions",
    icon: "/images/common/stat-icons/refresh.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Two rounds",
    description: "Two Revision Rounds Included",
  },
  {
    id: "files",
    icon: "/images/common/stat-icons/document.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Print-ready files",
    description: "Checked before press",
  },
  {
    id: "printer",
    icon: "/images/common/stat-icons/printer.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Printer Liaison",
    description: "So you don’t have to",
  },
];

export const printEventsItems = [
  {
    id: "flyers",
    icon: "/images/common/stat-icons/printer.svg",
    iconClassName: "bg-dark-pink",
    title: "Flyers, leaflets\n& postcards",
    description:
      "A5, A4, DL and folded formats for handouts, mailers and counter displays.",
  },
  {
    id: "brochures",
    icon: "/images/common/stat-icons/document.svg",
    iconClassName: "bg-orange",
    title: "Brochures and\ncatalogues",
    description:
      "Service brochures, product catalogues and price lists, print and PDF versions.",
  },
  {
    id: "business",
    icon: "/images/common/stat-icons/person.svg",
    iconClassName: "bg-blue",
    title: "Business cards\nand stationery",
    description: "Cards, letterheads, compliment slips, folders.",
  },
  {
    id: "graphics",
    icon: "/images/common/stat-icons/map-pin.svg",
    iconClassName: "bg-dark-pink",
    title: "Signage and vehicles",
    description:
      "Shop fronts, window graphics, wayfinding, van livery artwork.",
  },
  {
    id: "exhibition",
    icon: "/images/common/stat-icons/megaphone.svg",
    iconClassName: "bg-orange",
    title: "Exhibition and\nevent material",
    description:
      "Roller banners, backdrops, shell schemes, table cloths, lanyards, name badges.",
  },
];

export const printEventsWork = [
  {
    id: "davis-hughes",
    image: "/images/services/davis-hughes-print-events-work.png",
    imageAlt: "Davis Hughes parking flyer held in two hands",
    tag: "Flyer design",
    title: "Davis Hughes Flyer",
  },
  {
    id: "upheat",
    image: "/images/services/upheat-print-events-work.png",
    imageAlt: "Upheat plumbing and heating flyer held in two hands",
    tag: "Flyer design",
    title: "Upheat Plumbing Flyer",
  },
  {
    id: "virtue",
    image: "/images/services/virtue-print-events-work.png",
    imageAlt: "Virtue live webinar flyer held in two hands",
    tag: "Flyer design",
    title: "Virtue Property",
  },
  {
    id: "get-grade-5",
    image: "/images/services/get-grade-5-print-events-work.png",
    imageAlt: "Get Grade 5 Theory flyer held in two hands",
    tag: "Flyer design",
    title: "Get grade 5 theory",
  },
];

export const printEventsProcess = [
  {
    id: "brief",
    title: "Brief and sizes",
    description:
      "What it is for, who reads it, the format and the printer’s spec if you have one.",
    image: "/images/services/brief-print-events-process.png",
    imageAlt: "PDF, JPG and AI files feeding a project brief",
    width: 381,
    height: 190,
    className: "w-[481px]",
  },
  {
    id: "design",
    title: "Design to your guidelines",
    description:
      "Same type, colour and tone as the website. Two rounds of changes included.",
    image: "/images/services/design-print-events-process.png",
    imageAlt: "Brand design in an editor with CMYK colour values",
    width: 586,
    height: 190,
    className: "flex-1",
  },
  {
    id: "proof",
    title: "Proof and print set-up",
    description:
      "We check all print specifications, including bleed, crop marks, CMYK or spot colours, and image resolution, to ensure everything is print-ready.",
    image: "/images/services/proof-print-events-process.png",
    imageAlt: "Artwork passing a preflight check before the printer",
    width: 586,
    height: 170,
    className: "flex-1",
    imageFirst: true,
  },
  {
    id: "liaison",
    title: "Printer liaison",
    description:
      "We can supply files to your printer or recommend one, and deal with any questions they have.",
    image: "/images/services/liaison-print-events-process.png",
    imageAlt: "Print-ready files and the finished flyer",
    width: 381,
    height: 151,
    className: "w-[481px]",
    imageFirst: true,
  },
];

export const printEventsStand = [
  {
    id: "backdrops",
    title: "Backdrops and shell schemes",
    description: "Artwork to the organiser’s spec, checked before print.",
  },
  {
    id: "banners",
    title: "Roller banners",
    description: "Readable from three metres, one message each.",
  },
  {
    id: "literature",
    title: "Literature",
    description: "A single brochure or flyer that says what the website says.",
  },
  {
    id: "badges",
    title: "Badges and lanyards",
    description: "Team names, roles, consistent with the stand.",
  },
  {
    id: "giveaways",
    title: "Giveaways",
    description: "Only the useful ones, branded properly.",
  },
  {
    id: "follow-up",
    title: "Follow-up",
    description: "A landing page and email that continue the conversation.",
  },
];

export const printEventsPricing = [
  {
    id: "business-cards",
    piece: "Business cards",
    price: "£150",
    notes: "Front and back, print-ready.",
  },
  {
    id: "flyer",
    piece: "Flyer, leaflet or postcard",
    price: "£250",
    notes: "Single or double-sided, A5, A4 or DL.",
  },
  {
    id: "brochure",
    piece: "Brochure or catalogue",
    price: "£500",
    notes: "Up to 8 pages; longer quoted by page count.",
  },
  {
    id: "exhibition",
    piece: "Exhibition set",
    price: "£1,000",
    notes:
      "Backdrop, roller banner and one piece of literature. Typically 1 to 2 weeks.",
  },
  {
    id: "monthly",
    piece: "Monthly design",
    price: "£300",
    suffix: "a month",
    notes: "Regular print and social graphics, through Growth & Support.",
  },
];

export const printEventsFormServices = printEventsPricing.map(
  ({ piece }) => piece,
);

export const webflowHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £1,500",
    description: "Starter sites in 3 to 6 weeks",
  },
  {
    id: "editing",
    icon: "/images/common/stat-icons/pencil.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Your team edits",
    description: "Visual editor, no developer",
  },
  {
    id: "training",
    icon: "/images/common/stat-icons/team.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Training at handover",
    description: "So you’re confident from day one",
  },
];

export const webflowFit = [
  {
    id: "good-fit",
    title: "Good fit",
    points: [
      { text: "Design-led marketing sites and landing pages." },
      { text: "Teams who want to edit visually without a developer." },
      { text: "Startups and SaaS marketing sites that change often." },
      { text: "Sites that need fast, managed hosting out of the box." },
    ],
    image: "/images/services/good-fit-webflow-fit.png",
    imageAlt: "Webflow site on a laptop and phone",
    className:
      "bg-dark-pink text-white before:shadow-[0px_4px_74px_0px_#EC359340]",
    iconClassName: "text-white",
  },
  {
    id: "another-route",
    title: "Consider another route",
    points: [
      {
        text: "Large stores or complex product logic:",
        link: { label: "Ecommerce", href: "/services/ecommerce" },
      },
      {
        text: "Membership, LearnDash or heavy plugins:",
        link: { label: "WordPress", href: "/services/wordpress" },
      },
      {
        text: "Portals and applications:",
        link: {
          label: "Custom apps",
          href: "/services/custom-app-development",
        },
      },
    ],
    image: "/images/services/another-route-webflow-fit.png",
    imageAlt: "Shopify store and WordPress editor on a laptop and phone",
    className:
      "bg-white text-black before:shadow-[16px_16px_150px_0px_#00000017]",
    iconClassName: "text-blue",
  },
];

export const webflowProjects = [
  {
    id: "tycoon",
    image: "/images/services/tycoon-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Tycoon enterprise programme website on a laptop",
    accent: "#48B57A",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description:
          "A national schools programme that needed a site students and teachers could use easily.",
      },
      {
        icon: "built",
        title: "What we built:",
        description:
          "A redesigned website for the Tycoon enterprise competition, built on WordPress.",
      },
    ],
    quote: {
      name: "Peter jones",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    ctaLabel: "See all our work",
    href: "/work",
  },
  {
    id: "casabotanica",
    image: "/images/services/casabotanica-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Casa Botanica villa website on a laptop",
    accent: "#48B57A",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description:
          "Guests booked through third-party sites, with fees on every stay.",
      },
      {
        icon: "built",
        title: "What we built:",
        description:
          "A boutique villa website with a custom booking system, so guests book direct.",
      },
    ],
    quote: {
      name: "Peter jones",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    ctaLabel: "See all our work",
    href: "/work",
  },
  {
    id: "sunbox",
    image: "/images/services/sunbox-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Sunbox Campers campervan conversion website on a laptop",
    accent: "#48B57A",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description:
          "Enquiries came from several places, with no way to see which ads worked.",
      },
      {
        icon: "built",
        title: "What we built:",
        description: "A new website with every enquiry tracked into HubSpot.",
      },
    ],
    quote: {
      name: "Peter jones",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    ctaLabel: "See all our work",
    href: "/work",
  },
  {
    id: "drive-uk",
    image: "/images/services/driveuk-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Drive UK Services website on a laptop",
    accent: "#48B57A",
    points: [
      {
        icon: "problem",
        title: "The problem:",
        description: "[one line, ideally in the client’s words]",
      },
      {
        icon: "built",
        title: "What we built:",
        description: "[one line, ideally in the client’s words]",
      },
    ],
    quote: {
      name: "Peter jones",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    ctaLabel: "See all our work",
    href: "/work",
  },
];

export const webflowPricingDetails = shopifyPricingDetails;

export const webflowPricingPlans = [
  {
    id: "starter",
    name: "Starter site",
    prefix: "From",
    price: "£1,500",
    timeline: "3 to 6 weeks.",
    bestFor: "Small marketing sites and landing pages.",
    includes:
      "Custom design · Up to 5 pages · Contact form · SEO basics · Training.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
  {
    id: "business",
    name: "Business site",
    prefix: "From",
    price: "£2,500",
    timeline: "6 to 8 weeks.",
    bestFor: "Growing teams with a blog, case studies or several page types.",
    includes:
      "Everything in Starter · CMS collections · Integrations · More pages · Interactions.",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
    featured: true,
  },
  {
    id: "migration",
    name: "Migration to Webflow",
    prefix: "From",
    price: "£1,500",
    timeline: "6 to 8 weeks.",
    bestFor: "Sites moving from WordPress or Squarespace.",
    includes:
      "Like-for-like move of up to 15 pages and the blog · Redirects · Rankings checked after launch. A redesign during the move is priced as Business.",
    ctaLabel: "Get a migration quote",
    ctaHref: "/contact",
  },
];

export const webflowFormServices = webflowPricingPlans.map(({ name }) => name);

export const paidMediaHeroStats = [
  {
    id: "team",
    icon: "/images/common/stat-icons/team.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "One team",
    description: "Ads and landing pages together",
  },
  {
    id: "channels",
    icon: "/images/common/stat-icons/megaphone.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Google and Meta",
    description: "From £500 a month per channel",
  },
  {
    id: "leads",
    icon: "/images/common/stat-icons/target.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Leads, not clicks",
    description: "What we report on",
  },
];

export const paidMediaChannels = [
  {
    id: "google",
    logos: ["google"],
    title: "Google ads",
    description:
      "For people already searching for what you sell. Best for services with clear demand and online stores with search volume.",
    cta: { label: "See Google Ads", href: "/services/google-ads" },
  },
  {
    id: "meta",
    logos: ["meta"],
    title: "Meta ads",
    description:
      "For people who aren’t searching yet. Best for visual products and services with a clear first offer.",
    cta: { label: "See Meta Ads", href: "/services/meta-ads" },
  },
  {
    id: "both",
    logos: ["google", "meta"],
    title: "Both ads",
    description:
      "Google catches demand, Meta creates it, and remarketing on both brings back people who visited. Best once one channel is working.",
    cta: { label: "See the bundle price", href: "#paid-media-pricing" },
  },
];

export const paidMediaWaste = [
  {
    id: "search",
    icons: ["google", "searchConsole"],
    title: "Google Search",
    description:
      "High-intent queries, with a landing page per ad group that says exactly what the ad promised.",
  },
  {
    id: "social",
    icons: ["meta", "instagram"],
    title: "Meta and Instagram",
    description:
      "Recognition-led creative and a specific, low-effort offer such as a website review.",
  },
  {
    id: "landing-pages",
    icons: ["page", "googleAds"],
    title: "Landing pages",
    description:
      "Designed with the campaign, using the same components as the site.",
  },
  {
    id: "beyond",
    icons: ["campaign", "analytics"],
    title: "Beyond the click",
    description: "GA4, conversion APIs and lead quality fed back into bidding.",
  },
  {
    id: "budget",
    icons: ["chart", "budget"],
    title: "Results-led budget",
    description:
      "Spend moves towards the ad groups and audiences that produce qualified leads, not cheap clicks.",
  },
];

export const paidMediaPages = [
  {
    id: "search",
    tag: "Google search - high intent",
    tagClassName: "bg-blue/15 text-blue",
    title: "Exact the page saying what the\nad promised",
    description:
      "Reduced header, service-led H1 with price and trust, immediate proof, what is included, investment, short FAQ, short form. Call optional.",
    cta: { label: "See a search landing page", href: "/services/google-ads" },
    ad: {
      icon: FcGoogle,
      title: "Your Ad",
      text: "Get professional\nlandscaping designs\nfor your home.",
      intent: "High Intent",
      intentClassName: "text-blue",
    },
    features: [
      {
        id: "page",
        icon: LuPanelsTopLeft,
        className: "text-blue",
        name: "Relevant\nLanding Page",
      },
      {
        id: "messaging",
        icon: LuMessageSquareText,
        className: "text-dark-pink",
        name: "Winning\nMessaging",
      },
      {
        id: "proof",
        icon: LuStar,
        className: "text-orange",
        name: "Social Proof",
      },
      {
        id: "cta",
        icon: LuPanelBottom,
        className: "text-dark-pink",
        name: "Clear CTA",
      },
    ],
  },
  {
    id: "social",
    tag: "Meta - lower intent",
    tagClassName: "bg-orange/20 text-orange",
    title: "Start With Their Problem, Not\nYour Product",
    description:
      "Recognition-led headline, a short founder video, a specific review offer with a sample deliverable, three-step route and an ultra-short form.",
    cta: { label: "See a social landing page", href: "/services/meta-ads" },
    ad: {
      icon: FaMeta,
      iconClassName: "text-[#0081FB]",
      title: "Social Ad",
      text: "Get inspired with\ncreative landscape\nideas for your home.",
      intent: "Lower Intent",
      intentClassName: "text-orange",
    },
    features: [
      {
        id: "video",
        icon: LuSquarePlay,
        className: "text-blue",
        name: "Video First",
        text: "Build trust",
      },
      {
        id: "review",
        icon: TbMessageStar,
        className: "text-dark-pink",
        name: "Sample Review",
        text: "Show results",
      },
      {
        id: "route",
        icon: LuRoute,
        className: "text-orange",
        name: "3-Step Route",
        text: "Keep it simple",
      },
      {
        id: "form",
        icon: LuZap,
        className: "text-dark-pink",
        name: "Short Form",
        text: "Capture interest",
      },
    ],
  },
];

export const paidMediaPricingDetails = [
  {
    key: "bestFor",
    label: "Best for",
    icon: "/images/services/you-get-icon-pricing.svg",
  },
  {
    key: "includes",
    label: "Includes",
    icon: "/images/services/best-for-icon-pricing.svg",
  },
];

export const paidMediaPricingPlans = [
  {
    id: "google",
    name: "Google Ads",
    prefix: "From",
    price: "£500",
    suffix: "a month",
    bestFor: "People already searching",
    includes:
      "Search campaign · Keywords and negatives · Conversion tracking · Monthly report",
    ctaLabel: "See Google Ads",
    ctaHref: "/services/google-ads",
  },
  {
    id: "meta",
    name: "Meta ads",
    prefix: "From",
    price: "£500",
    suffix: "a month",
    bestFor: "People not searching yet",
    includes:
      "Ad copy and static creative · Pixel and conversion tracking · Monthly report",
    ctaLabel: "See Meta Ads",
    ctaHref: "/services/meta-ads",
    featured: true,
  },
  {
    id: "both",
    name: "Google + Meta",
    prefix: "From",
    price: "£900",
    suffix: "a month",
    bestFor: "Catching and creating demand, with remarketing on both",
    includes:
      "Everything in both · One combined monthly report · Budget moved between channels based on results",
    ctaLabel: "Book a 15-min call",
    ctaHref: BOOK_CALL_HREF,
  },
];

export const paidMediaFormServices = paidMediaPricingPlans.map(
  ({ name }) => name,
);

export const brandingHeroStats = [
  {
    id: "price",
    icon: "/images/common/stat-icons/pound-coin.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "From £1,000",
    description: "Brand refresh in 2 to 3 weeks",
  },
  {
    id: "ownership",
    icon: "/images/common/stat-icons/key.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Full Ownership",
    description: "Logo, guidelines, templates",
  },
  {
    id: "approval",
    icon: "/images/common/stat-icons/check.svg",
    iconAlt: "",
    width: 60,
    height: 60,
    iconClassName: "size-[45px] max-sm:size-[36px]",
    value: "Direction Approval",
    description: "Before we build the full system",
  },
];

export const brandingNeeds = [
  {
    id: "refresh",
    title: "A refresh fits when:",
    description:
      "people already recognise your brand, but it looks dated or inconsistent across channels.",
  },
  {
    id: "rebrand",
    title: "A rebrand fits when:",
    description:
      "the business has changed, you’re moving upmarket, or the brand no longer matches who you sell to.",
  },
  {
    id: "new-brand",
    title: "A new brand fits when:",
    description: "you’re launching, or you’ve been getting by with a DIY logo.",
  },
];

export const brandingProcess = [
  {
    id: "positioning",
    icon: "/images/services/positioning-icon-branding-process.svg",
    iconWidth: 38,
    iconHeight: 54,
    title: "Positioning",
    description:
      "We agree who you’re for, what makes you different and how you should sound.",
    className: "top-[140px] left-[-10px] z-10",
  },
  {
    id: "direction",
    icon: "/images/services/direction-icon-branding-process.svg",
    iconWidth: 35,
    iconHeight: 44,
    title: "Direction",
    description:
      "You see one or two clear directions and approve one before we go further.",
    className: "top-[320px] left-[245px] z-20",
  },
  {
    id: "system",
    icon: "/images/services/system-icon-branding-process.svg",
    iconWidth: 44,
    iconHeight: 44,
    title: "The system",
    description:
      "Logo, colour, type, imagery, tone of voice and guidelines, built to work together.",
    className: "top-[320px] left-[580px] z-30",
  },
  {
    id: "rollout",
    icon: "/images/services/rollout-icon-branding-process.svg",
    iconWidth: 47,
    iconHeight: 53,
    title: "Rollout",
    description:
      "We apply it to your website, socials and key documents so it’s consistent from day one.",
    className: "top-[100px] right-[-15px] z-20",
  },
];

export const brandingCaseStudies = [
  {
    id: "loop",
    image: "/images/services/loop-branding-case-study.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Loop Asset Management brand identity",
    accent: "#62DCC3",
    title: "Loop Asset Management",
    description:
      "A full identity built from scratch: the Loop wordmark, a fresh mint and deep navy palette, and a brand guide that keeps every document, deck and social post looking like one business.",
    quote: {
      name: "Alex, Founder, Loop Asset Management",
      text: "CreativePixels did an incredible job helping us to create branding material from scratch. They were extremely flexible, and exceeded our expectations.",
    },
    href: "/work",
  },
  {
    id: "custodia",
    image: "/images/services/custodia-branding-case-study.png",
    imageWidth: 1099,
    imageHeight: 916,
    imageAlt: "Custodia brand guidelines",
    accent: "#1980C3",
    title: "Custodia",
    description:
      "A brand guide for a technology company working in security, cloud and governance. A strong mark, a deep navy and bright blue palette, and a set of service icons that make technical services easy to tell apart.",
    quote: {
      name: "John Smith",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    href: "/work",
  },
  {
    id: "kj-golf-academy",
    image: "/images/services/kj-golf-branding-case-study.png",
    imageWidth: 1099,
    imageHeight: 916,
    imageAlt: "KJ Golf Academy brand guidelines",
    accent: "#518D00",
    title: "KJ Golf Academy",
    description:
      "A sporty identity for a golf academy: a KJ monogram with a golf ball and club built in, a fresh green palette, and a brand pattern made from the mark for kit, signage and social.",
    quote: {
      name: "John Smith",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    href: "/work",
  },
  {
    id: "homecare-living",
    image: "/images/services/homecare-living-branding-case-study.png",
    imageWidth: 1099,
    imageHeight: 916,
    imageAlt: "Homecare Living brand guidelines",
    accent: "#B6A587",
    title: "Homecare Living",
    description:
      "A warm, calm identity for a homecare business. A classic serif wordmark with an HL monogram, the line “Crafted with care”, and soft natural tones with deep green, so it feels like home, not a clinic.",
    quote: {
      name: "John Smith",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    href: "/work",
  },
  {
    id: "chloes-cleaning-crew",
    image: "/images/services/chloes-cleaning-crew-branding-case-study.png",
    imageWidth: 1099,
    imageHeight: 916,
    imageAlt: "Chloe’s Cleaning Crew brand guidelines",
    accent: "#3497FF",
    title: "Chloe’s Cleaning Crew",
    description:
      "A bright, friendly identity for a cleaning company: a sparkle mark, a navy and fresh green palette, and clear rules so every leaflet, post and page looks like the same team.",
    quote: {
      name: "John Smith",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus. Vivamus libero diam, hendrerit et elit sit amet, pulvinar blandit",
    },
    href: "/work",
  },
  {
    // Not in the Figma slider for now; remove draft to show it again.
    draft: true,
    id: "little-astro",
    image: "/images/services/project-2-branding-case-study.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Brand identity project",
    accent: "#62DCC3",
    title: "Little Astro",
    description:
      "Brand material created from scratch, from the identity to print and social templates, so everything looks like one business.",
    href: "/work",
  },
  {
    // Not in the Figma slider for now; remove draft to show it again.
    draft: true,
    id: "drive-uk",
    image: "/images/services/project-3-branding-case-study.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Brand identity project",
    accent: "#62DCC3",
    title: "Drive UK",
    description:
      "A clear, consistent look across the driving school’s website, local area pages and printed materials.",
    href: "/work/drive-uk",
  },
  {
    // Hidden until the real content is added; remove draft to show it.
    draft: true,
    id: "project-4",
    image: "/images/services/project-4-branding-case-study.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Brand identity project",
    accent: "#62DCC3",
    title: "What we did and where it was rolled out.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In in nisl erat. Mauris ac condimentum risus.",
    href: "/work",
  },
].filter(({ draft }) => !draft);

export const brandingIdentityItems = [
  {
    id: "logo-and-mark",
    type: "image",
    title: "Logo and mark",
    description:
      "A primary logo, a simpler mark and versions for small spaces like favicons and social icons.",
    image: "/images/services/logo-mark-branding-identity.png",
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: "Brand mark in orange",
  },
  {
    id: "typography",
    type: "typography",
    title: "Typography",
    description:
      "One or two typefaces with clear rules for headings, body and buttons.",
  },
  {
    id: "colour-palette",
    type: "palette",
    title: "Colour Palette",
    description:
      "A palette with accessible pairings, ready for screen and print.",
    colours: [
      { id: "white", hex: "FFFFFF", className: "bg-white text-black" },
      { id: "black", hex: "000000", className: "bg-black text-white" },
      { id: "orange", hex: "ED572E", className: "bg-[#ED572E] text-white" },
    ],
  },
  {
    id: "imagery",
    type: "image",
    title: "Imagery",
    description:
      "Photo and illustration direction so every image looks like it belongs.",
    image: "/images/services/imagery-branding-identity.png",
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: "3D brand mark rendered in the brand colour",
  },
  {
    id: "layout",
    type: "image",
    title: "Layout",
    description:
      "Grids and spacing rules so every page and document is built the same way.",
    image: "/images/services/layout-branding-identity.png",
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: "Logo construction grid with spacing measurements",
  },
];

export const brandingRollout = [
  {
    id: "guidelines",
    icon: "/images/services/guidelines-icon-branding-rollout.svg",
    iconWidth: 38,
    iconHeight: 44,
    title: "Guidelines",
    description:
      "A PDF & a web page: logo use, type, colour, imagery, tone, dos and don’ts.",
    className: "top-0 left-0",
  },
  {
    id: "website-product",
    icon: "/images/services/website-icon-branding-rollout.svg",
    iconWidth: 39,
    iconHeight: 38,
    title: "Website and product",
    description:
      "The identity applied to your site, store or app, built by the same team.",
    className: "top-[213px] left-[45px]",
  },
  {
    id: "documents-decks",
    icon: "/images/services/documents-icon-branding-rollout.svg",
    iconWidth: 33,
    iconHeight: 37,
    title: "Documents and decks",
    description:
      "Proposal, letterhead and presentation templates the team will use.",
    className: "top-[427px] left-[280px]",
  },
  {
    id: "files",
    icon: "/images/services/files-icon-branding-rollout.svg",
    iconWidth: 33,
    iconHeight: 37,
    title: "Files",
    description:
      "SVG, PNG and PDF logos, font files or licences, colour swatches, templates.",
    className: "top-0 right-0",
  },
  {
    id: "social-email",
    icon: "/images/services/social-email-icon-branding-rollout.svg",
    iconWidth: 39,
    iconHeight: 32,
    title: "Social and email",
    description: "Profile assets, post templates and an email signature.",
    className: "top-[213px] right-[50px]",
  },
  {
    id: "print-signage",
    icon: "/images/services/print-icon-branding-rollout.svg",
    iconWidth: 36,
    iconHeight: 36,
    title: "Print and signage",
    description:
      "Business cards, brochures, packaging and signage artwork where you need it.",
    className: "top-[427px] right-[284px]",
  },
];

export const brandingSocialPosts = [
  {
    id: "before",
    label: "Before",
    avatar: "/images/services/driveuk-avatar-branding-social.png",
    name: "Drive UK",
    handle: "Drive UK social",
    image: "/images/services/driveuk-before-branding-social.png",
    imageWidth: 610,
    imageHeight: 610,
    imageAlt: "Drive UK pass post before the redesign",
  },
  {
    id: "after",
    label: "After",
    avatar: "/images/services/driveuk-avatar-branding-social.png",
    name: "Drive UK",
    handle: "Drive UK social",
    image: "/images/services/driveuk-after-branding-social.png",
    imageWidth: 610,
    imageHeight: 610,
    imageAlt: "Drive UK pass post after the redesign, on-brand template",
  },
];

export const brandingPricingPlans = [
  {
    id: "brand-refresh",
    name: "Brand refresh",
    prefix: "From",
    price: "£1,000",
    timeline: "2 to 3 weeks.",
    youGet: "Refined logo, colour and type, short guidelines.",
    bestFor: "A recognisable brand that looks dated.",
    ctaLabel: "Plan a refresh",
    ctaHref: "/contact",
  },
  {
    id: "full-brand-identity",
    name: "Full brand identity",
    prefix: "From",
    price: "£2,500",
    timeline: "4 to 6 weeks.",
    youGet:
      "Strategy session, logo suite, colour, type, imagery, tone of voice, full guidelines.",
    bestFor: "A rebrand or a new business.",
    ctaLabel: "Get a brand quote",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "identity-rollout",
    name: "Identity + rollout",
    prefix: "From",
    price: "£3,500",
    timeline: "6 to 10 weeks.",
    youGet:
      "Everything in Full, plus website updates, social templates, documents and decks.",
    bestFor: "A new brand that needs to be rolled out everywhere.",
    ctaLabel: "Plan a full rollout",
    ctaHref: "/contact",
  },
];

export const customAppPricingPlans = [
  {
    id: "discovery-sprint",
    name: "Discovery sprint",
    price: "£750",
    timeline: "1 to 2 weeks.",
    youGet: "Workflow map, clickable prototype, fixed quote for phase one.",
    bestFor: "Not sure what to build yet.",
    ctaLabel: "Book a discovery sprint",
    ctaHref: "/contact",
  },
  {
    id: "first-release",
    name: "First release",
    badge: "Most Popular",
    price: "£5,000",
    timeline: "4 to 10 weeks.",
    youGet:
      "A working web app with logins, core integrations and team training.",
    bestFor: "A clear process to replace.",
    ctaLabel: "Get a first-phase estimate",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "growing-platform",
    name: "Growing platform",
    price: "£750",
    suffix: "a month",
    timeline: "Ongoing.",
    youGet: "New modules, more integrations, reporting and priority support.",
    bestFor: "Software already in use and growing.",
    ctaLabel: "Talk about a roadmap",
    ctaHref: "/contact",
  },
];

export const customAppTechStack = [
  {
    id: "react",
    label: "React",
    logo: "/images/services/react-logo-custom-app-tech-stack.png",
    logoWidth: 106,
    logoHeight: 36,
  },
  {
    id: "nextjs",
    label: "Next.js",
    logo: "/images/services/next-logo-custom-app-tech-stack.png",
    logoWidth: 103,
    logoHeight: 24,
  },
  {
    id: "laravel",
    label: "Laravel",
    logo: "/images/services/laravel-logo-custom-app-tech-stack.png",
    logoWidth: 122,
    logoHeight: 36,
  },
  {
    id: "graphql",
    label: "GraphQL",
    logo: "/images/services/graphql-logo-custom-app-tech-stack.png",
    logoWidth: 125,
    logoHeight: 36,
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    logo: "/images/services/postgresql-logo-custom-app-tech-stack.png",
    logoWidth: 124,
    logoHeight: 20,
  },
  {
    id: "mysql",
    label: "MySQL",
    logo: "/images/services/mysql-logo-custom-app-tech-stack.png",
    logoWidth: 108,
    logoHeight: 57,
  },
  {
    id: "stripe",
    label: "Stripe",
    logo: "/images/services/stripe-logo-custom-app-tech-stack.png",
    logoWidth: 77,
    logoHeight: 32,
  },
  {
    id: "vercel",
    label: "Vercel",
    logo: "/images/services/vercel-logo-custom-app-tech-stack.png",
    logoWidth: 98,
    logoHeight: 24,
  },
];

export const customAppFit = [
  {
    id: "good-fit",
    title: "Good fit if:",
    icon: HiOutlineCheckCircle,
    iconClassName: "text-blue",
    points: [
      {
        id: "copies-data",
        text: "Your team copies data between 3 or more tools every day.",
      },
      {
        id: "plugin-limits",
        text: "You’ve hit the limits of a plugin or SaaS and keep paying for workarounds.",
      },
      {
        id: "customer-login",
        text: "Customers keep asking for a login to see orders, bookings or reports.",
      },
      {
        id: "spreadsheet",
        text: "A process that makes you money only lives in a spreadsheet or someone’s head.",
      },
    ],
    image: "/images/services/integrations-custom-app-fit.png",
    imageWidth: 495,
    imageHeight: 302,
    imageAlt:
      "Your team's account connected to Slack, Salesforce, HubSpot, Gmail, Excel and Notion",
  },
  {
    id: "not-fit",
    title: "Not a fit if:",
    icon: HiOutlineXCircle,
    iconClassName: "text-dark-pink",
    points: [
      {
        id: "off-the-shelf",
        text: "An off-the-shelf tool at £50 a month already does the job. We’ll tell you which one.",
      },
      {
        id: "everything-at-once",
        text: "You need everything built at once with no first phase. We start small on purpose.",
      },
    ],
    cta: { label: "Book a 15-min scoping call", href: BOOK_CALL_HREF },
    image: "/images/services/dashboard-custom-app-fit.png",
    imageWidth: 495,
    imageHeight: 304,
    imageAlt:
      "Custom customer portal with bookings, reports, subscriptions and login areas",
  },
];

export const customAppScopingNeeds = [
  {
    id: "current-process",
    text: "How the work happens today, roughly step by step.",
  },
  {
    id: "users",
    text: "Who uses it and what each person needs to see.",
  },
  {
    id: "integrations",
    text: "The tools it needs to connect to.",
  },
  {
    id: "definition-of-done",
    text: "What “done” looks like for the first release.",
  },
];

export const customAppBuildSteps = [
  {
    id: "discovery",
    icon: "/images/services/discovery-icon-custom-app-build-steps.svg",
    iconWidth: 50,
    iconHeight: 51,
    week: "Week 1",
    title: "Discovery",
    description:
      "We map how the work happens today, who does it and where time is lost.",
    pillClassName: "bg-blue",
  },
  {
    id: "ux-prototype",
    icon: "/images/services/prototype-icon-custom-app-build-steps.svg",
    iconWidth: 71,
    iconHeight: 51,
    week: "Week 1 to 2",
    title: "UX & prototype",
    description:
      "You click through the key screens before any code is written.",
    pillClassName: "bg-orange",
  },
  {
    id: "architecture",
    icon: "/images/services/architecture-icon-custom-app-build-steps.svg",
    iconWidth: 51,
    iconHeight: 51,
    week: "Week 2",
    title: "Architecture",
    description:
      "We choose the right stack, data model and integrations for the first release.",
    pillClassName: "bg-dark-pink",
  },
  {
    id: "build-test",
    icon: "/images/services/build-test-icon-custom-app-build-steps.svg",
    iconWidth: 49,
    iconHeight: 51,
    week: "Weeks 3 to 10",
    title: "Build & test",
    description:
      "We build in short rounds you can review, then launch and train your team.",
    pillClassName: "bg-blue",
  },
];

export const customAppCaseStudies = [
  {
    id: "tycoon",
    image: "/images/services/tycoon-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Tycoon enterprise programme website on a laptop",
    tags: ["WordPress"],
    title: "Website redesign for the Tycoon enterprise programme",
    ctaLabel: "See the full project",
    href: "/work/tycoon",
  },
  {
    id: "casabotanica",
    image: "/images/services/casabotanica-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Casa Botanica villa website on a laptop",
    tags: ["WordPress", "Custom booking"],
    title: "Boutique villa website with a custom booking system",
    ctaLabel: "See the full project",
    href: "/work/casa-botanica",
  },
  {
    id: "ivy-duke",
    image: "/images/services/ivy-duke-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Ivy & Duke dog bed shop website on a laptop",
    tags: ["WooCommerce"],
    title: "Dog bed shop. Revenue +16% in the first week after our CRO changes",
    ctaLabel: "See the full project",
    href: "/work/ivy-duke",
  },
  {
    id: "trend-furnishings",
    image: "/images/services/trend-furnishing-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Trend Furnishings curtain shop website on a laptop",
    tags: ["WooCommerce"],
    title: "Curtain shop with made-to-measure pricing",
    ctaLabel: "See the full project",
    href: "/work",
  },
  {
    id: "fultons",
    image: "/images/services/fultons-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Fultons jewellery shop website on a laptop",
    tags: ["WooCommerce"],
    title: "Website Redesign for a Jewellery Shop in Keswick",
    ctaLabel: "See the full project",
    href: "/work",
  },
  {
    id: "lola-blake",
    image: "/images/services/lola-blake-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Lola Blake nightwear store website on a laptop",
    tags: ["WooCommerce"],
    title: "Nightwear Store Speed Optimisation & Conversion Rate",
    ctaLabel: "See the full project",
    href: "/work",
  },
  {
    id: "smokey-carter",
    image: "/images/services/smokey-carter-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Smokey Carter BBQ rubs and sauces website on a monitor",
    tags: ["WooCommerce"],
    title: "Complete Website Redesign for BBQ Rubs and Sauces Store",
    ctaLabel: "See the full project",
    href: "/work/smokey-carter",
  },
  {
    id: "sunbox",
    image: "/images/services/sunbox-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Sunbox Campers campervan conversion website on a laptop",
    tags: ["WordPress"],
    title: "Campervan conversion website, with lead tracking into HubSpot",
    ctaLabel: "See the full project",
    href: "/work/sunbox",
  },
  {
    id: "biome",
    image: "/images/services/biome-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Pet microbiome testing portal on a laptop",
    tags: ["Laravel", "Custom software"],
    title: "Custom Pet Microbiome Testing and Reporting Portal",
    ctaLabel: "See the full project",
    href: "/work",
  },
  {
    id: "drive-uk",
    image: "/images/services/driveuk-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Drive UK Services website on a laptop",
    tags: ["WordPress", "SEO"],
    title: "Complete Website Redesign for Drive UK Services",
    ctaLabel: "See the full project",
    href: "/work/drive-uk",
  },
  {
    id: "ndifo",
    image: "/images/services/ndifo-custom-app-casestudy.png",
    imageWidth: 1121,
    imageHeight: 766,
    imageAlt: "Ndifo Safari Experiences website on a laptop",
    tags: ["Shopify"],
    title: "Complete Website Redesign for Ndifo Safari Experiences",
    ctaLabel: "See the full project",
    href: "/work",
  },
];

// UI/UX page slider: every project above plus the case studies that only
// appear on /work. Titles and images match their /work listing cards.
export const uiUxCaseStudies = [
  ...customAppCaseStudies,
  {
    id: "planet-gloop",
    image: "/images/work/planet-gloop/listing-card.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The Planet Gloop website on a laptop",
    tags: ["WordPress"],
    title: "Slime lab booking page for Planet Gloop in Hull",
    ctaLabel: "See the full project",
    href: "/work/planet-gloop",
  },
  {
    id: "amnis",
    image: "/images/work/amnis/thumb.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The Amnis Recruitment website on a laptop",
    tags: ["WordPress"],
    title: "Three divisions, one site for clients and candidates",
    ctaLabel: "See the full project",
    href: "/work/amnis",
  },
  {
    id: "3d-cad-visuals",
    image: "/images/work/3d-cad-visuals/card.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The 3D CAD Visuals website on a laptop",
    tags: ["WordPress"],
    title: "A CGI studio, now winning work online",
    ctaLabel: "See the full project",
    href: "/work/3d-cad-visuals",
  },
  {
    id: "class-to-5k",
    image: "/images/work/class-to-5k/card.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The Class to 5K website on a laptop",
    tags: ["WordPress"],
    title: "From the classroom to a 5K finish line",
    ctaLabel: "See the full project",
    href: "/work/class-to-5k",
  },
  {
    id: "teleqo-tech",
    image: "/images/work/teleqo-tech/card.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The Teleqo Tech website on a laptop",
    tags: ["WordPress"],
    title: "Complex LiDAR work, now clear to enterprise buyers",
    ctaLabel: "See the full project",
    href: "/work/teleqo-tech",
  },
  {
    id: "asula",
    image: "/images/work/asula/card.jpg",
    imageWidth: 1376,
    imageHeight: 938,
    imageAlt: "The Asula Geospatial website on a laptop",
    tags: ["WordPress"],
    title: "A new name for cloud LiDAR software, built to book demos",
    ctaLabel: "See the full project",
    href: "/work/asula",
  },
];

export const wordpressCaseStudies = [
  "sunbox",
  "casabotanica",
  "tycoon",
  "drive-uk",
].map((projectId) => customAppCaseStudies.find(({ id }) => id === projectId));

// Each service page's case study slider shows only the projects tagged for
// that service, in the order above.
const caseStudiesTagged = (...tags) =>
  customAppCaseStudies.filter((project) =>
    project.tags.some((tag) => tags.includes(tag)),
  );

export const webDesignCaseStudies = caseStudiesTagged(
  "WordPress",
  "WooCommerce",
  "Shopify",
);

export const woocommerceCaseStudies = caseStudiesTagged("WooCommerce");

export const customAppProjectCaseStudies = caseStudiesTagged(
  "Laravel",
  "Custom software",
  "Custom booking",
);

export const seoCaseStudies = caseStudiesTagged("SEO");

// No Webflow projects yet, so the Webflow page hides its slider until one is
// tagged "Webflow".
export const webflowCaseStudies = caseStudiesTagged("Webflow");

// One image beside the accordion; stays the same whichever item is open.
// Grey placeholder shows until src is set.
export const customAppSolutionsImage = {
  src: "/images/services/phones-custom-app-solutions.jpg",
  alt: "Fitness app screens on phones",
  width: 1202,
  height: 1262,
};

export const customAppSolutions = [
  {
    id: "customer-portals",
    icon: "/images/services/portals-icon-custom-app-solutions.svg",
    iconWidth: 27,
    iconHeight: 27,
    iconBgClassName: "bg-dark-pink",
    title: "Customer portals",
    description:
      "Secure logins where your customers see orders, documents, bookings and reports.",
  },
  {
    id: "internal-tools",
    icon: "/images/services/internal-tools-icon-custom-app-solutions.svg",
    iconWidth: 33,
    iconHeight: 33,
    iconBgClassName: "bg-blue",
    title: "Internal tools",
    description:
      "Replace spreadsheets and copy-paste with tools built around how your team actually works.",
  },
  {
    id: "dashboards-reporting",
    icon: "/images/services/dashboards-icon-custom-app-solutions.svg",
    iconWidth: 29,
    iconHeight: 31,
    iconBgClassName: "bg-orange",
    title: "Dashboards & reporting",
    description:
      "Live figures from your systems in one place, instead of reports pulled together by hand.",
  },
  {
    id: "saas-products",
    icon: "/images/services/saas-icon-custom-app-solutions.svg",
    iconWidth: 32,
    iconHeight: 23,
    iconBgClassName: "bg-dark-pink",
    title: "SaaS & digital products",
    description:
      "Subscription products with logins, billing and an admin area, built to launch and grow.",
  },
  {
    id: "marketplaces",
    icon: "/images/services/marketplaces-icon-custom-app-solutions.svg",
    iconWidth: 27,
    iconHeight: 31,
    iconBgClassName: "bg-blue",
    title: "Marketplaces & platforms",
    description:
      "Platforms where buyers, sellers or members find each other and do business.",
  },
  {
    id: "apis-integrations",
    icon: "/images/services/apis-icon-custom-app-solutions.svg",
    iconWidth: 31,
    iconHeight: 30,
    iconBgClassName: "bg-orange",
    title: "APIs & integrations",
    description:
      "Connect your CRM, accounts, store and booking systems so data moves on its own.",
  },
];

export const webDesignFaqs = [
  {
    id: "cost",
    question: "How much does a professional website cost?",
    answer:
      "Focused websites start from £1,500, business websites from £3,500 and online stores from £3,500. You get a fixed price before we start.",
  },
  {
    id: "outside-manchester",
    question: "Do you work with businesses outside the UK?",
    answer:
      "Yes. We’re based in Manchester and work with clients across the UK, the US and Australia. Calls are on Zoom or Teams, and we plan around your time zone.",
  },
  {
    id: "redesign",
    question: "Can you redesign our existing website?",
    answer:
      "Yes. We look at what’s working first, keep the pages and content that earn their place, and protect your rankings during the move.",
  },
  {
    id: "seo",
    question: "Is SEO included in a website build?",
    answer:
      "The SEO foundations are: page structure, titles, speed, structured data and redirects. Ongoing SEO is a separate monthly service, from £500 a month.",
  },
  {
    id: "updates",
    question: "Can we update the website ourselves?",
    answer:
      "Yes. You get an editor built for your team and training at handover, so you can change text, images and pages without a developer.",
  },
  {
    id: "after-launch",
    question: "What happens after launch?",
    answer:
      "Every site has a 3-month guarantee for bugs. After that, Growth & Support plans start from £300 a month, or you can look after it yourself.",
  },
  {
    id: "rankings",
    question: "Will we lose our Google rankings?",
    answer:
      "Not if the move is done properly. We map every old URL to its new page, keep what ranks, and check rankings after launch.",
  },
  {
    id: "timeline",
    question: "How long does a website take?",
    answer:
      "Most focused websites take 3 to 4 weeks, and business websites 6 to 8 weeks. Your proposal confirms the timeline.",
  },
  {
    id: "ownership",
    question: "Who owns the website?",
    answer:
      "You do. The domain, content, design and code are yours once the final payment is made.",
  },
];

export const uiUxFaqs = [
  {
    id: "difference",
    question: "What is the difference between UX and UI?",
    answer:
      "UX is how it works: the journey, the structure and the steps. UI is how it looks: layout, colour, type and components. We do both, in that order.",
  },
  {
    id: "developers",
    question: "Can you work with our developers?",
    answer:
      "Yes. We hand over Figma files with every state, spacing and component documented, and we stay available while they build.",
  },
  {
    id: "existing",
    question: "Can you redesign an existing product?",
    answer:
      "Yes. We start with a UX audit of what’s there, fix the biggest problems first, and avoid changing what users already rely on.",
  },
  {
    id: "testing",
    question: "Do you test with real users?",
    answer:
      "Yes, where it’s useful. Short sessions with a handful of real users usually find most problems, and we add analytics and session recordings where you have them.",
  },
  {
    id: "audit",
    question: "What do we get from a UX audit?",
    answer:
      "A report of where people struggle, why, and the fixes ranked by impact, with annotated screenshots. It starts from £500 and is credited against a redesign.",
  },
  {
    id: "timeline",
    question: "How long does a UX project take?",
    answer:
      "A UX audit takes about a week and a redesign 3 to 4 weeks. Larger product work is scoped with you.",
  },
  {
    id: "mobile",
    question: "Do you design mobile apps?",
    answer:
      "Yes. We design for iOS and Android as well as the web, and can build it as a web app or hand the designs to your developers.",
  },
];

export const seoFaqs = [
  {
    id: "timeline",
    question: "How long does SEO take to work?",
    answer:
      "Technical fixes can show results in weeks. Steady growth in rankings and enquiries usually takes 3 to 6 months, depending on your competition.",
  },
  {
    id: "guarantee",
    question: "Do you guarantee rankings?",
    answer:
      "No. Nobody can, and Google itself warns against anyone who promises a top ranking. We agree a baseline at the start and report against it every month.",
  },
  {
    id: "website-build",
    question: "Is SEO included in a website build?",
    answer:
      "The foundations are included in every build. Ongoing SEO, such as content, links and monthly improvements, is a separate service from £500 a month.",
  },
  {
    id: "rebuild",
    question: "Can you protect rankings during a rebuild?",
    answer:
      "Yes. Migration SEO (from £1,000) maps every old URL, keeps what ranks and checks everything after launch.",
  },
  {
    id: "ai-search",
    question: "What about AI search?",
    answer:
      "We optimise for it too. Clear answers, structured data and a strong reputation help your business get named in Google’s AI Overviews, ChatGPT and Perplexity.",
  },
  {
    id: "local",
    question: "Do you do local SEO?",
    answer:
      "Yes. Google Business Profile, local landing pages, reviews and citations. Our Local SEO plan starts from £500 a month.",
  },
  {
    id: "content",
    question: "Do you write the content?",
    answer:
      "Yes. We write it, you approve it. If you prefer to write it yourself, we give you briefs for each page.",
  },
  {
    id: "cancel",
    question: "Can we cancel?",
    answer:
      "Yes. Plans are rolling monthly with no lock-in. Just give us one month’s notice.",
  },
];

export const aiFaqs = [
  {
    id: "what",
    question: "What can actually be automated?",
    answer:
      "Anything repetitive with clear rules: copying data between systems, sorting enquiries, drafting reports, chasing invoices, updating your CRM. If a person does the same steps every day, it’s a good candidate.",
  },
  {
    id: "existing-tools",
    question: "Does it work with our existing CRM and tools?",
    answer:
      "Usually, yes. Most CRMs, accounts software, inboxes and stores can connect. We check yours before you commit.",
  },
  {
    id: "security",
    question: "What about security and data?",
    answer:
      "Your data stays in your own accounts, and access is limited to what each workflow needs. We document everything and follow UK GDPR.",
  },
  {
    id: "terms",
    question: "Agents, RAG, what do the words mean?",
    answer:
      "An agent is AI that can take steps, not just answer, such as reading an email and updating the CRM. RAG means the AI answers from your own documents rather than guessing.",
  },
  {
    id: "first-project",
    question: "How big is a first project?",
    answer:
      "One workflow, from £1,500, live in 2 to 4 weeks. It’s the quickest way to see the value before doing more.",
  },
  {
    id: "support",
    question: "Do you support it afterwards?",
    answer:
      "Yes. We monitor workflows and fix problems, with support from £300 a month after launch.",
  },
  {
    id: "tools",
    question: "Which tools do you work with?",
    answer:
      "n8n, Make and Zapier for workflows, plus most CRMs, accounts software and inboxes with an API. If yours isn’t listed, ask us.",
  },
  {
    id: "breaks",
    question: "What happens if an automation breaks?",
    answer:
      "We’re alerted and fix it. In the first 3 months, fixes are free. After that they’re covered by a support plan.",
  },
  {
    id: "fees",
    question: "Do we need to pay for n8n, Make or Zapier?",
    answer:
      "Usually yes, a small monthly fee to the provider. We recommend the cheapest option that does the job, including self-hosted n8n.",
  },
];

export const growthFaqs = [
  {
    id: "other-sites",
    question: "Can you support a site you didn’t build?",
    answer:
      "Yes. We start with a health check, fix anything urgent, and then look after it like one of our own.",
  },
  {
    id: "minimum-term",
    question: "Is there a minimum term?",
    answer:
      "No. Plans are rolling monthly. Just give us one month’s notice to stop.",
  },
  {
    id: "support-vs-project",
    question: "What counts as support versus a project?",
    answer:
      "Fixes, updates and small changes within your monthly time are support. New features, new templates or redesigns that need a scope are projects, and we price them first.",
  },
  {
    id: "monitoring",
    question: "Do you monitor uptime and security?",
    answer:
      "Yes. Every plan includes uptime and security monitoring, updates and backups, so problems are usually fixed before you notice them.",
  },
  {
    id: "urgent",
    question: "How fast do you respond to urgent issues?",
    answer:
      "Care: next working day. Grow: same working day. Scale: within 4 hours.",
  },
  {
    id: "rollover",
    question: "Do unused hours roll over?",
    answer:
      "No. Hours reset each month, but we plan the work with you so they get used.",
  },
  {
    id: "hosting",
    question: "Is hosting included?",
    answer:
      "Not as standard. We can host your site on fast, managed hosting for a monthly fee, or look after it wherever it’s hosted now.",
  },
  {
    id: "platforms",
    question: "What platforms do you support?",
    answer: "WordPress, WooCommerce, Shopify, Webflow and custom builds.",
  },
  {
    id: "switching",
    question: "Can we switch plans?",
    answer: "Yes, up or down, from the next month.",
  },
];

export const croFaqs = [
  {
    id: "ab-testing",
    question: "Do we need A/B testing?",
    answer:
      "Not always. A/B tests need a lot of traffic to give a clear answer. With less traffic, we fix what research and recordings show, then measure against a baseline.",
  },
  {
    id: "implement",
    question: "Can you implement the recommendations?",
    answer:
      "Yes. We don’t just send a report. We make the changes on WordPress, WooCommerce and Shopify, or hand them to your developer.",
  },
  {
    id: "ecommerce",
    question: "Do you work on ecommerce conversion?",
    answer:
      "Yes, it’s most of what we do. Product pages, basket and checkout are where the biggest wins usually are.",
  },
  {
    id: "speed",
    question: "How quickly will conversion improve?",
    answer:
      "Clear fixes can show results within weeks. For Ivy & Duke, revenue was up 16% in the first full week after launch. Bigger changes take a few months to measure properly.",
  },
  {
    id: "review",
    question: "What do we get from a CRO review?",
    answer:
      "A clear report of where people drop off, why, and the fixes we’d make first, ranked by impact. It costs £750, fixed.",
  },
  {
    id: "traffic",
    question: "Do we need lots of traffic?",
    answer:
      "No. With lower traffic, we fix based on research and recordings rather than A/B tests, then measure against a baseline.",
  },
  {
    id: "developer",
    question: "Will you work with our developer or theme?",
    answer:
      "Yes. We can hand fixes to your developer, or make them ourselves on your existing theme.",
  },
];

export const ecommerceFaqs = [
  {
    id: "cost",
    question: "How much does an ecommerce website cost?",
    answer:
      "Online stores start from £3,500, growth stores from £6,000, and store migrations from £2,500. You get a fixed price before we start.",
  },
  {
    id: "platform",
    question: "Shopify or WooCommerce?",
    answer:
      "Shopify if you want low upkeep and a simple, trusted checkout. WooCommerce if you need custom product logic or full control. We’ll recommend one based on your products and team.",
  },
  {
    id: "migrate",
    question: "Can you migrate our existing store?",
    answer:
      "Yes. Products, customers, orders and content, with every old URL redirected to protect your rankings.",
  },
  {
    id: "integrations",
    question: "What integrations do you handle?",
    answer:
      "Payments (Stripe, PayPal, Klarna), shipping, accounts software like Xero, email marketing like Klaviyo, reviews, and stock or supplier feeds.",
  },
  {
    id: "conversion",
    question: "Do you improve conversion after launch?",
    answer:
      "Yes. A CRO review starts from £750, and ongoing CRO from £750 a month. For Ivy & Duke, revenue rose 16% in the first week after our changes.",
  },
  {
    id: "timeline",
    question: "How long does a store take?",
    answer:
      "Most stores take 4 to 12 weeks, depending on the number of products, integrations and custom features.",
  },
  {
    id: "rankings",
    question: "Will we lose our Google rankings in a migration?",
    answer:
      "Not if it’s done properly. We map every old URL, keep what ranks and check everything after launch.",
  },
  {
    id: "products",
    question: "Can you add our products for us?",
    answer:
      "Yes. We can import them in bulk from a spreadsheet or your old store, or add them by hand. We price it on the number of products.",
  },
];

export const wordpressFaqs = [
  {
    id: "themes",
    question: "Do you use pre-made WordPress themes?",
    answer:
      "No. Every site is designed for your business and built as a clean, custom theme, so you’re not stuck with a template’s limits or bloat.",
  },
  {
    id: "elementor",
    question: "Do you work with Elementor?",
    answer:
      "Yes. We build with Elementor or the WordPress block editor, whichever suits your team best for editing.",
  },
  {
    id: "migrate",
    question: "Can you migrate a WordPress site without losing SEO?",
    answer:
      "We map every URL, keep what ranks and check rankings after launch.",
  },
  {
    id: "maintenance",
    question: "Do you provide WordPress maintenance?",
    answer:
      "Yes. Updates, backups, security and small changes, from £300 a month. See Growth & Support.",
  },
  {
    id: "ai",
    question: "Can you integrate AI or automation?",
    answer:
      "Yes. From AI search and chat on your site to automating forms into your CRM. See AI & Automation.",
  },
  {
    id: "speed",
    question: "Will our WordPress site be fast?",
    answer:
      "Yes. We build lean, compress images, use caching and good hosting, and test speed on mobile before launch.",
  },
  {
    id: "take-over",
    question: "Can you take over our existing WordPress site?",
    answer:
      "Yes. We start with a health check, fix anything urgent, then look after it or improve it.",
  },
  {
    id: "plugins",
    question: "Do you build custom plugins?",
    answer:
      "Yes, when a plugin doesn’t exist or doesn’t do the job properly. For example, booking systems, portals and integrations.",
  },
];

export const woocommerceFaqs = [
  {
    id: "cost",
    question: "Is WooCommerce cheaper than Shopify?",
    answer:
      "Usually cheaper to run, because there’s no platform fee or transaction fee on top of your payment provider. But it needs good hosting and regular updates. Shopify costs more each month but needs less upkeep.",
  },
  {
    id: "made-to-measure",
    question: "Can you handle made-to-measure pricing?",
    answer:
      "Yes. We built made-to-measure curtain pricing for Trend Furnishings, where the price updates live as customers enter their sizes.",
  },
  {
    id: "migrate",
    question: "Can you migrate from Shopify?",
    answer:
      "Yes. Products, customers, orders and content, with every old URL redirected.",
  },
  {
    id: "support",
    question: "Do you support the store afterwards?",
    answer:
      "Yes. Updates, backups, security and improvements, from £300 a month. See Growth & Support.",
  },
  {
    id: "features",
    question: "Can you build custom WooCommerce features?",
    answer:
      "Yes. Custom checkout steps, trade accounts, subscriptions, product rules and integrations.",
  },
  {
    id: "configurators",
    question: "Do you build product configurators?",
    answer:
      "Yes. Size, colour, material and add-on options with live pricing, built for your products rather than from a generic plugin.",
  },
  {
    id: "trade",
    question: "Can WooCommerce handle trade and retail pricing?",
    answer:
      "Yes. Trade customers log in and see their own prices and ordering rules, alongside your retail store.",
  },
  {
    id: "hosting",
    question: "What hosting do you recommend?",
    answer:
      "Fast, managed WordPress hosting with daily backups and good support. We usually use Rocket.net and can set it up for you.",
  },
];

export const shopifyFaqs = [
  {
    id: "theme",
    question: "Custom theme or a marketplace theme?",
    answer:
      "Most stores start well on a good theme that we customise. A custom theme makes sense when your range or brand needs something a theme can’t do. We’ll tell you which.",
  },
  {
    id: "running-cost",
    question: "How much does Shopify cost to run each month?",
    answer:
      "Shopify’s monthly plan, card fees, and any paid apps. We list every cost in your quote before you commit.",
  },
  {
    id: "timeline",
    question: "How long does a Shopify build take?",
    answer:
      "A starter store takes 4 to 6 weeks, and a growth store 8 to 12 weeks.",
  },
  {
    id: "migrate",
    question: "Can you migrate from WooCommerce or Magento?",
    answer:
      "Yes. Products, customers, orders and content, with every old URL redirected to protect your rankings. Migrations start from £2,500.",
  },
  {
    id: "rankings",
    question: "Will I lose my Google rankings when I move to Shopify?",
    answer:
      "Not if it’s done properly. We map every old URL, keep what ranks and check everything after launch.",
  },
  {
    id: "apps",
    question: "Which apps do you use?",
    answer:
      "As few as possible. Every app costs money and slows the store, so we only add what earns its place, such as reviews, email and subscriptions.",
  },
  {
    id: "team",
    question: "Can my team update the store without a developer?",
    answer:
      "Yes. Products, collections, pages and banners can all be updated in Shopify, and we train your team at handover.",
  },
  {
    id: "checkout",
    question: "Can you customise Shopify checkout and payments?",
    answer:
      "Yes, within Shopify’s limits. We can brand the checkout and add payment methods like Klarna, PayPal and Apple Pay. Deeper checkout changes need Shopify Plus.",
  },
  {
    id: "plus",
    question: "Do you work with Shopify Plus?",
    answer:
      "Yes, we can work on Shopify Plus stores, and we’ll tell you honestly if you don’t need Plus yet.",
  },
  {
    id: "support",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Fixes, updates and improvements, from £300 a month. See Growth & Support.",
  },
];

export const googleAdsFaqs = [
  {
    id: "budget",
    question: "What budget do we need for Google Ads?",
    answer:
      "We recommend at least £500 to £1,000 a month in ad spend, paid straight to Google, plus our management fee from £500 a month.",
  },
  {
    id: "results",
    question: "How long before I see results?",
    answer:
      "You’ll see the first useful data in 2 to 4 weeks. Results usually settle by month three, once we’ve cut wasted spend and improved the landing page.",
  },
  {
    id: "landing-pages",
    question: "Do you build the landing pages?",
    answer:
      "Yes. Landing pages start from £1,000 and are built by the same team that runs the ads, so the ad and page say the same thing.",
  },
  {
    id: "measure",
    question: "How do you measure results?",
    answer:
      "On enquiries and sales, not clicks. We track calls, forms and purchases, and report your cost per enquiry.",
  },
  {
    id: "ownership",
    question: "Do I own the ad account?",
    answer: "Yes. The account, the data and the campaigns are yours.",
  },
  {
    id: "contract",
    question: "Is there a contract or minimum term?",
    answer:
      "We start with 3 months, which gives us time to see real results, and setup is free on a 3-month start. After that it’s rolling monthly.",
  },
  {
    id: "take-over",
    question: "Can you take over an existing account?",
    answer:
      "Yes. We audit it first and keep what works, so you don’t lose the history.",
  },
  {
    id: "meta",
    question: "Do you run Meta (Facebook and Instagram) ads?",
    answer: "Yes. See Meta Ads, or Paid Media if you want both.",
  },
  {
    id: "report",
    question: "What’s in the monthly report?",
    answer:
      "Spend, enquiries, cost per enquiry, what we changed and what we’ll do next month, in plain English.",
  },
];

export const metaAdsFaqs = [
  {
    id: "b2b",
    question: "Do Meta ads work for B2B?",
    answer:
      "They can, especially for owner-led businesses, retargeting people who visited your site, and lead ads with a simple offer. If your buyers search for what you do, Google Ads may work better, and we’ll tell you.",
  },
  {
    id: "creative",
    question: "Do you make the creative?",
    answer:
      "Yes. Images, videos, carousels and copy are all included in every plan.",
  },
  {
    id: "tracking",
    question: "What about tracking after iOS changes?",
    answer:
      "We set up Meta’s Conversions API alongside the pixel, so more conversions are tracked even when browsers block cookies.",
  },
  {
    id: "budget",
    question: "How much should we spend?",
    answer:
      "We recommend at least £500 a month in ad spend, paid straight to Meta, plus our fee from £500 a month.",
  },
  {
    id: "results",
    question: "How long before I see results?",
    answer:
      "The first leads usually come in the first 2 to 4 weeks. Results settle by month three, once the best ads and audiences are clear.",
  },
  {
    id: "ownership",
    question: "Do I own the ad account and the creative?",
    answer: "Yes. The account, the data and every ad we make are yours.",
  },
  {
    id: "contract",
    question: "Is there a contract or minimum term?",
    answer:
      "We start with 3 months, and setup is free on a 3-month start. After that it’s rolling monthly.",
  },
  {
    id: "google-ads",
    question: "Do you run Google Ads too?",
    answer: "Yes. See Google Ads, or Paid Media if you want both.",
  },
  {
    id: "report",
    question: "What’s in the monthly report?",
    answer:
      "Spend, leads, cost per lead, lead quality, the best ads, and what we’ll test next, in plain English.",
  },
];

export const printEventsFaqs = [
  {
    id: "print",
    question: "Do you print as well as design?",
    answer:
      "We design and supply print-ready files. If you’d like, we can arrange printing through printers we trust, or work with yours.",
  },
  {
    id: "cost",
    question: "How much does a flyer or brochure cost?",
    answer:
      "Flyers start from £250, brochures from £500 (up to 8 pages) and business cards from £150. Printing is priced separately.",
  },
  {
    id: "existing-brand",
    question: "Can you work from our existing brand?",
    answer:
      "Yes. Send us your logo, colours and fonts, or your guidelines, and everything will match.",
  },
  {
    id: "turnaround",
    question: "How quickly can you turn a flyer around?",
    answer:
      "Usually 3 to 5 working days from receiving the content, and faster when there’s a deadline.",
  },
  {
    id: "start",
    question: "What do you need from me to start?",
    answer:
      "The piece, the size, the quantity, the deadline, and your logo, copy and photos. We can write the copy if you need it.",
  },
  {
    id: "organiser-spec",
    question: "Can you design to the exhibition organiser’s spec?",
    answer:
      "Yes. Send us the organiser’s templates and sizes, and we’ll design to them exactly, with the right bleed and file format.",
  },
  {
    id: "packaging",
    question: "Do you design packaging?",
    answer:
      "Yes. Packaging and labels are priced on the brief, because sizes and finishes vary.",
  },
  {
    id: "printer-files",
    question: "Can you supply files ready for the printer?",
    answer:
      "Yes. You get press-ready PDFs in CMYK with bleed and crop marks, checked before they go to print.",
  },
  {
    id: "source-files",
    question: "Do I get the source files?",
    answer:
      "Yes. You get the editable source files as well as the print files.",
  },
  {
    id: "paper-sizes",
    question: "Can you design for US or Australian paper sizes?",
    answer: "Yes. US Letter and Tabloid, and A sizes for the UK and Australia.",
  },
];

export const webflowFaqs = [
  {
    id: "wordpress",
    question: "Webflow or WordPress?",
    answer:
      "Webflow if your marketing team wants to edit visually, with managed hosting and no plugins. WordPress if you need memberships, heavy plugins or complex features.",
  },
  {
    id: "migrate",
    question: "Can you migrate from WordPress or Squarespace?",
    answer:
      "Yes. A like-for-like move of up to 15 pages and the blog starts from £1,500, with redirects and rankings checked after launch.",
  },
  {
    id: "ownership",
    question: "Who owns the site?",
    answer: "You do. The site lives in your own Webflow account.",
  },
  {
    id: "hosting",
    question: "What does Webflow hosting cost?",
    answer:
      "Webflow charges a monthly site plan, billed straight to you. Plans with a CMS cost a little more. We tell you which plan you need before work starts.",
  },
  {
    id: "timeline",
    question: "How long does a Webflow site take?",
    answer:
      "Starter sites usually take 3 to 6 weeks, and larger business sites 6 to 8 weeks.",
  },
  {
    id: "team",
    question: "Can my team add pages without breaking the design?",
    answer:
      "Yes. We build with reusable components and CMS collections, so new pages and posts follow the design automatically.",
  },
  {
    id: "seo",
    question: "Is Webflow good for SEO?",
    answer:
      "Yes. It produces clean code and gives full control over titles, meta, redirects and structured data. We set it all up properly.",
  },
  {
    id: "crm",
    question: "Can Webflow connect to my CRM and email?",
    answer:
      "Yes. Forms can send leads to HubSpot, Mailchimp and most CRMs, directly or through Zapier or Make.",
  },
  {
    id: "support",
    question: "Do you offer support after launch?",
    answer:
      "Yes. Every site has a 3-month guarantee, and Growth & Support plans start from £300 a month.",
  },
];

export const paidMediaFaqs = [
  {
    id: "channel",
    question: "Should we start with Google or Meta?",
    answer:
      "Google if people already search for what you do. Meta if they don’t know they need you yet, or your product sells on looks. Not sure? We’ll recommend one.",
  },
  {
    id: "budget",
    question: "What budget do we need?",
    answer:
      "At least £500 a month in ad spend per channel, paid straight to Google or Meta, plus our fee from £500 a month per channel, or £900 for both.",
  },
  {
    id: "landing-pages",
    question: "Do you build the landing pages?",
    answer:
      "Yes. Landing pages start from £1,000 and are built by the same team that runs the ads.",
  },
  {
    id: "lead-quality",
    question: "How do you measure lead quality?",
    answer:
      "We track each lead from the ad through to the outcome, using your CRM or call tracking where possible, so we optimise for good leads, not just more of them.",
  },
  {
    id: "creative",
    question: "Do you handle the creative?",
    answer:
      "Yes. Ad copy for Google, and images, video and copy for Meta, are all included.",
  },
  {
    id: "ownership",
    question: "Do I own the ad accounts?",
    answer: "Yes. The accounts, the data and the creative are yours.",
  },
  {
    id: "linkedin",
    question: "Do you run LinkedIn ads?",
    answer:
      "Not at the moment. We focus on Google and Meta, where most of our clients get their enquiries.",
  },
];

export const brandingFaqs = [
  {
    id: "cost",
    question: "How much does branding cost?",
    answer:
      "A brand refresh starts from £1,000, a full identity from £2,500, and identity plus rollout from £3,500. You get a fixed price before we start.",
  },
  {
    id: "files",
    question: "Do we own the files?",
    answer:
      "Yes. You get every file, including the logo in all formats, the guidelines and templates, and full ownership.",
  },
  {
    id: "website",
    question: "Can you roll the brand onto our website?",
    answer:
      "Yes. We design and build websites too, so the brand goes onto your site, socials and print without a handover to another agency.",
  },
  {
    id: "existing-logo",
    question: "What if we already have a logo we like?",
    answer:
      "Then we keep it and build around it. A refresh tidies the logo, colours and type so everything works together.",
  },
  {
    id: "timeline",
    question: "How long does a rebrand take?",
    answer:
      "Most refreshes take 2 to 3 weeks and full identities 4 to 6 weeks. Rollout adds 2 to 4 weeks, depending on how many places the brand needs to go.",
  },
  {
    id: "directions",
    question: "How many directions do we see?",
    answer:
      "One or two clear directions, based on the positioning work. You approve one before we build the full system.",
  },
  {
    id: "after",
    question: "What happens after the brand is done?",
    answer:
      "You get the guidelines and all the files. Many clients keep us on a monthly design plan (from £300 a month) so everything new stays on brand.",
  },
];

export const customAppFaqs = [
  {
    id: "cost",
    question: "How much does a custom web app cost?",
    answer:
      "First releases start from £5,000, and most fall between £5,000 and £15,000 depending on screens and integrations. We usually start with a £750 discovery sprint, which is credited against the build.",
  },
  {
    id: "existing",
    question: "Can you improve an existing application?",
    answer:
      "Yes. We review the code and hosting first, then tell you honestly whether to improve it, rebuild parts of it or start again.",
  },
  {
    id: "mobile",
    question: "Do you build mobile apps?",
    answer:
      "We build web apps that work properly on phones and can be added to the home screen like an app. If you truly need an app in the App Store or Google Play, we’ll tell you, and scope it separately.",
  },
  {
    id: "code-ownership",
    question: "Who owns the code?",
    answer:
      "You do. Once the final payment is made, the code, database and accounts are yours, with no lock-in.",
  },
  {
    id: "ai-automation",
    question: "Can you integrate AI or automation?",
    answer:
      "Yes. We can add AI features such as document reading, summaries and smart search, or automate the manual steps around the app. See AI & Automation.",
  },
  {
    id: "first-release",
    question: "How long does a first release take?",
    answer:
      "Most first releases take 4 to 10 weeks, depending on how many screens and integrations it needs.",
  },
  {
    id: "data-security",
    question: "Is my data safe?",
    answer:
      "We sign an NDA as standard, follow UK GDPR, and agree where your data is hosted before we build. Access is limited to the people working on your project.",
  },
  {
    id: "after-launch",
    question: "What happens after launch?",
    answer:
      "Every build has a 3-month guarantee for bugs. After that you can choose a monthly plan (Growing platform from £750 a month), or take the code in-house.",
  },
];

export const socialLinks = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/CPAgencyUK",
    icon: "/icons/fb-icon.svg",
    hoverClassName: "hover:bg-[#1877F2] active:bg-[#1877F2]",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/cpagencyuk/",
    icon: "/icons/ig-icon.svg",
    hoverClassName: "hover:bg-[#E1306C] active:bg-[#E1306C]",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/creativepixels/",
    icon: "/icons/linkedin-icon.svg",
    hoverClassName: "hover:bg-[#0A66C2] active:bg-[#0A66C2]",
  },
  // Hidden until there's a Twitter/X account; uncomment and add the real URL.
  // {
  //   id: "x",
  //   label: "Twitter",
  //   href: "https://x.com",
  //   icon: "/icons/x-icon.svg",
  //   hoverClassName: "hover:bg-[#1DA1F2] active:bg-[#1DA1F2]",
  // },
];

export const ourBrands = [
  {
    id: "creative-hosting",
    src: "/images/common/creative-hosting-logo.png",
    alt: "Creative Hosting",
    width: 71,
    height: 33,
    href: "https://creativehosting.io/",
  },
  {
    id: "wp-fixed",
    src: "/images/common/wp-fixed-logo.png",
    alt: "WP Fixed",
    width: 87,
    height: 36,
    href: "https://creativepixels.agency/",
  },
  {
    id: "monthly-designs",
    src: "/images/common/monthly-designs-logo.png",
    alt: "Monthly Designs",
    width: 122,
    height: 21,
    href: "https://monthlydesigns.com/",
  },
];

// Each label is its two lines.
export const aboutStats = [
  {
    id: "years",
    value: "12+",
    label: ["years building", "digital products"],
  },
  {
    id: "team",
    value: "20+",
    label: ["people on", "the team"],
  },
  {
    id: "clients",
    value: "85+",
    label: ["Clients in the UK,", "US and beyond"],
  },
  {
    id: "returning-clients",
    value: "94%",
    label: ["Clients who", "came back"],
  },
];

export const journeySteps = [
  {
    id: "started-building",
    step: "01",
    title: "Started building",
    description: "Websites for whoever would let me, learning by shipping.",
    borderClassName: "border-dark-pink",
    textClassName: "text-dark-pink",
  },
  {
    id: "cp-established",
    step: "02",
    title: "CP established",
    description:
      "December 2013. A name, a first client list, a habit of staying after launch.",
    borderClassName: "border-blue",
    textClassName: "text-blue",
  },
  {
    id: "specialist-team",
    step: "03",
    title: "A specialist team",
    description:
      "Design, development and growth people who each do one thing well.",
    borderClassName: "border-orange",
    textClassName: "text-orange",
  },
  {
    id: "international-work",
    step: "04",
    title: "International work",
    description:
      "Clients in the US, Panama and East Africa without an office in any of them.",
    borderClassName: "border-dark-pink",
    textClassName: "text-dark-pink",
  },
  {
    id: "today",
    step: "05",
    title: "Today",
    description:
      "Higher-value digital products, automation, and the same care about what happens after launch.",
    borderClassName: "border-blue",
    textClassName: "text-blue",
  },
];

export const teamProfiles = [
  {
    id: "member-01",
    image: "/images/home/team-one.jpg",
    name: "Ahsan Hussain",
    role: "Head of Development",
    years: "12+",
    description:
      "Ahsan leads development at CreativePixels. He builds WordPress, Laravel and custom platforms, and takes every build from scope to launch. If it needs a login, an integration or a database, it goes through Ahsan.",
  },
  {
    id: "member-02",
    image: "/images/home/team-one.jpg",
    name: "Taha Baig",
    role: "Front-end Developer",
    years: "9+",
    description: "Turns the designs into fast, accessible pages.",
  },
  {
    id: "member-03",
    image: "/images/home/team-two.jpg",
    name: "Team Member 03",
    role: "UX designer",
    years: "7+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-04",
    image: "/images/home/team-three.jpg",
    name: "Team Member 04",
    role: "Visual designer",
    years: "11+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-05",
    image: "/images/home/team-four.jpg",
    name: "Team Member 05",
    role: "WordPress developer",
    years: "6+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-06",
    image: "/images/home/team-five.jpg",
    name: "Team Member 06",
    role: "Ecommerce developer",
    years: "12+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-07",
    image: "/images/home/team-six.jpg",
    name: "Team Member 07",
    role: "Application engineer",
    years: "9+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-08",
    image: "/images/home/team-seven.jpg",
    name: "Team Member 08",
    role: "Growth strategist",
    years: "7+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-09",
    image: "/images/home/team-three.jpg",
    name: "Team Member 09",
    role: "Content strategist",
    years: "11+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-10",
    image: "/images/home/team-one.jpg",
    name: "Team Member 10",
    role: "QA engineer",
    years: "6+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-11",
    image: "/images/home/team-two.jpg",
    name: "Team Member 11",
    role: "Head of development",
    years: "12+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-12",
    image: "/images/home/team-three.jpg",
    name: "Team Member 12",
    role: "Project lead",
    years: "9+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-13",
    image: "/images/home/team-four.jpg",
    name: "Team Member 13",
    role: "UX designer",
    years: "7+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-14",
    image: "/images/home/team-five.jpg",
    name: "Team Member 14",
    role: "Visual designer",
    years: "11+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-15",
    image: "/images/home/team-six.jpg",
    name: "Team Member 15",
    role: "WordPress developer",
    years: "6+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-16",
    image: "/images/home/team-seven.jpg",
    name: "Team Member 16",
    role: "Ecommerce developer",
    years: "12+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-17",
    image: "/images/home/team-six.jpg",
    name: "Team Member 17",
    role: "Application engineer",
    years: "9+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-18",
    image: "/images/home/team-one.jpg",
    name: "Team Member 18",
    role: "Growth strategist",
    years: "7+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-19",
    image: "/images/home/team-two.jpg",
    name: "Team Member 19",
    role: "Content strategist",
    years: "11+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
  {
    id: "member-20",
    image: "/images/home/team-three.jpg",
    name: "Team Member 20",
    role: "QA engineer",
    years: "6+",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam risus nibh, hendrerit a turpis eu, aliquet vehicula ipsum. Donec augue orci, condimentum et maximus a, lacinia semper eros. Nam porttitor mi et pharetra mattis. Cras leo dolor, ultricies vel rhoncus vel, euismod a sem.",
  },
];

export const teamHandoffs = [
  {
    id: "scope",
    image: "/images/home/hassan-avatar-img.png",
    name: "Hassan",
    text: "Scopes every project with you and stays involved on the big decisions.",
  },
  {
    id: "design",
    image: "/images/home/team-one.jpg",
    name: "Maryam",
    text: "Maps the journey, then designs every screen and state.",
  },
  {
    id: "build",
    image: "/images/home/team-six.jpg",
    name: "Taha",
    text: "Turns the designs into fast, accessible pages.",
  },
  {
    id: "launch",
    image: "/images/home/team-three.jpg",
    name: "Ahsan",
    text: "Handles data, portals and integrations",
  },
  {
    id: "grow",
    image: "/images/home/team-four.jpg",
    name: "Afzal",
    text: "Protects search through every launch and migration.",
  },
];

export const behaviours = [
  {
    id: "senior-people",
    icon: "/images/about/senior-people-icon.svg",
    iconWidth: 56,
    iconHeight: 56,
    title: "Senior people stay involved",
    description:
      "Important decisions are made directly, without being passed through multiple layers of account managers or unnecessary communication.",
    hoverClassName:
      "hover:bg-blue hover:shadow-[0px_4px_84px_0px_#3078FF] active:bg-blue active:shadow-[0px_4px_84px_0px_#3078FF]",
  },
  {
    id: "design-development",
    icon: "/images/about/design-meets-icon.svg",
    iconWidth: 53,
    iconHeight: 55,
    title: "Design Meets Development",
    description:
      "Technical constraints and commercial goals are considered while the experience is being designed, not discovered at the end.",
    hoverClassName:
      "hover:bg-orange hover:shadow-[0px_4px_84px_0px_#EC9122] active:bg-orange active:shadow-[0px_4px_84px_0px_#EC9122]",
  },
  {
    id: "tools",
    icon: "/images/about/tools-fit-icon.svg",
    iconWidth: 56,
    iconHeight: 55,
    title: "Tools fit the problem.",
    description:
      "WordPress, Shopify, Webflow, React, Next.js, Laravel and automation platforms are options - not the identity of the agency.",
    hoverClassName:
      "hover:bg-dark-pink hover:shadow-[0px_4px_84px_0px_#EC3593] active:bg-dark-pink active:shadow-[0px_4px_84px_0px_#EC3593]",
  },
  {
    id: "after-launch",
    icon: "/images/about/we-stay-icon.svg",
    iconWidth: 50,
    iconHeight: 50,
    title: "We stay after launch",
    description:
      "Support, development, CRO, SEO, paid media and automation can continue where the business needs an ongoing digital partner.",
    hoverClassName:
      "hover:bg-[#6FDC8C] hover:shadow-[0px_4px_84px_0px_#6FDC8C] active:bg-[#6FDC8C] active:shadow-[0px_4px_84px_0px_#6FDC8C]",
  },
];

export const reachLocations = [
  {
    id: "uk",
    image: "/images/about/uk-loction.jpg",
    imageAlt: "Big Ben, London",
    title: "United Kingdom",
    clients: "AlertForce, Sorted, Sight for Life, Fultons",
    className: "top-[45px] left-[440px]",
  },
  {
    id: "us",
    image: "/images/about/us-location.jpg",
    imageAlt: "The Statue of Liberty, New York",
    title: "United States",
    clients: "Teleqo Tech, New Compass",
    className: "top-[300px] left-[84px]",
  },
  {
    id: "international",
    image: "/images/about/internation-location.jpg",
    imageAlt: "Hands holding a globe",
    title: "International",
    clients: "Casa Botanica, Ndifo Safari, Manzar",
    className: "top-[280px] right-[76px]",
  },
];

export const workflowSteps = [
  {
    id: "before-proposal",
    step: "01",
    title: "Understand",
    details: [
      {
        id: "before-proposal-1",
        title: "WE DO",
        subtitle: "Listen, look at what exists",
      },
      {
        id: "before-proposal-2",
        title: "YOU SEE",
        subtitle: "A written summary",
      },
      {
        id: "before-proposal-3",
        title: "YOU APPROVE",
        subtitle: "Whether to proceed",
      },
    ],
  },
  {
    id: "before-work",
    step: "02",
    title: "Scope",
    details: [
      {
        id: "before-work-1",
        title: "WE DO",
        subtitle: "Structure, scope, price",
      },
      {
        id: "before-work-2",
        title: "YOU SEE",
        subtitle: "A proposal with fixed price",
      },
      {
        id: "before-work-3",
        title: "YOU APPROVE",
        subtitle: "Scope and timeline",
      },
    ],
  },
  {
    id: "the-build",
    step: "03",
    title: "Design",
    details: [
      {
        id: "the-build-1",
        title: "WE DO",
        subtitle: "Wireframes, visual direction",
      },
      {
        id: "the-build-2",
        title: "YOU SEE",
        subtitle: "Clickable prototypes",
      },
      {
        id: "the-build-3",
        title: "YOU APPROVE",
        subtitle: "Page system and key journeys",
      },
    ],
  },
  {
    id: "after-launch",
    step: "04",
    title: "Build",
    details: [
      {
        id: "after-launch-1",
        title: "WE DO",
        subtitle: "Development alongside design",
      },
      {
        id: "after-launch-2",
        title: "YOU SEE",
        subtitle: "Staging links every 1-2 weeks",
      },
      {
        id: "after-launch-3",
        title: "YOU APPROVE",
        subtitle: "Each stage before the next",
      },
    ],
  },
];

export const processCards = [
  {
    id: "before-proposal",
    step: "01",
    title: "Before a proposal",
    description:
      "The first conversation is 15 minutes on what you are trying to achieve, what exists today and where the friction is. We need a rough idea of scope, timing and budget range; you do not need a finished brief. Where the project is large or unclear, we suggest a short paid discovery instead of guessing.",
    details: [
      {
        id: "before-proposal-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "What we need",
        subtitle: "Goal, current site or system, timing, budget range",
      },
      {
        id: "before-proposal-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "What you get",
        subtitle: "A written proposal with fixed scope and price",
      },
    ],
    image: "/images/how-we-work/card-img-1.png",
    imageAlt: "",
  },
  {
    id: "scoping",
    step: "02",
    title: "Scoping",
    description:
      "Structure, content direction, functionality, integrations, timeline and price are agreed before the main work starts. Content responsibilities are written down. What can still change: copy, imagery and detail within the agreed structure. What is fixed: the price for the agreed scope.",
    details: [
      {
        id: "scoping-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "Fixed",
        subtitle: "Scope, price, timeline, who does what",
      },
      {
        id: "scoping-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "Flexible",
        subtitle: "Copy, imagery, detail inside the scope",
      },
    ],
    image: "/images/how-we-work/card-img-2.png",
    imageAlt: "",
  },
  {
    id: "design",
    step: "03",
    title: "Design and build",
    description:
      "Design and development run together. You see work in progress every week or two in a shared link, not a big reveal at the end. Two rounds of feedback are built into each stage, and technical constraints are raised while the design is being made rather than discovered afterwards.",
    details: [
      {
        id: "design-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "Reviews",
        subtitle: "Every one to two weeks, live links",
      },
      {
        id: "design-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "Feedback",
        subtitle: "Two rounds per stage, written down",
      },
    ],
    image: "/images/how-we-work/card-img-3.png",
    imageAlt: "",
  },
  {
    id: "build",
    step: "04",
    title: "Payments",
    description:
      "Project work is paid in stages tied to delivery: typically a deposit to start, a payment at design sign-off and the balance at launch. Ongoing work such as Growth & Support, CRO or SEO is billed monthly and can stop with notice.",
    details: [
      {
        id: "build-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "Projects",
        subtitle: "Staged: start, design sign-off, launch",
      },
      {
        id: "build-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "Ongoing",
        subtitle: "Monthly, rolling",
      },
    ],
    image: "/images/how-we-work/card-img-4.png",
    imageAlt: "",
  },
  {
    id: "launch",
    step: "05",
    title: "Launch",
    description:
      "QA across browsers, devices and the critical journeys. Redirects mapped where URLs change. Analytics and tracking checked. Handover includes training where the team will edit the site, and applicable builds carry a three-month warranty.",
    details: [
      {
        id: "launch-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "Included",
        subtitle: "QA, redirects, tracking, training, 3-month warranty",
      },
      {
        id: "launch-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "Ownership",
        subtitle: "Code, files and accounts are yours",
      },
    ],
    image: "/images/how-we-work/card-img-5.png",
    imageAlt: "",
  },
  {
    id: "after-launch",
    step: "06",
    title: "After launch",
    description:
      "Launch is where the useful data starts. Growth & Support covers updates, fixes and improvements. CRO, SEO, paid media, development and automation continue where there is a clear commercial reason. Measured against the baseline agreed at the start.",
    details: [
      {
        id: "after-launch-1",
        icon: ClipboardList,
        iconClassName: "text-blue",
        title: "Ongoing",
        subtitle: "Growth & Support from £300/month",
      },
      {
        id: "after-launch-2",
        icon: FileCheck,
        iconClassName: "text-orange",
        title: "Measured",
        subtitle: "Against the baseline agreed at scoping",
      },
    ],
    image: "/images/how-we-work/card-img-6.png",
    imageAlt: "",
  },
];

export const howWeWorkFaqs = [
  {
    id: "timeline",
    question: "How long does the whole process take?",
    answer:
      "Most projects run six to twelve weeks from kick off to launch, depending on how much content and functionality is involved.",
  },
  {
    id: "discovery",
    question: "Do I need a finished brief before we talk?",
    answer:
      "No. A rough idea of the goal, the timing and the budget range is enough to start the conversation.",
  },
  {
    id: "paid-discovery",
    question: "When do you recommend a paid discovery?",
    answer:
      "Where the project is large or the scope is unclear, so the proposal is based on findings rather than guesswork.",
  },
  {
    id: "payments",
    question: "How are payments staged?",
    answer:
      "Split across the build against agreed milestones, rather than taken up front.",
  },
  {
    id: "involvement",
    question: "How much of my time will this take?",
    answer:
      "A weekly check in and timely feedback at each milestone. We will always say what we need and by when.",
  },
  {
    id: "changes",
    question: "What happens if the scope changes?",
    answer:
      "We price the change before anything is built, so nothing appears on an invoice that you have not agreed to.",
  },
];

export const partnerStats = [
  {
    id: "first-partner",
    value: "2014",
    label: "First agency partner",
  },
  {
    id: "projects",
    value: "500+",
    label: "White label projects delivered",
  },
  {
    id: "agencies",
    value: "8+",
    label: "Agencies we work with today",
  },
  {
    id: "countries",
    value: "3",
    label: "Countries: UK, US, Australia",
  },
];

export const agencyWorkflow = [
  {
    id: "channel",
    icons: [
      {
        id: "slack",
        src: "/icons/slack-icon.png",
        width: 30,
        height: 30,
      },
    ],
    showPlus: true,
    title: "Channel",
    subtitle: "Slack Connect or a dedicated thread",
  },
  {
    id: "board",
    icons: [
      {
        id: "notion",
        src: "/icons/notion-icon.png",
        width: 30,
        height: 30,
      },
      {
        id: "asana",
        src: "/icons/asana-icon.png",
        width: 40,
        height: 30,
      },
      {
        id: "trello",
        src: "/icons/trello-icon.png",
        width: 30,
        height: 30,
      },
    ],
    showPlus: true,
    title: "Board",
    subtitle: "Notion, Asana, Trello, ClickUp, yours",
  },
  {
    id: "identity",
    icons: [
      {
        id: "dot-com",
        src: "/icons/dot-com-icon.svg",
        width: 52,
        height: 52,
      },
    ],
    title: "Identity",
    subtitle: "name@youragency.co.uk when needed",
  },
  {
    id: "cadence",
    icons: [
      {
        id: "link",
        src: "/icons/link-icon.svg",
        width: 30,
        height: 30,
      },
    ],
    title: "Cadence",
    subtitle: "Staging links every one to two weeks",
  },
];

export const costComparison = [
  {
    id: "in-house",
    title: "Hire a mid-weight developer",
    rows: [
      { id: "salary", label: "Salary", value: "£45,000" },
      { id: "on-costs", label: "Employer NI, pension, kit", value: "~£8,000" },
      { id: "recruitment", label: "Recruitment", value: "~£6,000" },
      { id: "cover", label: "Holiday and sick cover", value: "6 weeks/yr" },
      { id: "skills", label: "Skills", value: "One stack" },
    ],
    totalLabel: "Year one, before a single project",
    totalValue: "~£59,000",
  },
  {
    id: "partner",
    title: "Partner with CreativePixels",
    rows: [
      { id: "idle", label: "Idle time", value: "£0" },
      { id: "hr", label: "Recruitment, HR, cover", value: "£0" },
      {
        id: "disciplines",
        label: "Design, dev, SEO, strategy",
        value: "All included",
      },
      { id: "capacity", label: "Capacity", value: "Up or down per job" },
      {
        id: "billing",
        label: "Billing",
        value: "Per project or monthly allocation",
      },
    ],
    totalLabel: "Year one",
    totalValue: "Only what you sell",
    isFeatured: true,
  },
];

export const handoverDelivery = [
  {
    id: "strategy",
    icon: Compass,
    iconClassName: "text-dark-pink",
    title: "Strategy & scope",
    subtitle: "We can lead it, or work from yours",
  },
  {
    id: "design",
    icon: Palette,
    iconClassName: "text-orange",
    title: "Design",
    subtitle: "Brand, UI/UX, prototypes in Figma",
  },
  {
    id: "build",
    icon: Code2,
    iconClassName: "text-dark-pink",
    title: "Build",
    subtitle: "WordPress, Shopify, Webflow, React, Next.js, Laravel",
  },
];

export const handoverGrowth = [
  {
    id: "growth",
    icon: TrendingUp,
    iconClassName: "text-blue",
    title: "Growth",
    subtitle: "SEO, CRO, paid, landing pages, reporting in your template",
  },
  {
    id: "automation",
    icon: Workflow,
    iconClassName: "text-blue",
    title: "Automation",
    subtitle: "Workflows, integrations, agents for your clients",
  },
  {
    id: "support",
    icon: LifeBuoy,
    iconClassName: "text-orange",
    title: "Support",
    subtitle: "Maintenance, speed, security, migrations, accessibility",
  },
];

export const partnerFit = [
  {
    id: "good-fit",
    icon: "/images/common/stat-icons/check.svg",
    title: "Good fit",
    points: [
      "You own the client relationship and want to keep it",
      "You need repeatable delivery, not a one-off rescue",
      "You can give a written brief, or a call and a Figma link",
      'You want straight scoping, including "that will not work"',
    ],
    isPositive: true,
  },
  {
    id: "probably-not",
    icon: "/images/common/stat-icons/map-pin.svg",
    title: "Probably not",
    points: [
      "Cheapest possible bid on a fixed template",
      "Undisclosed subcontracting where the client is told nobody else is involved and asks",
      "Projects with no decision-maker on your side",
    ],
    note: "A 48-hour yes or no is part of the offer. It saves everyone a month.",
  },
];

export const partnerShowcase = {
  id: "partner-showcase",
  image: "/images/home/ivy-work-img.jpg",
  imageAlt: "An ecommerce storefront built under a partner agency's brand",
  title: "Ivy & Duke",
  subtitle: "Built end to end for a London agency.",
  ctaLabel: "Visit live site",
  href: "https://example.com",
};

export const partnerReview = {
  id: "partner-review",
  avatar: "/images/home/ayoa-client-avatar.png",
  logo: "/images/home/ayoa-client-logo.png",
  logoAlt: "Ayoa",
  logoWidth: 62,
  logoHeight: 23,
  quote:
    "We brought them in on a build our client could not wait for. Staging links every week, no chasing, and nobody ever knew we were not doing it ourselves.",
  name: "Sam",
  role: "Studio director",
  rating: 5,
};

export const partnerFaqs = [
  {
    id: "white-label",
    question: "Does our client ever hear your name?",
    answer:
      "Only if you want them to. We work under your brand, on your domain where it helps, and an NDA is signed before the brief.",
  },
  {
    id: "response",
    question: "How quickly will we know if you can take it?",
    answer:
      "A yes or no on fit within 48 hours, so you are not holding a client while we decide.",
  },
  {
    id: "scope",
    question: "Can you take part of a project rather than all of it?",
    answer:
      "Yes. Strategy, design, build, growth and support are separable — pick the pieces you need on each job.",
  },
  {
    id: "tools",
    question: "Whose project management do we use?",
    answer:
      "Yours, if you have one. Slack Connect or email, your board or ours, the rhythm is the same either way.",
  },
  {
    id: "billing",
    question: "How are we billed?",
    answer:
      "Per project, or as a monthly allocation where the work is continuous. You mark it up as you see fit.",
  },
  {
    id: "clients",
    question: "Will you approach our clients?",
    answer:
      "Never. The client relationship is yours, and we have no interest in competing for it.",
  },
];

export const reviewPoints = [
  {
    id: "clarity",
    title: "Clarity & conversion",
    subtitle: "Can a visitor tell what you do and what to do next?",
    swatchClassName: "bg-dark-pink",
  },
  {
    id: "search",
    title: "Search foundations",
    subtitle: "Structure, titles, speed and the obvious gaps.",
    swatchClassName: "bg-orange",
  },
  {
    id: "ux",
    title: "UX / mobile",
    subtitle: "Where the journey gets awkward on a phone.",
    swatchClassName: "bg-blue",
  },
  {
    id: "performance",
    title: "Performance",
    subtitle: "Technical friction that affects behaviour.",
    swatchClassName: "bg-[#6FDC8C]",
  },
];

export const reviewSteps = [
  { id: "send", step: "01", text: "Send the URL" },
  { id: "review", step: "02", text: "Senior review, recorded" },
  {
    id: "receive",
    step: "03",
    text: "Receive priorities, discuss next step if you want to",
  },
];

export const reviewPriorities = [
  "Improve headline & messaging",
  "Add social proof / trust signals",
  "Make CTA more prominent",
  "Optimise for mobile",
];

export const workCaseStudies = [
  {
    id: "casa-botanica",
    image: "/images/home/casa-work-img.jpg",
    imageAlt: "The Casa Botanica Panama homepage on a laptop",
    tags: ["Featured", "Web", "WordPress", "Migration"],
    title: "Casa Botanica Panama",
    description:
      "A luxury villa brand moved off Squarespace and rebuilt around the stay, the photography and one clear route to book.",
    role: "Design, build, migration",
    platform: "WordPress",
    href: "/work/casa-botanica",
    panelClassName: "bg-orange/10",
    imagePanelClassName: "bg-orange/10",
  },
];

export const workFilters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "brand", label: "Brand" },
  { id: "apps", label: "Apps" },
  { id: "growth", label: "Growth" },
];

export const workShowcase = {
  id: "teleqo-tech",
  image: "/images/website-review/teleqo-tech-project.png",
  imageAlt: "The Teleqo Tech website on a laptop",
  title: "Teleqo Tech",
  subtitle: "Luxury safari website redesigned.",
  ctaLabel: "Visit live site",
  href: "https://example.com",
};

export const workReview = {
  id: "teleqo-tech-review",
  avatar: "/images/home/ayoa-client-avatar.png",
  logo: "/images/home/ayoa-client-logo.png",
  logoAlt: "Teleqo Tech",
  logoWidth: 62,
  logoHeight: 23,
  quote:
    "I would highly recommend CreativePixels, they were excellent throughout the process of designing and developing our new website.",
  name: "James Brian",
  role: "Teleqo Tech, Founder",
  rating: 5,
};

// Work listing (new design). Category, industry and service values are placeholders to adjust.
// Only All and Website design show for now; remove `hidden` to bring a tab back.
export const workListingFilters = [
  { id: "all", label: "All projects" },
  { id: "website-design", label: "Website design & build" },
  { id: "redesign", label: "Redesign & rebrand", hidden: true },
  { id: "ecommerce", label: "Ecommerce", hidden: true },
  { id: "cro", label: "CRO", hidden: true },
  { id: "mobile-app", label: "Mobile App", hidden: true },
  { id: "packaging", label: "Packaging", hidden: true },
  { id: "branding", label: "Branding", hidden: true },
];

export const workListingProjects = [
  {
    id: "tycoon",
    client: "Tycoon Enterprise",
    title: "Website redesign for the Tycoon enterprise programme",
    image: "/images/work/tycoon-work-card.jpg",
    imageAlt: "The Tycoon Enterprise website on a laptop",
    href: "/work/tycoon",
    category: "website-design",
    industry: "Charities & Non-profits",
    service: "WordPress",
  },
  {
    id: "sunbox",
    client: "Sunbox Campervan",
    title: "Campervan conversion website, with lead tracking into HubSpot",
    image: "/images/work/sunbox-work-card.jpg",
    imageAlt: "The Sunbox Campervan website on a laptop",
    href: "/work/sunbox",
    category: "website-design",
    industry: "Travel & Hospitality",
    service: "WordPress",
  },
  {
    id: "ivy-duke-dog-beds",
    client: "Ivy & Duke",
    title: "Dog bed shop. Revenue +16% in the first week after our CRO changes",
    image: "/images/work/ivy-duke-dog-beds-work-card.jpg",
    imageAlt: "The Ivy & Duke dog bed website on a laptop",
    href: "/work/ivy-duke",
    category: "ecommerce",
    industry: "Ecommerce & Retail",
    service: "WooCommerce",
  },
  {
    id: "teleqo-tech",
    client: "Teleqo Tech",
    title: "Complex LiDAR work, now clear to enterprise buyers",
    image: "/images/work/teleqo-tech/card.jpg",
    imageAlt: "The Teleqo Tech website on a laptop",
    href: "/work/teleqo-tech",
    category: "redesign",
    industry: "Tech & B2B",
    service: "WordPress",
  },
  {
    id: "casa-botanica",
    client: "Casa Botanica Panama",
    title: "Boutique villa website with a custom booking system",
    image: "/images/work/casa-botanica-work-card.jpg",
    imageAlt: "The Casa Botanica Panama website on a laptop",
    href: "/work/casa-botanica",
    category: "website-design",
    industry: "Travel & Hospitality",
    service: "WordPress",
  },
  {
    id: "asula",
    client: "Asula Geospatial",
    // Placeholder title: send the real card copy when ready.
    title: "A new name for cloud LiDAR software, built to book demos",
    image: "/images/work/asula/card.jpg",
    imageAlt: "The Asula Geospatial website on a laptop",
    href: "/work/asula",
    category: "redesign",
    industry: "Tech & B2B",
    service: "WordPress",
  },
  {
    id: "ndifo-safari",
    client: "Ndifo Safari",
    title: "Complete Website Redesign for Ndifo Safari Experiences",
    image: "/images/work/ndifo-safari-work-card.jpg",
    imageAlt: "The Ndifo Safari website on a laptop",
    // No case study page yet, so the card isn't a link.
    href: null,
    category: "redesign",
    industry: "Travel & Hospitality",
    service: "Shopify",
  },
  {
    id: "drive-uk",
    client: "Drive UK",
    title: "Complete Website Redesign for Drive UK Services",
    image: "/images/work/drive-uk-work-card.jpg",
    imageAlt: "The Drive UK website on a laptop",
    href: "/work/drive-uk",
    category: "redesign",
    industry: "Driving Schools",
    service: "WordPress",
  },
  {
    id: "planet-gloop",
    client: "Planet Gloop",
    title: "Slime lab booking page for Planet Gloop in Hull",
    image: "/images/work/planet-gloop/listing-card.jpg",
    imageAlt: "The Planet Gloop website on a laptop",
    href: "/work/planet-gloop",
    category: "website-design",
    industry: "Travel & Hospitality",
    service: "WordPress",
  },
  {
    id: "smokey-carter",
    client: "The Smokey Carter",
    title: "Online shop for award-winning BBQ rubs and sauces",
    image: "/images/work/smokey-carter/thumb.jpg",
    imageAlt: "The Smokey Carter website on a laptop",
    href: "/work/smokey-carter",
    category: "ecommerce",
    industry: "Ecommerce & Retail",
    service: "WooCommerce",
  },
  {
    id: "amnis",
    client: "Amnis Recruitment",
    title: "Three divisions, one site for clients and candidates",
    image: "/images/work/amnis/thumb.jpg",
    imageAlt: "The Amnis Recruitment website on a laptop",
    href: "/work/amnis",
    category: "website-design",
    industry: "Recruitment & Staffing",
    service: "WordPress",
  },
  {
    id: "3d-cad-visuals",
    client: "3D CAD Visuals",
    title: "A CGI studio, now winning work online",
    image: "/images/work/3d-cad-visuals/card.jpg",
    imageAlt: "The 3D CAD Visuals website on a laptop",
    href: "/work/3d-cad-visuals",
    category: "website-design",
    industry: "Tech & B2B",
    service: "WordPress",
  },
  {
    id: "class-to-5k",
    client: "Class to 5K",
    title: "From the classroom to a 5K finish line",
    image: "/images/work/class-to-5k/card.jpg",
    imageAlt: "The Class to 5K website on a laptop",
    href: "/work/class-to-5k",
    category: "website-design",
    industry: "Education",
    service: "WordPress",
  },
  {
    id: "fultons",
    client: "Fultons Jewellery",
    title: "Website Redesign for a Jewellery Shop in Keswick",
    image: "/images/work/fultons-work-card.jpg",
    imageAlt: "The Fultons Jewellery website on a laptop",
    // No case study page yet, so the card isn't a link.
    href: null,
    category: "ecommerce",
    industry: "Ecommerce & Retail",
    service: "WooCommerce",
  },
  {
    id: "lola-blake",
    client: "Lola & Blake",
    title: "Nightwear Store Speed Optimisation & Conversion Rate",
    image: "/images/work/lola-blake-work-card.jpg",
    imageAlt: "The Lola & Blake website on a laptop",
    // No case study page yet, so the card isn't a link.
    href: null,
    category: "cro",
    industry: "Ecommerce & Retail",
    service: "CRO",
  },
  {
    id: "trend-furnishing",
    client: "Trend Furnishings",
    title: "Curtain shop with made-to-measure pricing",
    image: "/images/work/trend-furnishing-work-card.jpg",
    imageAlt: "The Trend Furnishings website on a laptop",
    // No case study page yet, so the card isn't a link.
    href: null,
    category: "ecommerce",
    industry: "Ecommerce & Retail",
    service: "WooCommerce",
  },
  {
    id: "biome4pets",
    client: "Biome4Pets",
    title: "Custom Pet Microbiome Testing and Reporting Portal",
    image: "/images/work/biome4pets-work-card.jpg",
    imageAlt: "The Biome4Pets website on a laptop",
    // No case study page yet, so the card isn't a link.
    href: null,
    category: "website-design",
    industry: "Ecommerce & Retail",
    service: "Custom App",
  },
];

// Casa Botanica case study.
export const casaBotanicaHero = {
  title: "brand, now taking bookings direct.",
  titleHighlight: "A boutique villa",
  description:
    "We designed and built Casa Botanica Panama a new WordPress site with its own custom booking system, so guests can check dates, choose extras and book without going through Airbnb.",
  ctaLabel: "Visit live site",
  ctaHref: "https://www.casabotanicapanama.com/",
  client: "Casa Botanica Panama, boutique eco-luxury villa",
  services: [
    "Brand-led web design",
    "WordPress build",
    "Custom booking system",
    "Migration & SEO setup",
  ],
  platform: "WordPress, custom booking system, Figma",
  video:
    "https://res.cloudinary.com/xsdmtslt/video/upload/f_auto,q_auto,w_1920,ac_none/v1797321262/casabotanica-casestudy-video",
  poster: "/images/work/casa-botanica/hero-video-poster.jpg",
  videoTitle: "Casa Botanica Panama case study video",
};

export const casaBotanicaTemplate = {
  title: "A five-star stay on a template website",
  description:
    "Casa Botanica had a 4.9-star rating and a beautiful property, but a basic Squarespace site that looked like a template. Guests booked through Airbnb, which takes a cut of every stay.",
  problems: [
    "No visual identity, even though the logo and brand were strong",
    "No villa pages, and no way to show amenities, experiences or concierge services",
    "No direct booking, and limited SEO on Squarespace",
  ],
  image: "/images/work/casa-botanica/template-mockups.png",
  imageAlt: "Pages from the Casa Botanica website",
};

export const casaBotanicaBrand = {
  title: "Designed from the brand,",
  titleHighlight: "not a template",
  description:
    "We started with the logo and brand that already existed, built a full design system in Figma, then designed every page from it: colours, type, photography style and buttons.",
  image: "/images/work/casa-botanica/brand-board.png",
  imageAlt:
    "Casa Botanica design system: logo, Mories and Jost typefaces, and the Rich Black, Grandis and White colour palette",
};

export const casaBotanicaPages = {
  title: "Every part of the stay,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/casa-botanica/page-home.png",
      imageAlt: "Casa Botanica homepage",
      height: 527,
    },
    {
      id: "blog",
      image: "/images/work/casa-botanica/page-blog.png",
      imageAlt: "Casa Botanica blog page",
      height: 527,
    },
    {
      id: "amenities",
      image: "/images/work/casa-botanica/page-amenities.png",
      imageAlt: "Casa Botanica amenities page",
      height: 528,
    },
    {
      id: "travel",
      image: "/images/work/casa-botanica/page-travel.png",
      imageAlt: "Casa Botanica travel logistics page",
      height: 526,
    },
    {
      id: "booking",
      image: "/images/work/casa-botanica/page-booking.png",
      imageAlt: "Casa Botanica booking page",
      height: 528,
    },
  ],
};

// Results values in [brackets] are placeholders until the real numbers are in.
export const casaBotanicaResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "direct-share",
      value: "62%",
      label: "of bookings now direct, up from 18%",
    },
    {
      id: "booking-flow",
      value: "Direct",
      label: "From no booking flow to booking in 3 steps",
    },
    { id: "rating", value: "4.9★", label: "Guest rating now front and centre" },
  ],
  image: "/images/work/casa-botanica/results-laptop.png",
  imageAlt: "Casa Botanica website on a laptop",
  caption:
    "Measured over the first six months after launch. Source: booking system and Google Search Console.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const casaBotanicaTestimonial = {
  title: "Words That Build Trust",
  quote:
    "Guests used to message us just to ask a question. Now they find it all on our site and book direct in a few clicks.",
  name: "Casa Botanica",
  role: "Boutique villas, Bocas del Toro",
  // Add the reviewer photo here when ready; the logo shows until then.
  avatar: "",
  image: "/images/work/casa-botanica/testimonial-laptop.png",
  imageAlt: "Casa Botanica website on a laptop",
};

export const casaBotanicaMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://www.casabotanicapanama.com/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["tycoon", "sunbox"],
};

export const casaBotanicaCta = {
  title: "Run a villa, hotel",
  titleHighlight: "or holiday rental?",
  description:
    "We’ll look at your site and booking setup and show you where you’re losing direct bookings.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/casa-botanica/cta-laptop.png",
  imageAlt: "Casa Botanica website on two laptops",
  scrollBackLabel: "Scroll to back",
};

// Teleqo Tech case study.
export const teleqoTechHero = {
  title: "now clear to enterprise buyers.",
  titleHighlight: "Complex LiDAR work,",
  description:
    "We redesigned Teleqo Tech's WordPress site and rewrote its messaging, so telecom, utility and transport teams can see what this mobile mapping and LiDAR company does, and request a quote in a few clicks.",
  ctaLabel: "Visit live site",
  ctaHref: "https://teleqotech.com/",
  client: "Teleqo Tech, US mobile mapping and LiDAR provider",
  services: [
    "UI/UX design & branding",
    "WordPress build",
    "Outcome-led content",
    "SEO, CRO & migration",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Teleqo Tech case study video",
};

export const teleqoTechProblem = {
  title: "Expert data, buried in technical language",
  description:
    "Teleqo captures LiDAR and 360° imagery for telecom, utility and transport networks across North America. But the old site led with process and jargon, so new visitors struggled to see what the business did.",
  problems: [
    "Services framed around process, not the outcomes buyers care about",
    "No clear path to request a quote or start a conversation",
    "Real projects and industry results were hard to find",
  ],
  image: "/images/work/teleqo-tech/problem-devices.png",
  imageAlt: "Pages from the Teleqo Tech website",
};

export const teleqoTechBrand = {
  title: "A sharper brand for a",
  titleHighlight: "technical business",
  description:
    "We refined the Teleqo identity and built a design system in Figma: black, deep navy and bronze, bold Montserrat headings and the T emblem running through every page.",
  image: "/images/work/teleqo-tech/brand-system.png",
  imageAlt:
    "Teleqo Tech design system: T emblem logo, Montserrat typeface, and the Rich Black, Bronze and White colour palette",
};

export const teleqoTechPages = {
  title: "Every service and industry,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "about",
      image: "/images/work/teleqo-tech/page-about.png",
      imageAlt: "Teleqo Tech about page",
      height: 527,
    },
    {
      id: "data-collection",
      image: "/images/work/teleqo-tech/page-data-collection.png",
      imageAlt: "Teleqo Tech mobile mapping data collection page",
      height: 527,
    },
    {
      id: "data-extraction",
      image: "/images/work/teleqo-tech/page-data-extraction.png",
      imageAlt: "Teleqo Tech data extraction page",
      height: 528,
    },
    {
      id: "data-visualisation",
      image: "/images/work/teleqo-tech/page-data-visualisation.png",
      imageAlt: "Teleqo Tech data visualisation page",
      height: 526,
    },
    {
      id: "services",
      image: "/images/work/teleqo-tech/page-services.png",
      imageAlt: "Teleqo Tech services page",
      height: 528,
    },
  ],
};

export const teleqoTechResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "outcome-led",
      value: "Outcome-led",
      label: "Every service page opens with what the client gets",
    },
    {
      id: "one-click",
      value: "1 click",
      label: "To discuss a project, from any page",
    },
    {
      id: "industries",
      value: "4 industries",
      label: "Telecom, transport, government and utilities",
    },
  ],
  image: "/images/work/teleqo-tech/results-laptop.png",
  imageAlt: "Teleqo Tech website on two laptops",
  caption:
    "We still look after Teleqo's SEO and content, with new industry pages planned to win more search traffic.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const teleqoTechTestimonial = {
  title: "Four industries, four pages",
  quote:
    "Telecom, transportation, government and utilities. Each industry has its own page, written around the problems that buyer needs to solve.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Teleqo Tech",
  avatar: "/images/work/teleqo-tech/industries-avatar.png",
  image: "/images/work/teleqo-tech/testimonial-laptop-scene.png",
  imageAlt: "Teleqo Tech website on a laptop",
};

export const teleqoTechMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://teleqotech.com/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["casa-botanica", "tycoon"],
};

export const teleqoTechCta = {
  title: "A sharper brand for a",
  titleHighlight: "technical",
  description:
    "We’ll look at your site and messaging and show you where buyers get lost before they request a quote.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/teleqo-tech/cta-laptop.png",
  imageAlt: "Teleqo Tech website on a laptop",
  scrollBackLabel: "Scroll to back",
};

// Ivy & Duke case study (/work/ivy-duke). Copy is as in the Figma design.
export const ivyDukeHero = {
  titleHighlight: "16% more shoppers buying.",
  title: "Same traffic. 24 days.",
  description:
    "We designed and built Ivy & Duke's WooCommerce store, then came back to grow it. After a full audit we rebuilt the product page for phones, fixed the checkout and sped up the site. In 24 days, 16% more product viewers bought, with no extra traffic.",
  ctaLabel: "Visit live site",
  ctaHref: "https://ivyandduke.co.uk/",
  client: "Ivy & Duke, luxury fabric dog bed shop",
  services: [
    "WooCommerce design & build",
    "Store audit & CRO",
    "Product page & checkout",
    "Speed, SEO & tracking",
  ],
  platform: "WordPress, WooCommerce",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Ivy & Duke case study video",
};

export const ivyDukeProblem = {
  title: "Losing sales on phones",
  description:
    "82% of visitors were on phones, but phones bought at a third of the desktop rate. Our audit on 15 October found problems most online shops share.",
  problems: [
    "Shoppers scrolled 2.6 screens to reach Add to basket on the best seller",
    "A 14 MB video downloaded on every homepage visit",
    "A 5% off popup covered a banner offering 15% off",
  ],
  image: "/images/work/ivy-duke/problem-devices.png",
  imageAlt: "Ivy & Duke homepage and product page",
};

export const ivyDukeWork = {
  title: "61 changes",
  titleHighlight: "in 24 days",
  description:
    "Every change was dated and tied to the number it should move, across the product page, checkout, speed, SEO, accessibility, tracking and email.",
  image: "/images/work/ivy-duke/brand-system.png",
  imageAlt:
    "Ivy & Duke design system: dog logo, Cardo typeface, and the Rifle Green, Thistle Green and White colour palette",
};

export const ivyDukePages = {
  title: "Every step, rebuilt",
  titleHighlight: "for phones first",
  pages: [
    {
      id: "about",
      image: "/images/work/ivy-duke/page-1.png",
      imageAlt: "Ivy & Duke about page",
      height: 527,
    },
    {
      id: "fabric-samples",
      image: "/images/work/ivy-duke/page-2.png",
      imageAlt: "Ivy & Duke free fabric samples page",
      height: 527,
    },
    {
      id: "dog-beds",
      image: "/images/work/ivy-duke/page-3.png",
      imageAlt: "Ivy & Duke luxury fabric dog beds page",
      height: 528,
    },
    {
      id: "personalisation",
      image: "/images/work/ivy-duke/page-4.png",
      imageAlt: "Ivy & Duke personalisation page",
      height: 526,
    },
    {
      id: "product",
      image: "/images/work/ivy-duke/page-5.png",
      imageAlt: "Ivy & Duke Den Bed product page",
      height: 528,
    },
  ],
};

export const ivyDukeCheckout = {
  title: "Luxury Fabric dog beds",
  quote:
    "Apple Pay, Google Pay and Link on the product page, basket and checkout. Errors fixed, layout jumps removed and the full address shown before Place order.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Ivy & Duke",
  image: "/images/work/ivy-duke/checkout-laptop.png",
  imageAlt: "Ivy & Duke product page on a laptop",
};

export const ivyDukeResults = {
  title: "What changed in 24 days",
  stats: [
    {
      id: "conversion",
      value: "+16%",
      label: "More product viewers buying (4.7% to 5.4%)",
    },
    {
      id: "orders",
      value: "5% to 17%",
      label: "Orders ahead of the same days last year",
    },
    {
      id: "failed-orders",
      value: "Halved",
      label: "Failed or cancelled orders (6.3% to 3.0%)",
    },
  ],
  image: "/images/work/ivy-duke/results.png",
  imageAlt: "Ivy & Duke website on a laptop on a green sofa",
  caption:
    "Every change was tied to the number it should move, from the product page through to the checkout.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const ivyDukeCta = {
  title: "Paying for traffic",
  titleHighlight: "that doesn’t buy?",
  description:
    "We'll audit your shop and show you where shoppers drop off, from the product page to the checkout.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/ivy-duke/cta-bean-bag.png",
  imageAlt: "Ivy & Duke website on a laptop",
  scrollBackLabel: "Scroll to back",
};

export const ivyDukeMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://ivyandduke.co.uk/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["casa-botanica", "teleqo-tech"],
};

export const sunboxHero = {
  titleHighlight: "Hand-built campers,",
  title: "now easy to compare.",
  description:
    "We designed and built Sunbox Campers' new WordPress site, with a page for every van they convert and every enquiry tracked into HubSpot, then kept growing it with content and Google Ads.",
  ctaLabel: "Visit live site",
  ctaHref: "https://sunboxcampers.co.uk/",
  client: "Sunbox Campers, family-run campervan converter, East Sussex",
  services: [
    "Website design & build",
    "Van conversion pages",
    "HubSpot lead tracking",
    "Google Ads & content",
  ],
  platform: "WordPress, Elementor, HubSpot",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Sunbox Campers case study video",
};

export const sunboxProblem = {
  title: "Beautiful vans, hard to compare",
  description:
    "Sunbox converts VWs, Kias, Fiats and electric vans, each with its own layouts and features. Buyers needed to compare options easily, and every enquiry had to reach the team’s CRM.",
  problems: [
    "Many van models and layouts to explain",
    "Enquiries that had to land in HubSpot",
    "A move from the old site without losing rankings",
  ],
  image: "/images/work/sunbox/problem-devices.png",
  imageAlt: "Sunbox Campers homepage and Sunbox Pod page",
};

export const sunboxBrand = {
  title: "Designed from",
  titleHighlight: "the brand",
  description:
    "We built a design system in Figma from the Sunbox brand guide: deep navy, sunshine yellow, Jomolhari headings and Plus Jakarta Sans for the rest.",
  image: "/images/work/sunbox/brand-system.png",
  imageAlt:
    "Sunbox Campers design system: sun logo, Jomolhari typeface, and the Teal Blue, Orange and Yellow colour palette",
};

export const sunboxPages = {
  title: "Every van,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/sunbox/page-1.png",
      imageAlt: "Sunbox Campers homepage",
      height: 528,
    },
    {
      id: "about",
      image: "/images/work/sunbox/page-2.png",
      imageAlt: "Sunbox Campers about us page",
      height: 527,
    },
    {
      id: "sales",
      image: "/images/work/sunbox/page-3.png",
      imageAlt: "Sunbox Campers ready-to-go vans for sale page",
      height: 528,
    },
    {
      id: "pod",
      image: "/images/work/sunbox/page-4.png",
      imageAlt: "Sunbox Pod page",
      height: 528,
    },
    {
      id: "van",
      image: "/images/work/sunbox/page-5.png",
      imageAlt: "Fiat E-Scudo LWB electric campervan for sale page",
      height: 528,
    },
  ],
};

export const sunboxFeature = {
  title: "Built to compare vans",
  quote:
    "Each conversion has its own page with layouts and features, so buyers can compare a VW ID. Buzz with a Kia PV5 before they enquire.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Sunbox Campers",
  image: "/images/work/sunbox/feature-laptop.png",
  imageAlt: "Sunbox Campers homepage on a laptop",
};

export const sunboxResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "hubspot",
      value: "HubSpot",
      label: "Every enquiry tracked into the CRM",
    },
    {
      id: "google-ads",
      value: "Google Ads",
      label: "Live campaigns sending buyers to the van pages",
    },
    {
      id: "monthly",
      value: "Monthly",
      label: "New guides, blogs and pages every month",
    },
  ],
  image: "/images/work/sunbox/results.png",
  imageAlt: "Sunbox Campers website on a laptop",
  caption:
    "Sunbox is on a monthly plan with us, covering site updates, content and Google Ads.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const sunboxCta = {
  title: "Selling something",
  titleHighlight: "hand-built?",
  description:
    "We'll build a site that shows the craft and makes it easy to enquire.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/sunbox/cta-laptop.png",
  imageAlt: "A laptop showing the Sunbox Campers website, resting on a tyre",
  scrollBackLabel: "Scroll to back",
};

export const sunboxMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://sunboxcampers.co.uk/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["ivy-duke-dog-beds", "teleqo-tech"],
};

export const asulaHero = {
  titleHighlight: "A new name,",
  title: "built to book demos.",
  description:
    "New Compass became Asula Geospatial. We designed and built the new WordPress site for its cloud LiDAR platform, with clear pages for Asula Extract and Asula Visualize, and a route to book a demo throughout.",
  ctaLabel: "Visit live site",
  ctaHref: "https://asula.io/",
  client: "Asula Geospatial, cloud LiDAR and mobile mapping software",
  services: [
    "Website design in Figma",
    "WordPress & Elementor build",
    "Rebrand launch & motion",
    "SEO & migration",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Asula Geospatial case study video",
};

export const asulaProblem = {
  title: "A rebrand, and two products to explain",
  description:
    "New Compass was becoming Asula Geospatial, and its tools were being renamed: Ranger to Asula Extract, Pathfinder to Asula Visualize. The site had to launch the new name without losing search traffic or confusing customers.",
  problems: [
    "Old names and links spread across the web and partner sites",
    "Complex cloud LiDAR software that buyers need to understand quickly",
    "A move from the old site without losing rankings",
  ],
  image: "/images/work/asula/problem-devices.png",
  imageAlt: "Asula Geospatial homepage and Asula Visualize page",
};

export const asulaBrand = {
  title: "Designed from the",
  titleHighlight: "new brand",
  description:
    "We built a design system in Figma from the Asula identity: deep green and bright green, clean Avenir Next type and the A mark, brought to life with animated logo and line drawings.",
  image: "/images/work/asula/brand-system.png",
  imageAlt:
    "Asula Geospatial design system: Asula logo, Avenir Next typeface, and the Dark Grey, Green and White colour palette",
};

export const asulaPages = {
  title: "Every product and plan,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/asula/page-1.png",
      imageAlt: "Asula Geospatial homepage",
      height: 527,
    },
    {
      id: "visualize",
      image: "/images/work/asula/page-2.png",
      imageAlt: "Asula Visualize page",
      height: 527,
    },
    {
      id: "extract",
      image: "/images/work/asula/page-3.png",
      imageAlt: "Asula Extract page",
      height: 528,
    },
    {
      id: "practitioners",
      image: "/images/work/asula/page-4.png",
      imageAlt: "Asula Geospatial built by practitioners page",
      height: 526,
    },
    {
      id: "blog",
      image: "/images/work/asula/page-5.png",
      imageAlt: "Asula Geospatial blogs and insights page",
      height: 528,
    },
  ],
};

export const asulaFeature = {
  title: "Two products, one clear story",
  quote:
    "Extract maps assets from LiDAR. Visualize shares 3D data in the browser. Each has its own page and route to a demo.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Asula Geospatial",
  image: "/images/work/asula/feature-laptop.png",
  imageAlt: "Asula Geospatial homepage on a laptop",
};

export const asulaResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "new-name",
      value: "New name",
      label: "A notice on every page links visitors to the news",
    },
    {
      id: "book-demo",
      value: "Book a demo",
      label: "A clear route to a demo throughout the site",
    },
    {
      id: "seo-plan",
      value: "SEO plan",
      label: "Full audit done, with fixes rolled out by our team",
    },
  ],
  image: "/images/work/asula/results.png",
  imageAlt: "Asula Geospatial website on a laptop",
  caption:
    "We still look after the site, from SEO fixes to new pages such as careers.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const asulaCta = {
  title: "Rebranding a",
  titleHighlight: "tech product?",
  description:
    "We'll plan the site and the redirects, so your new name launches without losing traffic.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  // Add the CTA image here when it's ready; a grey placeholder shows until then.
  image: "",
  imageAlt: "",
  scrollBackLabel: "Scroll to back",
};

export const asulaMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://asula.io/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["teleqo-tech", "sunbox"],
};

export const tycoonHero = {
  titleHighlight: "A national competition,",
  title: "ready for every school.",
  description:
    "We redesigned and rebuilt tycoon.com for the Peter Jones Foundation's free enterprise competition for students aged 6 to 18. We started with the sitemap and structure, then designed and built it in WordPress Elementor.",
  ctaLabel: "visit live site",
  ctaHref: "https://tycoon.com/",
  client: "Tycoon, Peter Jones Foundation",
  services: [
    "Sitemap & structure",
    "Website redesign",
    "Elementor build",
    "Custom UI components",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Tycoon case study video",
};

export const tycoonProblem = {
  title: "Three audiences, one site",
  description:
    "Tycoon is for students, teachers and whole academy trusts, from key stage 1 to 5. Each group needed its own clear route in, and schools needed to sign up without hunting for the button.",
  problems: [
    "Students, teachers and trusts all after different things",
    "Primary, secondary, FE, SEND and alternative provision",
    "Registration that had to be easy to find",
  ],
  image: "/images/work/tycoon/problem-devices.png",
  imageAlt: "Tycoon Enterprise Competition homepage and how it works page",
};

export const tycoonBrand = {
  title: "Designed from",
  titleHighlight: "the brand",
  description:
    "Lime, plum and green from the Tycoon logo, with bold headings, highlighted words and hand-drawn scribbles that keep it feeling young.",
  image: "/images/work/tycoon/brand-system.png",
  imageAlt:
    "Tycoon design system: Gotham typeface, and the Green, Lime and Plum colour palette",
  logo: "/images/work/tycoon/brand-logo.png",
  logoAlt: "Tycoon Enterprise Competition",
  mockup: "/images/work/tycoon/brand-mockup.png",
  mockupAlt: "Tycoon Enterprise Competition homepage",
};

export const tycoonPages = {
  title: "Every audience,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/tycoon/page-1.png",
      imageAlt: "Tycoon homepage",
      height: 527,
    },
    {
      id: "in-action",
      image: "/images/work/tycoon/page-2.png",
      imageAlt: "Tycoon in action page",
      height: 527,
    },
    {
      id: "about",
      image: "/images/work/tycoon/page-3.png",
      imageAlt: "About Tycoon page",
      height: 528,
    },
    {
      id: "why-take-part",
      image: "/images/work/tycoon/page-4.png",
      imageAlt: "Why take part page",
      height: 526,
    },
    {
      id: "epq",
      image: "/images/work/tycoon/page-5.png",
      imageAlt: "Supporting EPQ page",
      height: 528,
    },
  ],
};

export const tycoonFeature = {
  title: "Built to feel alive",
  quote:
    "Custom touches built into Elementor: a glass header, a progress bar carousel, stacked cards and headings that reveal as you scroll.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Tycoon",
  image: "/images/work/tycoon/feature-laptop.png",
  imageAlt: "Tycoon homepage on a laptop",
};

export const tycoonResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "profit",
      value: "90%",
      label: "Of Tycoon businesses make a profit",
    },
    {
      id: "routes",
      value: "03",
      label: "Clear routes: students, teachers and trusts",
    },
    {
      id: "ages",
      value: "6–18",
      label: "Ages covered, primary to college",
    },
  ],
  image: "/images/work/tycoon/results.png",
  imageAlt: "Tycoon website on a laptop",
  caption:
    "We still look after the site, from SEO fixes to new pages such as careers.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const tycoonCta = {
  title: "Running a programme",
  titleHighlight: "for schools?",
  description:
    "We'll build a site that helps schools, teachers and students sign up without hunting for the button.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/tycoon/cta-image.png",
  imageAlt: "The Tycoon website on a laptop",
  scrollBackLabel: "Scroll to back",
};

export const tycoonMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://tycoon.com/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["asula", "casa-botanica"],
};

export const planetGloopHero = {
  titleHighlight: "Slime",
  titleAccent: "sessions,",
  title: "now easy to book.",
  description:
    "We designed and built the Planet Gloop page for Little Astronauts in Hull: a slime-making lab for ages 3 to 12, with clear prices, session types and party bookings for parents.",
  ctaLabel: "visit live site",
  // Add the live site URL here.
  ctaHref: "#",
  client: "Planet Gloop, Hull",
  services: [
    "Page design & build",
    "Session & price layout",
    "Party booking route",
    "Local SEO setup",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Planet Gloop case study video",
};

export const planetGloopProblem = {
  title: "A new idea parents had to get fast",
  description:
    "Planet Gloop is a slime lab inside a soft play centre. Parents needed to understand it in seconds: what the kids make, how long it takes, what it costs and how to book.",
  problems: [
    "A new kind of session nobody had heard of yet",
    "Three options with different prices",
    "Rules parents need to know before they arrive",
  ],
  image: "/images/work/planet-gloop/problem-devices.png",
  imageAlt: "Planet Gloop homepage on desktop and tablet",
};

export const planetGloopBrand = {
  title: "Designed from",
  titleHighlight: "the brand",
  description:
    "We designed Planet Gloop as its own world inside the Little Astronauts space theme: slime green, deep purple and big, playful type.",
  image: "/images/work/planet-gloop/brand-system.png",
  imageAlt:
    "Planet Gloop design system: Luckiest Guy typeface, and the Green, Lime and Plum colour palette",
  logo: "/images/work/planet-gloop/logo.png",
  logoAlt: "Planet Gloop",
  mockup: "/images/work/planet-gloop/brand-mockup.png",
  mockupAlt: "Planet Gloop homepage",
};

export const planetGloopPages = {
  title: "Every session,",
  titleHighlight: "clear at a glance",
  pages: [
    {
      id: "home",
      image: "/images/work/planet-gloop/page-1.png",
      imageAlt: "Planet Gloop homepage",
      height: 526,
    },
    {
      id: "parties",
      image: "/images/work/planet-gloop/page-2.png",
      imageAlt: "Planet Gloop parties page",
      height: 526,
    },
    {
      id: "schools",
      image: "/images/work/planet-gloop/page-3.png",
      imageAlt: "Planet Gloop schools page",
      height: 527,
    },
    {
      id: "experience",
      image: "/images/work/planet-gloop/page-4.png",
      imageAlt: "Planet Gloop experience page",
      height: 525,
    },
    {
      id: "contact",
      image: "/images/work/planet-gloop/page-5.png",
      imageAlt: "Planet Gloop contact page",
      height: 527,
    },
  ],
};

export const planetGloopFeature = {
  title: "Four steps to slime",
  quote:
    "The page walks parents through a visit in four simple steps, then shows the three sessions side by side: Play & Gloop, Glow & Explode and the Gloop Party.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Planet Gloop",
  image: "/images/work/planet-gloop/feature-laptop.png",
  imageAlt: "Planet Gloop homepage on a laptop",
};

export const planetGloopResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "price",
      value: "£19.95",
      label: "Prices clear from the first screen",
    },
    {
      id: "steps",
      value: "4 steps",
      label: "How a visit works, in plain English",
    },
    {
      id: "parties",
      value: "Parties",
      label: "A clear route to book a Gloop Party",
    },
  ],
  image: "/images/work/planet-gloop/results.png",
  imageAlt: "Planet Gloop website on a laptop",
  caption:
    "We still look after the site, from SEO fixes to new pages such as careers.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const planetGloopCta = {
  title: "Running a",
  titleHighlight: "family attraction?",
  description:
    "We'll build pages that parents understand in seconds and book in a few taps.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/planet-gloop/cta-image.png",
  imageAlt: "The Planet Gloop website on a laptop",
  scrollBackLabel: "Scroll to back",
};

export const planetGloopMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  // Add the live site URL here.
  badgeHref: "#",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["tycoon", "asula"],
};

export const smokeyCarterHero = {
  titleHighlight: "Award-winning rubs,",
  title: "easy to shop.",
  description:
    "We designed and built the online shop for The Smokey Carter, a family-run maker of world-inspired BBQ rubs and sauces in Cheshire. Over 100 rubs, sauces and gift sets, all easy to browse and buy.",
  ctaLabel: "visit live site",
  ctaHref: "https://thesmokeycarter.com/",
  client: "The Smokey Carter, Cheshire",
  services: [
    "Brand-led shop design",
    "WooCommerce build",
    "Gift sets & bundles",
    "SEO & speed care",
  ],
  platform: "WordPress, WooCommerce, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "The Smokey Carter case study video",
};

export const smokeyCarterProblem = {
  title: "A big range that had to feel easy",
  description:
    "Howard and Samantha still make everything by hand in small batches. The range had grown to rubs, sauces, gift sets and even a spiced rum, so the shop had to show it all without overwhelming anyone.",
  problems: [
    "Over 100 products across rubs, sauces & gifts",
    "Awards that deserved to be seen up front",
    "Gift buyers who need a quick, clear route",
  ],
  image: "/images/work/smokey-carter/problem-devices.png",
  imageAlt: "The Smokey Carter homepage and about page",
};

export const smokeyCarterBrand = {
  title: "Designed from the",
  titleHighlight: "brand",
  description:
    "We built the shop around the brand: flame orange, warm cream and the bold, hand-drawn type from the Smokey Carter badge.",
  image: "/images/work/smokey-carter/brand-board.png",
  imageAlt:
    "The Smokey Carter design system: Cheap Potatoes typeface, and the Orange, Baja White and White colour palette",
  products: "/images/work/smokey-carter/brand-products.png",
  productsAlt: "The Smokey Carter sauces and rubs on a wooden board",
};

export const smokeyCarterPages = {
  title: "Every rub, sauce and gift,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/smokey-carter/page-1.png",
      imageAlt: "The Smokey Carter homepage",
      height: 526,
    },
    {
      id: "about",
      image: "/images/work/smokey-carter/page-2.png",
      imageAlt: "The Smokey Carter about page",
      height: 526,
    },
    {
      id: "shop",
      image: "/images/work/smokey-carter/page-3.png",
      imageAlt: "The Smokey Carter shop page",
      height: 527,
    },
    {
      id: "recipe",
      image: "/images/work/smokey-carter/page-4.png",
      imageAlt: "The Smokey Carter recipe page",
      height: 525,
    },
    {
      id: "blog",
      image: "/images/work/smokey-carter/page-5.png",
      imageAlt: "The Smokey Carter blog page",
      height: 527,
    },
  ],
};

export const smokeyCarterFeature = {
  title: "Awards Up front",
  quote:
    "Great Taste winners sit right under the hero, so new customers see straight away why these rubs are worth a try. Each badge links to its own product page.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, The Smokey Carter",
  image: "/images/work/smokey-carter/feature-scene.png",
  imageAlt: "The Smokey Carter homepage on a laptop",
};

export const smokeyCarterResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "awards",
      value: "16",
      label: "Great Taste Awards, shown from the first scroll",
    },
    {
      id: "delivery",
      value: "£35",
      label: "Free UK delivery line, on every page",
    },
    {
      id: "rating",
      value: "5★",
      label: "Google rating, with real reviews shown",
    },
  ],
  image: "/images/work/smokey-carter/results.png",
  imageAlt: "The Smokey Carter website on a desktop monitor",
  caption: "Handmade in small batches in Congleton, Cheshire, since 2013.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const smokeyCarterCta = {
  title: "Selling",
  titleHighlight: "food or drink online?",
  description:
    "We'll build a shop that shows off what makes your products good, and makes them easy to buy.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/smokey-carter/cta-image.png",
  imageAlt:
    "The Smokey Carter website on a laptop, next to a hot sauce and a steak",
  scrollBackLabel: "Scroll to back",
};

export const smokeyCarterMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://thesmokeycarter.com/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["planet-gloop", "tycoon"],
};

export const amnisHero = {
  titleHighlight: "Three divisions,",
  title: "one clear site.",
  description:
    "We designed and built the Amnis site so schools, care providers and businesses can request staff fast, and candidates can find the right division and send a CV in minutes.",
  ctaLabel: "visit live site",
  ctaHref: "https://amnis.co.uk/",
  client: "Amnis, recruitment for care, commercial and education",
  services: [
    "Website design & UX",
    "WordPress build",
    "Client & candidate journeys",
    "SEO setup",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Amnis Recruitment case study video",
};

export const amnisProblem = {
  title: "Care, commercial and education",
  description:
    "Amnis grew from an education agency in Manchester into three divisions and three offices. Clients and candidates needed to land in the right place first time, without wading through roles that aren't for them.",
  problems: [
    "Two audiences: people hiring and people looking for work",
    "Three divisions with very different roles",
    "Urgent vacancies where speed matters",
  ],
  image: "/images/work/amnis/problem-devices.png",
  imageAlt: "Amnis Recruitment homepage and about page",
};

export const amnisBrand = {
  title: "Designed from",
  titleHighlight: "the brand",
  description:
    "We built a design system in Figma around Amnis's people-first brand: confident colour, warm photography and plain-spoken copy.",
  image: "/images/work/amnis/brand-board.png",
  imageAlt:
    "Amnis design system: the Amnis logo, Outfit typeface, and the Purple, Yellow and White colour palette",
};

export const amnisPages = {
  title: "Every division,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/amnis/page-1.png",
      imageAlt: "Amnis Recruitment homepage",
      height: 527,
    },
    {
      id: "schools",
      image: "/images/work/amnis/page-2.png",
      imageAlt: "Amnis Recruitment schools page",
      height: 527,
    },
    {
      id: "schools-support",
      image: "/images/work/amnis/page-3.png",
      imageAlt: "Amnis Recruitment working with schools page",
      height: 528,
    },
    {
      id: "about",
      image: "/images/work/amnis/page-4.png",
      imageAlt: "Amnis Recruitment about page",
      height: 526,
    },
    {
      id: "divisions",
      image: "/images/work/amnis/page-5.png",
      imageAlt: "Amnis Recruitment care, commercial and education page",
      height: 528,
    },
  ],
};

export const amnisFeature = {
  title: "Request staff or send a CV",
  quote:
    "Both routes sit in the header on every page, so a school with a cover gap and a teacher looking for work each get there in one click.",
  name: "Sunny",
  role: "Owner, Amnis Recruitment",
  image: "/images/work/amnis/feature-scene.png",
  imageAlt: "Amnis Recruitment homepage on a laptop",
};

export const amnisResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "divisions",
      value: "3 divisions",
      label: "Care, Commercial and Education, each with its own page",
    },
    {
      id: "offices",
      value: "3 offices",
      label: "Manchester, Birmingham and London, one call away",
    },
    {
      id: "click",
      value: "1 click",
      label: "To request staff or send a CV",
    },
  ],
  image: "/images/work/amnis/results-laptop.png",
  imageAlt: "Amnis Recruitment homepage on a laptop",
  caption:
    "Built for a relationship-led recruiter working with clients since 2014.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const amnisCta = {
  title: "Running a",
  titleHighlight: "recruitment agency?",
  description:
    "We'll build a site that wins clients and candidates, without the job-board feel.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/amnis/cta-image.png",
  imageAlt: "Amnis Recruitment homepage on a tilted laptop",
  scrollBackLabel: "Scroll to back",
};

export const amnisMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://amnis.co.uk/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["smokey-carter", "planet-gloop"],
};

export const cadVisualsHero = {
  titleHighlight: "A CGI studio,",
  title: "now winning work online.",
  description:
    "We designed and built 3D CAD Visuals' WordPress site, so developers, architects and estate agents can see the work, pick the right package and get in touch. We still keep it fast and well ranked.",
  ctaLabel: "visit live site",
  ctaHref: "https://3dcadvisuals.co.uk/",
  client: "3D CAD Visuals, architectural CGI studio, UK",
  services: [
    "Website design & UX",
    "WordPress & Elementor build",
    "Portfolio & video pages",
    "Speed & SEO",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "3D CAD Visuals case study video",
};

export const cadVisualsProblem = {
  title: "Stunning work, three buyers",
  description:
    "The studio makes renders, flythroughs and 360° tours for developers, architects and estate agents. Each buyer wants something different, and the work had to sell the service without slowing the site down.",
  problems: [
    "Three audiences, each with different goals",
    "Heavy images and video that had to load fast",
    "Proof, like the Channel 4 feature, that had to be seen",
  ],
  image: "/images/work/3d-cad-visuals/problem-devices.png",
  imageAlt: "3D CAD Visuals homepage and about page",
};

export const cadVisualsBrand = {
  title: "Designed from the",
  titleHighlight: "brand",
  description:
    "We built a design system in Figma around the work: dark, gallery-style pages that let the CGIs and flythrough videos do the talking.",
  image: "/images/work/3d-cad-visuals/brand-board.png",
  imageAlt:
    "3D CAD Visuals design system: the 3D CAD Visuals logo, Cal Sans typeface, and the Dark Blue, Light Blue and White colour palette",
};

// The five page screenshots, as in the Figma design.
export const cadVisualsPages = {
  title: "Every service,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/3d-cad-visuals/page-1.png",
      imageAlt: "3D CAD Visuals homepage",
      height: 527,
    },
    {
      id: "about",
      image: "/images/work/3d-cad-visuals/page-2.png",
      imageAlt: "3D CAD Visuals about page",
      height: 527,
    },
    {
      id: "our-work",
      image: "/images/work/3d-cad-visuals/page-3.png",
      imageAlt: "3D CAD Visuals portfolio page",
      height: 528,
    },
    {
      id: "flythrough-videos",
      image: "/images/work/3d-cad-visuals/page-4.png",
      imageAlt: "3D CAD Visuals flythrough videos page",
      height: 526,
    },
    {
      id: "3d-visualisation",
      image: "/images/work/3d-cad-visuals/page-5.png",
      imageAlt: "3D CAD Visuals 3D visualisation services page",
      height: 528,
    },
  ],
};

export const cadVisualsFeature = {
  title: "A package for every buyer",
  quote:
    "Tailored CGI packages for architects, developers and estate agents, so each visitor finds what they need in one click.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, 3D CAD Visuals",
  image: "/images/work/3d-cad-visuals/feature-laptop.png",
  imageAlt: "The 3D CAD Visuals website on a laptop",
};

export const cadVisualsResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "projects",
      value: "1,000+",
      label: "Projects, now shown in the portfolio",
    },
    {
      id: "channel-4",
      value: "Channel 4",
      label: "TV feature put front and centre",
    },
    {
      id: "faster",
      value: "Faster",
      label: "Speed and SEO fixes after launch",
    },
  ],
  image: "/images/work/3d-cad-visuals/results-laptop.jpg",
  imageAlt: "The 3D CAD Visuals website on a laptop",
  caption:
    "We still look after the site, including speed and SEO improvements.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const cadVisualsCta = {
  title: "Selling something",
  titleHighlight: "visual?",
  description:
    "We'll build a site that shows the work at its best and still loads fast.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/3d-cad-visuals/cta-house.jpg",
  imageAlt: "The 3D CAD Visuals homepage on a laptop in front of a CGI house",
  scrollBackLabel: "Scroll to back",
};

export const cadVisualsMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://3dcadvisuals.co.uk/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["amnis", "smokey-carter"],
};

// Class to 5K case study (/work/class-to-5k). Copy is as in the Figma design,
// apart from the client line, the last two services and the CTA line, which
// were left over from another case study there.
export const classTo5kHero = {
  titleHighlight: "a 5K finish line.",
  title: "From the classroom to",
  description:
    "We redesigned and rebuilt the Class to 5K website for Coach Jules, a 10-week running challenge for primary schools. Schools get a simple plan they can run from day one, parents get the reassurance they need, and both can sign up and pay online without picking up the phone.",
  ctaLabel: "visit live site",
  ctaHref: "https://classto5k.co.uk/",
  client: "Class to 5K, running challenge for primary schools",
  services: [
    "Complete website redesign in Figma",
    "WordPress & Elementor development",
    "Sign-up & payment flow",
    "Welcome email design",
  ],
  platform: "WordPress, Elementor, Figma",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Class to 5K case study video",
};

export const classTo5kProblem = {
  title: "Two audiences, one finish line",
  description:
    "Teachers need to know it's simple to run. Parents need to know it's safe and fun. The site had to win both, then take payment without a phone call.",
  problems: [
    "Schools wanting a low-effort, structured plan",
    "Parents wanting reassurance, not a race",
    "A sign-up and payment flow that just works",
  ],
  image: "/images/work/class-to-5k/problem-devices.png",
  imageAlt: "Class to 5K homepage and about page",
};

export const classTo5kBrand = {
  title: "Designed from",
  titleHighlight: "the brand",
  description:
    "We built a bright, friendly design system in Figma for Class to 5K: bold colours, rounded shapes and real photos of children crossing the line.",
  image: "/images/work/class-to-5k/brand-board.png",
  imageAlt:
    "Class to 5K design system: the Class to 5K logo, Bangers typeface, and the Blue, Green and Yellow colour palette",
};

export const classTo5kPages = {
  title: "Every audience,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/class-to-5k/page-1.png",
      imageAlt: "Class to 5K homepage",
      height: 527,
    },
    {
      id: "about",
      image: "/images/work/class-to-5k/page-2.png",
      imageAlt: "Class to 5K about page",
      height: 527,
    },
    {
      id: "blog-post",
      image: "/images/work/class-to-5k/page-3.png",
      imageAlt: "Class to 5K blog post page",
      height: 528,
    },
    {
      id: "for-schools",
      image: "/images/work/class-to-5k/page-4.png",
      imageAlt: "Class to 5K for schools page",
      height: 526,
    },
    {
      id: "for-parents",
      image: "/images/work/class-to-5k/page-5.png",
      imageAlt: "Class to 5K for parents page",
      height: 528,
    },
  ],
};

export const classTo5kFeature = {
  title: "For schools. For parents.",
  quote:
    "Two clear paths from the homepage: schools see the 10-week plan and free teacher resources, parents see the optional plan on TrainingPeaks.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Class to 5K",
  image: "/images/work/class-to-5k/feature-laptop.png",
  imageAlt: "The Class to 5K homepage on a laptop",
};

export const classTo5kResults = {
  title: "What changed",
  titleHighlight: "after launch",
  stats: [
    {
      id: "weeks",
      value: "10 weeks",
      label: "A clear plan schools can run from day one",
    },
    {
      id: "online",
      value: "Online",
      label: "Sign-up and payment through one form",
    },
    {
      id: "welcome",
      value: "Welcome",
      label: "A branded welcome email after every purchase",
    },
  ],
  image: "/images/work/class-to-5k/results-laptop.png",
  imageAlt: "The Class to 5K website on a laptop",
  caption:
    "We also designed the welcome email that goes to every school after they sign up.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const classTo5kCta = {
  title: "Selling to",
  titleHighlight: "schools?",
  description:
    "We'll build a site that lets schools and parents sign up and pay online.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/class-to-5k/cta-laptop.png",
  imageAlt: "The Class to 5K homepage on a laptop on a classroom desk",
  scrollBackLabel: "Scroll to back",
};

export const classTo5kMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  badgeHref: "https://classto5k.co.uk/",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["3d-cad-visuals", "smokey-carter"],
};

export const driveUkHero = {
  titleHighlight: "Rochdale's driving school,",
  title: "built to be found.",
  description:
    "We redesigned and rebuilt Drive UK’s website from the ground up, then made sure learners could find it. Every area and lesson type has its own page, learners see a price in seconds, and local SEO and Meta Ads bring in new bookings across Rochdale and Oldham.",
  // Add the live site URL here.
  ctaHref: "#",
  client: "Drive UK Driving School, Rochdale",
  services: [
    "Complete website redesign & development",
    "Local SEO & area landing pages",
    "Meta Ads & conversion tracking",
  ],
  platform: "WordPress, Elementor, Meta Ads",
  // Add the video and poster here when they're ready; a grey placeholder shows until then.
  video: "",
  poster: "",
  videoTitle: "Drive UK case study video",
};

export const driveUkProblem = {
  title: "Lots of towns, lots of lessons",
  description:
    "Drive UK teaches across Rochdale, Oldham, Bury and beyond, from manual and automatic lessons to Fast Pass and instructor training. Learners needed to find their area, their lesson and a price, fast.",
  problems: [
    "Learners searching by town, test centre and lesson type",
    "Prices that change by start location",
    "Enquiries by phone, WhatsApp and forms",
  ],
  image: "/images/work/drive-uk/problem-devices.png",
  imageAlt: "Drive UK homepage and about page",
};

export const driveUkBrand = {
  title: "Designed from the",
  titleHighlight: "brand",
  description:
    "One look across everything Drive UK puts out: deep navy, a confident red and the car livery, from the website to social posts and ads.",
  image: "/images/work/drive-uk/brand-board.png",
  imageAlt:
    "Drive UK design system: Cal Sans typeface, and the Dark Blue, Red and White colour palette",
  car: "/images/work/drive-uk/brand-car.png",
  carAlt: "A Drive UK car in the new livery",
};

export const driveUkPages = {
  title: "Every area and lesson,",
  titleHighlight: "on its own page",
  pages: [
    {
      id: "home",
      image: "/images/work/drive-uk/page-1.png",
      imageAlt: "Drive UK homepage",
      height: 527,
    },
    {
      id: "about",
      image: "/images/work/drive-uk/page-2.png",
      imageAlt: "About Drive UK page",
      height: 527,
    },
    {
      id: "learn-to-drive",
      image: "/images/work/drive-uk/page-3.png",
      imageAlt: "Learn to drive page",
      height: 528,
    },
    {
      id: "become-an-instructor",
      image: "/images/work/drive-uk/page-4.png",
      imageAlt: "Become an instructor page",
      height: 526,
    },
    {
      id: "prices",
      image: "/images/work/drive-uk/page-5.png",
      imageAlt: "Lesson prices page",
      height: 528,
    },
  ],
};

export const driveUkFeature = {
  title: "A price in seconds",
  quote:
    "Learners pick their start location and lesson type and see a price straight away, with call, WhatsApp and call back options right beside it.",
  // Add the person's name here; only the role shows until then.
  name: "",
  role: "Owner, Drive UK",
  image: "/images/work/drive-uk/feature-laptop.png",
  imageAlt: "Drive UK homepage on a laptop",
};

export const driveUkResults = {
  title: "What changed after launch",
  stats: [
    {
      id: "reviews",
      value: "1,514",
      label: "Reviews, shown across the site",
    },
    {
      id: "enquiries",
      value: "3",
      label: "Ways to enquire: call, WhatsApp or call back",
    },
    {
      id: "prices",
      value: "£32",
      label: "Lesson prices clear from the first screen",
    },
  ],
  image: "/images/work/drive-uk/results-laptop.png",
  imageAlt: "Drive UK website on a laptop",
  caption:
    "Teaching learners across Rochdale, Oldham, Bury and Greater Manchester for 25+ years.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
};

export const driveUkCta = {
  title: "Running a",
  titleHighlight: "local service business?",
  description:
    "We'll handle the brand, the website and the ads, so the phone keeps ringing.",
  ctaLabel: "Book a 15-min call",
  ctaHref: BOOK_CALL_HREF,
  image: "/images/work/drive-uk/cta-image.png",
  imageAlt: "The Drive UK website on a laptop, on the bonnet of a red car",
  scrollBackLabel: "Scroll to back",
};

export const driveUkMoreWork = {
  title: "Explore More of",
  titleHighlight: "our work",
  badgeLabel: "Visit live site we make",
  // Add the live site URL here.
  badgeHref: "#",
  // Ids from workListingProjects; the cards reuse the Work page data.
  projectIds: ["class-to-5k", "smokey-carter"],
};

// Industries listing: one card per sector. The sector pages don't exist yet.
export const industriesSectors = [
  {
    id: "recruitment-staffing",
    icon: "/images/industries/team.svg",
    iconSize: { width: 54, height: 54 },
    title: "Recruitment & Staffing",
    description:
      "Sites that win clients and candidates, with jobs, CV upload and compliance up front.",
    recentWork: "Amnis Recruitment",
    href: "/industries/recruitment-staffing",
  },
  {
    id: "ecommerce-retail",
    icon: "/images/industries/basket.svg",
    iconSize: { width: 46, height: 54 },
    title: "Ecommerce & Retail",
    description:
      "Shopify and WooCommerce shops that turn browsers into buyers.",
    recentWork: "The Smokey Carter, Fultons",
    href: "/industries/ecommerce-retail",
  },
  {
    id: "trades-home-services",
    icon: "/images/industries/house.svg",
    iconSize: { width: 49, height: 50 },
    title: "Trades & Home Services",
    description: "Sites that get the phone ringing and quotes booked in.",
    recentWork: "Hug Boilers, PMB Landscapes",
    href: "/industries/trades-home-services",
  },
  {
    id: "health-wellbeing",
    icon: "/images/industries/heart.svg",
    iconSize: { width: 50, height: 45 },
    title: "Health & Wellbeing",
    description: "Calm, trustworthy sites that make booking easy.",
    recentWork: "The Infusion Room, Al-Madina Hijama",
    href: "/industries/health-wellbeing",
  },
  {
    id: "consultants-professional-services",
    icon: "/images/industries/chat.svg",
    iconSize: { width: 47, height: 48 },
    title: "Consultants & Professional Services",
    description: "Clear, compliant sites for firms that run on trust.",
    recentWork: "Clark Mortgages, Robert James",
    href: "/industries/consultants-professional-services",
  },
  {
    id: "tech-b2b",
    icon: "/images/industries/gear.svg",
    iconSize: { width: 48, height: 45 },
    title: "Tech & B2B",
    description: "Explain complex products simply and bring in better leads.",
    recentWork: "Asula, Teleqo Tech",
    href: "/industries/tech-b2b",
  },
  {
    id: "charities-non-profits",
    icon: "/images/industries/care.svg",
    iconSize: { width: 52, height: 45 },
    title: "Charities & Non-profits",
    description: "Accessible sites that grow sign-ups, donations and support.",
    recentWork: "Peter Jones Foundation, Crescent Radio",
    href: "/industries/charities-non-profits",
  },
  {
    id: "travel-hospitality",
    icon: "/images/industries/plane.svg",
    iconSize: { width: 61, height: 45 },
    title: "Travel & Hospitality",
    description: "More direct bookings and less reliance on booking sites.",
    recentWork: "Casa Botanica, Sunbox Campers",
    href: "/industries/travel-hospitality",
  },
  {
    id: "driving-schools",
    icon: "/images/industries/car.svg",
    iconSize: { width: 73, height: 55 },
    title: "Driving Schools",
    description: "Local pages and price checks that fill the diary.",
    recentWork: "Drive UK, Drivaz",
    href: "/industries/driving-schools",
  },
];

// Industries listing FAQs. The project, existing-site and support answers are
// the home page's.
export const industriesFaqs = [
  {
    id: "my-industry",
    question: "Have you worked in my industry before?",
    // Add the answer here; the question stays hidden until then.
    answer: "",
  },
  {
    id: "sector-work",
    question: "Can I see work from my sector?",
    // Add the answer here; the question stays hidden until then.
    answer: "",
  },
  {
    id: "regulated-sectors",
    question: "Do you understand rules in regulated sectors?",
    // Add the answer here; the question stays hidden until then.
    answer: "",
  },
  {
    id: "start",
    question: "How do you start a new project?",
    answer:
      "With a discovery session covering your goals, audience and competitors, which becomes the brief everything else works to.",
  },
  {
    id: "existing",
    question: "Can you improve an existing website?",
    answer:
      "Yes. We audit what you have, then improve it in place where that is the better value, and rebuild only where it is not.",
  },
  {
    id: "support",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Hosting, maintenance, SEO and optimisation continue after launch for as long as you need them.",
  },
  {
    id: "outside-uk",
    question: "Do you work with businesses outside the UK?",
    // Add the answer here; the question stays hidden until then.
    answer: "",
  },
];

// Services listing FAQs. The project, existing-site, support and location
// answers are reused from the home and web design FAQs.
export const servicesFaqs = [
  {
    id: "which-service",
    question: "Which service do I need?",
    // Placeholder: drafted copy, to be replaced.
    answer:
      "Tell us what you're trying to achieve and we'll recommend the mix that fits, even if that's less than you expected.",
  },
  {
    id: "combine",
    question: "Can I use more than one service?",
    // Placeholder: drafted copy, to be replaced.
    answer:
      "Yes. Most projects combine a few, like a new site with SEO and ongoing support, and one team looks after all of it.",
  },
  {
    id: "start",
    question: "How do you start a new project?",
    answer:
      "With a discovery session covering your goals, audience and competitors, which becomes the brief everything else works to.",
  },
  {
    id: "existing",
    question: "Can you improve an existing website?",
    answer:
      "Yes. We audit what you have, then improve it in place where that is the better value, and rebuild only where it is not.",
  },
  {
    id: "support",
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Hosting, maintenance, SEO and optimisation continue after launch for as long as you need them.",
  },
  {
    id: "location",
    question: "Do you work with businesses outside the UK?",
    answer:
      "Yes. We’re based in Manchester and work with clients across the UK, the US and Australia. Calls are on Zoom or Teams, and we plan around your time zone.",
  },
];
