// SEO titles and meta descriptions for every live page, keyed by path.
// Copied verbatim from "CP Website - SEO Meta Titles & Descriptions". Industry
// pages keep the site's own slugs, not the shorter ones in the document.
export const pageSeo = {
  // Main pages
  "/": {
    title: "Web Design & Growth Agency | CreativePixels",
    description:
      "Websites, shops and campaigns built to bring in enquiries. Web design, ecommerce, SEO, ads and branding from one team. Book a free website audit.",
  },
  "/testimonials": {
    title: "Client Testimonials & Reviews | CreativePixels",
    description:
      "What founders and marketing teams say about working with CreativePixels on websites, shops, SEO and ads. Read every client review.",
  },
  "/about": {
    title: "About Us: Manchester Web Design Agency | CreativePixels",
    description:
      "Led from Manchester and built by our own in-house team. Meet the people behind CreativePixels and see how we work with clients.",
  },
  "/contact": {
    title: "Contact Us: Book a 15-Minute Call | CreativePixels",
    description:
      "Tell us about your project. Call 0161 820 2667, email hello@cp.agency or book a free 15-minute call with our team.",
  },
  // Placeholder: /call is not in the SEO document yet; drafted until it is.
  "/call": {
    title: "Book a 15-Minute Call | CreativePixels",
    description:
      "Pick a time for a free 15-minute call with Hassan, our founder. Tell us about your website or project and get honest advice on the next step.",
  },
  "/website-review": {
    title: "Free Website Audit | CreativePixels",
    description:
      "Send us your URL. A senior team member reviews it for conversion, SEO, mobile and speed, then sends a short video of fixes in 3 working days.",
  },
  "/blog": {
    title: "Blog: Web Design, SEO & Marketing Tips | CreativePixels",
    description:
      "Practical advice on websites, ecommerce, SEO, ads and branding from the team that builds and grows them every day.",
  },
  "/404": {
    title: "Page Not Found | CreativePixels",
    description:
      "Sorry, we couldn’t find that page. Try our services, case studies or get in touch.",
  },

  // Service pages
  "/services": {
    title: "Web Design, SEO, Ads & Branding Services | CreativePixels",
    description:
      "Every service under one roof: web design, ecommerce, SEO, CRO, Google and Meta Ads, branding, UI/UX and AI automation. See what fits.",
  },
  "/services/website-design-development": {
    title: "Website Design & Development Agency | CreativePixels",
    description:
      "Custom websites designed in Figma and built to convert. Fast, easy for your team to edit and set up for SEO from day one. Get a fixed-price quote.",
  },
  "/services/ecommerce": {
    title: "Ecommerce Website Design Agency | CreativePixels",
    description:
      "Online shops built to sell, with clear product pages, a quicker checkout and fast loading on phones. Shopify and WooCommerce specialists.",
  },
  "/services/shopify": {
    title: "Shopify Website Design & Development | CreativePixels",
    description:
      "Shopify stores designed and built to sell. Custom themes, store migrations, apps and speed fixes from a Shopify Partner agency.",
  },
  "/services/woocommerce": {
    title: "WooCommerce Development Agency | CreativePixels",
    description:
      "WooCommerce shops that run smoothly on WordPress. Custom builds, payments, subscriptions, migrations and speed work for growing stores.",
  },
  "/services/wordpress": {
    title: "WordPress Website Design & Development | CreativePixels",
    description:
      "WordPress sites your team can edit without breaking anything. Custom design, fast builds, secure hosting and ongoing care plans.",
  },
  "/services/webflow": {
    title: "Webflow Design & Development Agency | CreativePixels",
    description:
      "Design-led Webflow sites that are easy to run. Custom builds, CMS setup and migrations, so your team can publish without a developer.",
  },
  "/services/custom-app-development": {
    title: "Custom Web App Development | CreativePixels",
    description:
      "Client portals, booking tools, dashboards and internal platforms built around how your business works. Scoped properly, built to last.",
  },
  "/services/seo": {
    title: "SEO Agency for Leads & Sales | CreativePixels",
    description:
      "SEO that targets the searches that turn into work. Technical fixes, content and local SEO, with monthly reports in plain English.",
  },
  "/services/cro": {
    title: "Conversion Rate Optimisation Agency | CreativePixels",
    description:
      "Turn more visits into enquiries and sales. We find where people drop off, test fixes and show you what changed. Start with a free audit.",
  },
  "/services/google-ads": {
    title: "Google Ads Management Agency | CreativePixels",
    description:
      "Google Ads campaigns that pay their way. Search, Shopping and Performance Max, with landing pages and tracking set up properly.",
  },
  "/services/meta-ads": {
    title: "Meta Ads Agency: Facebook & Instagram | CreativePixels",
    description:
      "Facebook and Instagram ad campaigns with creative, targeting and tracking handled for you, plus clear monthly reports on cost per lead.",
  },
  "/services/paid-media": {
    title: "Paid Media & PPC Management | CreativePixels",
    description:
      "One team managing your ad spend across Google, Meta and other channels, so your budget goes where it brings the best return.",
  },
  "/services/growth-support": {
    title: "Website Care & Growth Support Plans | CreativePixels",
    description:
      "Monthly support after launch: updates, fixes, speed, security and small improvements that keep your website bringing in work.",
  },
  "/services/branding": {
    title: "Branding & Logo Design Agency | CreativePixels",
    description:
      "Logos, brand identities and full brand systems that look right everywhere, from your website to social posts and signage.",
  },
  "/services/ui-ux-design": {
    title: "UI/UX Design Agency | CreativePixels",
    description:
      "Interfaces people find easy to use. User journeys, wireframes and Figma designs for websites, web apps and platforms.",
  },
  "/services/print-events": {
    title: "Print, Signage & Event Design | CreativePixels",
    description:
      "Brochures, signage, exhibition stands and event pieces designed to match your brand and printed to a high standard.",
  },
  "/services/ai-automation": {
    title: "AI & Automation Services for Business | CreativePixels",
    description:
      "Automate the repetitive work. AI agents, workflow automation and integrations that connect your website, CRM and everyday tools.",
  },

  // Industry pages
  "/industries": {
    title: "Industries We Work With | CreativePixels",
    description:
      "Websites, shops and campaigns built for recruiters, retailers, trades, clinics, consultants, charities and more. See work from your sector.",
  },
  "/industries/recruitment-staffing": {
    title: "Recruitment Website Design | CreativePixels",
    description:
      "Recruitment websites with job search, quick CV upload, request staff forms and ATS links. Built for agencies with more than one division or office.",
  },
  "/industries/ecommerce-retail": {
    title: "Ecommerce Website Design for Retail | CreativePixels",
    description:
      "Shopify and WooCommerce shops built to sell: clear product pages, a quicker checkout and fast loading on phones. See our retail work.",
  },
  "/industries/trades-home-services": {
    title: "Websites for Trades & Home Services | CreativePixels",
    description:
      "Websites for installers, builders and home services that get the phone ringing: quote forms, service area pages, reviews and local SEO.",
  },
  "/industries/health-wellbeing": {
    title: "Clinic & Wellbeing Website Design | CreativePixels",
    description:
      "Websites for clinics, therapists and wellbeing brands: clear treatment pages, honest prices and online booking that works on any phone.",
  },
  "/industries/consultants-professional-services": {
    title: "Websites for Consultants & Firms | CreativePixels",
    description:
      "Websites for consultants, advisers, brokers and solicitors: clear services, compliant wording and enquiries that go straight into your CRM.",
  },
  "/industries/tech-b2b": {
    title: "B2B & Tech Website Design | CreativePixels",
    description:
      "Websites for software, engineering and B2B firms that explain complex products simply and turn visitors into qualified demo requests.",
  },
  "/industries/charities-non-profits": {
    title: "Charity Website Design | CreativePixels",
    description:
      "Accessible websites for charities and foundations that make it easy to sign up, donate, volunteer and register, on any device.",
  },
  "/industries/travel-hospitality": {
    title: "Hotel, Villa & Travel Website Design | CreativePixels",
    description:
      "Websites for villas, hotels, venues and travel brands that win more direct bookings and rely less on booking sites. See our work.",
  },
  "/industries/driving-schools": {
    title: "Driving School Website Design | CreativePixels",
    description:
      "Websites for driving schools that fill the diary: instant price checks, a page for every area and test centre, and call or WhatsApp in one tap.",
  },

  // Case studies
  "/work": {
    title: "Our Work: Website & Branding Case Studies | CreativePixels",
    description:
      "100+ projects for brands in ecommerce, travel, recruitment, trades, health and tech. See the problems we solved and what we built.",
  },
  "/work/casa-botanica": {
    title: "Casa Botanica: Villa Booking Website | CreativePixels",
    description:
      "How we built a boutique villa brand its own booking system, so guests book direct. Every villa, amenity and experience on its own page.",
  },
  "/work/teleqo-tech": {
    title: "Teleqo Tech: LiDAR Company Website | CreativePixels",
    description:
      "How we made a mobile mapping and LiDAR company’s services easy to understand, and the SEO work that helps buyers find them.",
  },
  "/work/sunbox": {
    title: "Sunbox Campers: Campervan Website | CreativePixels",
    description:
      "A website for Sunbox Campers, a campervan converter, with every enquiry tracked in HubSpot. See the design and the build.",
  },
  // Placeholder: not in the SEO doc yet, drafted until the real copy arrives.
  "/work/asula": {
    title: "Asula Geospatial: Rebrand Website | CreativePixels",
    description:
      "How we launched New Compass’s new name, Asula Geospatial, with a WordPress site for its cloud LiDAR products and a clear route to book a demo.",
  },
  "/work/tycoon": {
    title: "Tycoon: Schools Competition Website | CreativePixels",
    description:
      "How we redesigned and rebuilt tycoon.com for the Peter Jones Foundation’s free enterprise competition, with clear routes for students, teachers and trusts.",
  },
  "/work/planet-gloop": {
    title: "Planet Gloop: Slime Lab Booking Page | CreativePixels",
    description:
      "How we designed and built the Planet Gloop page for Little Astronauts in Hull, with clear prices, session types and a party booking route for parents.",
  },
  "/work/smokey-carter": {
    title: "The Smokey Carter: BBQ Rubs Online Shop | CreativePixels",
    description:
      "How we designed and built The Smokey Carter’s WooCommerce shop for award-winning BBQ rubs, sauces and gift sets, with the awards shown up front.",
  },
  "/work/amnis": {
    title: "Amnis Recruitment: Recruitment Agency Website | CreativePixels",
    description:
      "How we designed and built the Amnis Recruitment site so clients can request staff fast and candidates find the right division and send a CV in minutes.",
  },
  "/work/3d-cad-visuals": {
    title: "3D CAD Visuals: CGI Studio Website | CreativePixels",
    description:
      "How we designed and built the 3D CAD Visuals WordPress site so developers, architects and estate agents can see the work, pick a package and get in touch.",
  },
  "/work/class-to-5k": {
    title: "Class to 5K: School Running Challenge Website | CreativePixels",
    description:
      "How we designed and built the Class to 5K site so schools and parents each get a clear route, then sign up and pay online in one form.",
  },
  "/work/drive-uk": {
    title: "Drive UK: Driving School Website & Brand | CreativePixels",
    description:
      "How we built Drive UK's brand, website and marketing, with a page for every area and lesson type and lesson prices learners can see in seconds.",
  },
  "/work/ivy-duke": {
    title: "Ivy & Duke: Dog Bed Shop Website | CreativePixels",
    description:
      "How we designed and built Ivy & Duke’s WooCommerce shop for luxury dog beds, from product pages and reviews through to a smoother checkout.",
  },
  // Legal hub and documents: titles and descriptions from the live site.
  "/legal": {
    title: "Website Legal Policies | Terms, Privacy & Compliance Hub",
    description:
      "Website legal policies, privacy terms, cookies & compliance resources in one place for full transparency. View key documents with confidence at CreativePixels.",
  },
  "/legal/nda-template": {
    title: "NDA Template | Clear Confidentiality Terms for Client Work",
    description:
      "NDA template covering confidentiality, IP, disclosure & portfolio use for secure collaboration. Request changes & align with your legal team via CreativePixels.",
  },
  "/legal/support-and-maintenance-schedule": {
    title: "Support & Maintenance Schedule | Clear SLAs, Scope & Limits",
    description:
      "Support & maintenance schedule covering scope, SLAs, peak periods & hosting limits for reliable performance. Book a free call for a tailored plan today.",
  },
  "/legal/terms-of-service": {
    title: "Terms of Service | Clear Commercial Terms for UK Clients",
    description:
      "Terms of service covering scope, fees, IP, hosting & liability for clear agreements. Get clarity before signing—book a free 15-minute consultation today.",
  },
  "/legal/cookies-policy": {
    title: "Website Cookies Policy | Tracking, Consent & Usage Guide",
    description:
      "Discover cookies policy explaining tracking tools, consent & data usage for full transparency. Learn how your data is handled at CreativePixels online today.",
  },
  "/legal/data-processing-agreement": {
    title: "Data Processing Agreement | UK GDPR Terms for Client Work",
    description:
      "Data processing agreement covering UK GDPR roles, security, sub-processors & breach handling for compliance clarity. Book a free call with CreativePixels.",
  },
  "/legal/paid-ads-schedule": {
    title: "Paid Ads Schedule",
    description:
      "This Schedule applies only where paid advertising services are included in an agreed Proposal",
  },
  "/legal/privacy-policy": {
    title: "Website Privacy Policy | Data Use & Rights Explained Clearly",
    description:
      "Website privacy policy explaining data collection, usage, user rights & cookie tracking for transparency. Read with confidence at CreativePixels online.",
  },
};
