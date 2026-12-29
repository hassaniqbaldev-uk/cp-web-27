import { socialLinks } from "@/config/common";
import { industriesMenu, servicesMenu } from "@/config/navigation";
import { pageSeo } from "@/config/seo";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./site";

// Structured data, rendered as <script type="application/ld+json"> as the
// Next.js JSON-LD guide recommends. "<" is escaped so content can't break out
// of the script tag. Only mark up what the page actually shows.
export const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

const CONTEXT = "https://schema.org";
const ORG_ID = `${SITE_URL}/#organization`;

// One English site for the UK, US and Australia.
const AREA_SERVED = ["United Kingdom", "United States", "Australia"];

const serviceNames = Object.fromEntries(
  servicesMenu.categories
    .flatMap(({ items }) => items)
    .map(({ href, label }) => [href, label]),
);

const industryNames = Object.fromEntries(
  industriesMenu.categories.map(({ href, title }) => [href, title]),
);

const breadcrumb = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map(
    ({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    }),
  ),
});

const service = (path, name) => ({
  "@type": "Service",
  name,
  serviceType: name,
  description: pageSeo[path].description,
  url: absoluteUrl(path),
  provider: { "@id": ORG_ID },
  areaServed: AREA_SERVED,
});

const graph = (...nodes) => ({ "@context": CONTEXT, "@graph": nodes });

// Every page, from the root layout.
export const siteSchema = () =>
  graph(
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/images/common/cp-logo.png"),
      email: "hello@cp.agency",
      telephone: "+44 161 820 2667",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bartle House, Oxford Court",
        addressLocality: "Manchester",
        postalCode: "M2 3WQ",
        addressCountry: "GB",
      },
      sameAs: socialLinks.map(({ href }) => href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-GB",
      publisher: { "@id": ORG_ID },
    },
  );

// /services and each /services/<slug> page.
export const servicePageSchema = (path) => {
  const trail = [{ name: "Services", path: "/services" }];

  if (path === "/services") return graph(breadcrumb(trail));

  const name = serviceNames[path];

  return graph(service(path, name), breadcrumb([...trail, { name, path }]));
};

// Each /industries/<slug> page. Its FAQPage comes from the Faqs section.
export const industryPageSchema = (path) => {
  const name = industryNames[path];

  return graph(
    service(path, `${name} website design`),
    breadcrumb([
      { name: "Industries", path: "/industries" },
      { name, path },
    ]),
  );
};

// Each /work/<slug> case study. The client name is the part of the SEO title
// before the colon, e.g. "Casa Botanica".
export const caseStudySchema = (path) => {
  const { title, description } = pageSeo[path];
  const name = title.split(":")[0];

  return graph(
    {
      "@type": "CreativeWork",
      name: title.replace(/ \| CreativePixels$/, ""),
      description,
      url: absoluteUrl(path),
      creator: { "@id": ORG_ID },
      inLanguage: "en-GB",
    },
    breadcrumb([
      { name: "Work", path: "/work" },
      { name, path },
    ]),
  );
};

// Each blog post.
export const blogPostingSchema = (post) => {
  const path = `/blog/${post.slug}`;

  return graph(
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(path),
      mainEntityOfPage: absoluteUrl(path),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      ...(post.image && { image: post.image }),
      author: post.author
        ? { "@type": "Person", name: post.author }
        : { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en-GB",
    },
    breadcrumb([
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
  );
};

// The FAQ section, using the exact questions and answers it shows.
export const faqPageSchema = (items) => ({
  "@context": CONTEXT,
  "@type": "FAQPage",
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
