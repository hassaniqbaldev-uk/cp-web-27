// Legal hub (/legal) and its documents (/legal/<slug>). Copy taken word for
// word from the live site (creativepixels.agency/legal).
//
// Each document's `sections` hold a heading (optional for the intro) and
// `content`: a paragraph is a string, or an array of strings and
// { text, href } links / { text, bold } runs; { list: [...] } is a bullet list
// whose items take the same forms.

export const legalHero = {
  titleHighlight: "Legal &",
  title: "Compliance Hub",
  subtitle:
    "Transparency and trust are at the heart of everything we do. Access all our policies, agreements, and legal resources in one place.",
};

export const legalGroups = [
  {
    id: "client",
    title: "Client Resources",
    // Two lines on desktop, split where shown.
    description: [
      "These documents apply when working with",
      "CreativePixels as a client, agency, or partner.",
    ],
  },
  {
    id: "policies",
    title: "Our Policies",
    description: [
      "These policies explain how we operate, how we",
      "protect data, and how our website should be used.",
    ],
  },
];

export const legalDocuments = [
  {
    slug: "nda-template",
    title: "NDA Template",
    description:
      "A mutual non-disclosure agreement used where confidential information is shared, including agency, white-label, and sensitive projects.",
    group: "client",
    icon: "/images/common/stat-icons/lock.svg",
    updated: "09/02/2026",
    sections: [
      {
        content: [
          "This Agreement is made between:",
          "CP Agency Ltd",
          "Bartle House, Oxford Court",
          "Manchester, M2 3WQ",
          "United Kingdom",
          '("CP")',
          "and",
          "[Client / Agency Legal Name]",
          "[Registered address]",
          '("the Other Party")',
          'Together, the "Parties".',
        ],
      },
      {
        title: "1. Purpose",
        content: [
          'The Parties wish to exchange confidential information for the purpose of discussing, evaluating, or delivering services, projects, or business opportunities (the "Purpose").',
        ],
      },
      {
        title: "2. Confidential Information",
        content: [
          "2.1 Definition",
          '"Confidential Information" means any information disclosed by either Party to the other, whether orally, visually, or in writing, that is confidential by nature or marked as confidential, including but not limited to:',
          {
            list: [
              "Business plans, ideas, strategies, or concepts",
              "Technical information, code, designs, systems, or processes",
              "Client, customer, or supplier information",
              "Commercial terms, pricing, or internal practices",
            ],
          },
          "2.2 Exclusions",
          "Confidential Information does not include information that:",
          {
            list: [
              "is or becomes publicly available other than through a breach of this Agreement;",
              "was lawfully known to the receiving Party before disclosure;",
              "is independently developed without use of the Confidential Information; or",
              "is required to be disclosed by law or a competent authority.",
            ],
          },
          "2.3 Skills, Knowledge and Know-How",
          "Nothing in this Agreement shall restrict either Party from using general skills, experience, knowledge, or know-how gained during discussions or performance of the Purpose, provided that such use does not involve the disclosure or misuse of the other Party's Confidential Information.",
          "For the avoidance of doubt, general skills, experience, and know-how are not considered Confidential Information and cannot be protected under this Agreement.",
        ],
      },
      {
        title: "3. Confidentiality Obligations",
        content: [
          "Each Party agrees to:",
          {
            list: [
              "Keep Confidential Information confidential",
              "Use it solely for the Purpose",
              "Not disclose it to any third party except as permitted under this Agreement",
              "Take reasonable steps to protect it from unauthorised access or disclosure",
            ],
          },
        ],
      },
      {
        title: "4. Permitted Internal Disclosure",
        content: [
          "CP may disclose Confidential Information on a need-to-know basis to:",
          {
            list: [
              "Its employees",
              "Group companies",
              "Trusted delivery partners or subcontractors",
            ],
          },
          "…provided such parties are subject to appropriate confidentiality obligations.",
        ],
      },
      {
        title: "5. Portfolio and Reference Use",
        content: [
          "5.1 Agency and White-Label Work",
          "Where the Other Party is an agency, reseller, white-label partner, or is reasonably understood to be offering similar services to CP, CP will not publicly publish or attribute the work on its website, marketing materials, or public portfolios, unless expressly agreed otherwise in writing.",
          "In such cases, CP may reference the work privately and without public attribution, including in pitches, proposals, or capability discussions, and may describe the work in general or anonymised terms, including where delivered via or on behalf of another agency.",
          "5.2 Non-Agency Client Work",
          "For clients who are not agencies or acting in a white-label capacity, CP may publicly reference completed work, including naming the client and displaying non-confidential deliverables, in line with its Terms of Service, unless the client expressly requests otherwise in writing.",
          "5.3 Client-Requested Restrictions",
          "Where the Other Party expressly requests that their work not be referenced publicly, CP will comply with such request and, where reasonably practicable, remove existing public references.",
          "Unless expressly prohibited in writing, such restriction does not prevent CP from referencing the work privately, without public attribution, for legitimate business purposes.",
        ],
      },
      {
        title: "6. Intellectual Property",
        content: [
          "Nothing in this Agreement grants either Party any licence, interest, or rights in respect of the other Party's intellectual property, except as strictly necessary for the Purpose.",
        ],
      },
      {
        title: "7. Return or Destruction of Information",
        content: [
          "Upon written request, each Party shall take reasonable steps to return or destroy Confidential Information, subject to lawful retention requirements, backups, and record-keeping obligations.",
        ],
      },
      {
        title: "8. Duration",
        content: [
          "This Agreement applies from the date of signature.",
          "Confidentiality obligations shall continue for three (3) years from the date of disclosure of the relevant Confidential Information.",
        ],
      },
      {
        title: "9. Relationship to Other Agreements",
        content: [
          "This Agreement does not override or replace:",
          {
            list: [
              "CP's Terms of Service",
              "Any Proposal, Statement of Work, or written agreement between the Parties",
            ],
          },
          "In the event of conflict, the Terms of Service shall prevail unless expressly stated otherwise.",
        ],
      },
      {
        title: "10. Governing Law and Jurisdiction",
        content: [
          "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales shall have exclusive jurisdiction.",
        ],
      },
      {
        title: "Signatures",
        content: [
          [
            {
              text: "For CP Agency Ltd",
              bold: true,
            },
          ],
          "Name: _______________________",
          "Title: _______________________",
          "Date: _______________________",
          "Signature: _______________________",
          [
            {
              text: "For [Client / Agency Legal Name]",
              bold: true,
            },
          ],
          "Name: _______________________",
          "Title: _______________________",
          "Date: _______________________",
          "Signature: _______________________",
        ],
      },
      {
        title: "Need a Custom NDA?",
        content: [
          "We can work with your legal team to accommodate specific requirements or use your company's standard NDA.",
          [
            {
              text: "Contact us",
              href: "/contact",
            },
          ],
        ],
      },
    ],
  },
  {
    slug: "support-and-maintenance-schedule",
    title: "Support & Maintenance Schedule",
    description:
      "What’s included in ongoing support and maintenance, how requests are handled, response times, and what falls outside standard support.",
    group: "client",
    icon: "/images/common/stat-icons/gear.svg",
    updated: null,
    sections: [
      {
        content: [
          [
            {
              text: "CP Agency Ltd",
              bold: true,
            },
          ],
          'This Support & Maintenance Schedule ("Schedule") forms part of the Terms of Service between CP Agency Ltd ("CP", "we", "us", "our") and the Client.',
          "This Schedule applies only where support or maintenance services are included in an agreed Proposal.",
          "Where there is any conflict:",
          {
            list: [
              "The Proposal or any project-specific agreement takes precedence for scope, deliverables, and timelines",
              "The Terms of Service govern all other matters",
              "This Schedule applies unless expressly overridden in writing",
              "Review and respond to requests for feedback within reasonable timeframes",
              "Ensure that any content or materials you supply are lawful and accurate",
            ],
          },
        ],
      },
      {
        title: "1. Purpose of Support & Maintenance",
        content: [
          "Our support and maintenance services are designed to:",
          {
            list: [
              "Keep supported websites, platforms, or applications operating reliably",
              "Address issues, bugs, and reasonable day-to-day requests",
              "Provide technical assistance within the agreed scope",
            ],
          },
          "Support is intended to maintain existing systems, not to replace ongoing development, redesign, or feature expansion unless expressly agreed.",
        ],
      },
      {
        title: "2. Platforms Covered",
        content: [
          "Support and maintenance may apply to, but are not limited to:",
          {
            list: [
              "WordPress websites",
              "Shopify stores",
              "Webflow sites",
              "Custom-built websites or applications",
            ],
          },
          "The specific platform(s) covered are defined in the Proposal.",
        ],
      },
      {
        title: "3. What Support Typically Includes",
        content: [
          "Unless otherwise stated in the Proposal, support and maintenance may include:",
          {
            list: [
              "Monitoring for availability and critical errors (where applicable)",
              "Platform, theme, plugin, or app updates where supported",
              "Security updates and basic hardening",
              "Bug fixes relating to existing functionality",
              "Reasonable configuration or content adjustments",
              "Hosting support and liaison where hosting is provided or managed by CP",
              "Technical advice relating to the supported platform or stack",
            ],
          },
          "All support is provided on a reasonable endeavours basis.",
        ],
      },
      {
        title: "4. What Support Does Not Include",
        content: [
          "Unless expressly agreed otherwise, support does not include:",
          {
            list: [
              "New features, functionality, or integrations",
              "New page builds, templates, layouts, or design work",
              "Redesigns or visual changes",
              "Performance optimisation beyond agreed scope",
              "Major refactoring or replatforming",
              "Recovery from unauthorised changes made by third parties",
              "Fixes arising from unsupported plugins, themes, apps, or custom code",
              "Issues caused by third-party services, platforms, or infrastructure",
              "Content creation, copywriting, SEO strategy, or marketing services",
              "Training beyond brief explanations directly related to support tasks",
            ],
          },
          "Where work falls outside scope, we will discuss options and pricing before proceeding.",
        ],
      },
      {
        title: "5. Proposals and Project Work May Override This Schedule",
        content: [
          "From time to time, we may agree to deliver:",
          {
            list: [
              "New pages, templates, or designs",
              "Enhancements or changes outside standard support",
              "Project-based, campaign-specific, or one-off work",
            ],
          },
          "Where this occurs, the relevant Proposal or project agreement overrides this Schedule for the agreed scope and duration. This Schedule continues to apply to all other support activity.",
        ],
      },
      {
        title: "6. Service Levels & Response Times (SLAs)",
        content: [
          "Response times relate to acknowledgement and initial assessment, not guaranteed resolution.",
          "Unless otherwise agreed, the following targets apply during business hours:",
          {
            list: ["Critical issue"],
          },
          "(Website unavailable, checkout failure, confirmed security incident)",
          "Response within 4 business hours",
          {
            list: ["High priority issue"],
          },
          "(Major functionality impaired)",
          "Response within 1 business day",
          {
            list: ["Standard request"],
          },
          "(Minor issues or general support)",
          "Response within 2 business days",
          "Resolution times depend on complexity, Client input, and third-party dependencies.",
        ],
      },
      {
        title: "7. Peak Periods",
        content: [
          "Certain periods experience increased demand, including:",
          {
            list: [
              "Black Friday and Cyber Monday",
              "Christmas and New Year",
              "UK public holidays",
              "Other pre-notified peak periods",
            ],
          },
          "During peak periods:",
          {
            list: [
              "Non-critical requests may take longer to respond to",
              "Critical issues will continue to be prioritised",
              "Planned changes are encouraged outside peak periods where possible",
            ],
          },
        ],
      },
      {
        title: "8. Hosting Support, Backups, and Infrastructure",
        content: [
          "Where hosting is provided or managed by CP:",
          {
            list: [
              "We manage and support the hosting environment within the agreed scope",
              "The underlying infrastructure is operated by third-party providers under their own terms and service levels",
              "No hosting provider can guarantee uninterrupted availability, performance, or security",
            ],
          },
          "Where backups are in place as part of hosting or maintenance services, they are provided on a best-efforts basis only. No backup or restore process can be guaranteed, and we recommend that Clients maintain their own independent backups of critical data.",
          "Where hosting or infrastructure issues arise, we will use reasonable efforts to investigate, mitigate, and liaise with the relevant provider.",
          "Support SLAs do not apply to outages or failures caused by:",
          {
            list: [
              "Third-party hosting or infrastructure providers",
              "Network failures or external service disruptions",
              "Force majeure events",
              "Factors outside our reasonable control",
            ],
          },
        ],
      },
      {
        title: "9. Security Responsibilities",
        content: [
          "We take reasonable steps to maintain security in line with industry practices and the agreed scope of services.",
          "However, no website, platform, or system can be guaranteed to be completely secure. Security threats, vulnerabilities, and attacks may occur despite appropriate precautions, and we do not warrant that security incidents will never arise.",
        ],
      },
      {
        title: "10. Third-Party Services and Client Licences",
        content: [
          "Websites and platforms commonly rely on third-party services, including:",
          {
            list: [
              "Plugins, apps, or extensions",
              "Payment gateways",
              "Email, analytics, or marketing platforms",
              "APIs and integrations",
            ],
          },
          "Where services rely on Client-held licences, subscriptions, or accounts, the Client is responsible for maintaining these in an active and valid state. Issues arising from expired, inactive, or misconfigured licences may fall outside the scope of support and may require additional chargeable work.",
          "We are not responsible for the availability, performance, security, or continued operation of third-party services.",
        ],
      },
      {
        title: "11. Access and Third-Party Changes",
        content: [
          "Support assumes that:",
          {
            list: [
              "We retain appropriate access to the supported systems",
              "Changes are not made by unauthorised third parties",
            ],
          },
          "Issues caused by Client-side changes, access restrictions, or third-party modifications may require additional chargeable work.",
        ],
      },
      {
        title: "12. Fair Use (Retainers)",
        content: [
          "Where support is provided on a retainer basis:",
          {
            list: [
              "Support time must be used reasonably and in good faith",
              "Excessive, repeated, or disproportionate requests may be reviewed",
              "Where usage consistently exceeds expectations, we may propose adjustments or alternative arrangements",
            ],
          },
          "This ensures fair service across all clients.",
        ],
      },
      {
        title: "13. Suspension of Support",
        content: [
          "We may suspend support services where:",
          {
            list: [
              "Invoices remain unpaid",
              "Required access is unavailable",
              "Continued support would be unlawful, unsafe, or impractical",
            ],
          },
          "Suspension does not waive payment obligations under the Proposal or Terms of Service.",
        ],
      },
      {
        title: "14. Client Cooperation",
        content: [
          "Effective support relies on timely cooperation.",
          "Delays caused by missing information, delayed approvals, or unclear instructions may impact response or resolution times.",
        ],
      },
      {
        title: "15. Communication Channels",
        content: [
          "To ensure requests are properly tracked and prioritised, support requests and instructions must be submitted via approved channels:",
          {
            list: [
              "Email",
              "Slack (where a shared workspace is in place)",
              "Approved project or ticketing systems",
            ],
          },
          "Requests sent via SMS, WhatsApp, social media, or other instant messaging platforms are not treated as valid support requests.",
          "Phone calls or meetings may be used for discussion, but instructions and approvals must be confirmed in writing via an approved channel.",
        ],
      },
      {
        title: "16. Updates to This Schedule",
        content: [
          "This Schedule may be updated from time to time. The version referenced in the applicable Proposal will apply unless otherwise agreed.",
        ],
      },
      {
        title: "17. Relationship to the Terms of Service",
        content: [
          "This Schedule forms part of and is governed by the Terms of Service.",
          "We reserve the right to charge interest on overdue amounts in accordance with the Late Payment of Commercial Debts (Interest) Act 1998, together with reasonable recovery costs, where applicable.",
          "Suspension of services due to non-payment does not constitute termination of the agreement, and fees will continue to accrue in accordance with the agreed Proposal unless otherwise agreed in writing.",
          "In the event of any conflict, the Terms of Service prevail unless expressly overridden in writing.",
        ],
      },
      {
        title: "Need to Discuss Support?",
        content: [
          "Get in touch to discuss a support and maintenance plan tailored to your needs.",
          [
            {
              text: "Contact us",
              href: "/contact",
            },
          ],
        ],
      },
    ],
  },
  {
    slug: "terms-of-service",
    title: "Terms of Service",
    description:
      "The core agreement covering how we work with clients, including services, payments, intellectual property, hosting, third-party tools, and responsibilities.",
    group: "client",
    icon: "/images/common/stat-icons/document.svg",
    updated: null,
    sections: [
      {
        content: [
          'These Terms of Service ("Terms") apply to all services provided by:',
          'CP Agency Ltd, a company incorporated in England and Wales, trading as Hassan Iqbal, CreativePixels, Creative Hosting, Monthly Design, and other associated trading names ("CP", "we", "us", "our").',
          'By accepting a Proposal, instructing us to proceed, or using our services, you ("the Client", "you", "your") agree to these Terms.',
        ],
      },
      {
        title: "1. How These Terms Work",
        content: [
          "These Terms set out the general legal framework for our services.",
          "They operate alongside:",
          {
            list: [
              "One or more written Proposals",
              "Any agreed schedules or appendices (such as support or maintenance terms)",
              "A Data Processing Agreement, where personal data is processed",
            ],
          },
          "If there is any conflict:",
          {
            list: [
              "The Proposal takes priority only for scope, deliverables, timelines, and pricing",
              "These Terms govern all other matters",
            ],
          },
        ],
      },
      {
        title: "2. Scope of Services",
        content: [
          "We will provide the services described in the applicable Proposal.",
          "Any work not expressly included in scope is outside scope. If additional work is requested, we will discuss and agree any impact on cost or timelines before proceeding.",
        ],
      },
      {
        title: "3. Our Relationship",
        content: [
          "We provide services as an independent contractor.",
          "Nothing in these Terms creates a partnership, joint venture, employment relationship, or agency relationship between the parties.",
        ],
      },
      {
        title: "4. How We Deliver Services",
        content: [
          "Services may be delivered by:",
          {
            list: [
              "Our employed team",
              "Group companies or subsidiaries wholly owned by us",
              "Trusted specialist partners or suppliers where appropriate",
            ],
          },
          "We remain responsible for the delivery of the services under these Terms.",
        ],
      },
      {
        title: "5. Client Responsibilities",
        content: [
          "To allow us to deliver services effectively, you agree to:",
          {
            list: [
              "Provide accurate information, materials, and access when reasonably required",
              "Appoint a primary point of contact with authority to provide instructions and approvals",
              "Review and respond to requests for feedback within reasonable timeframes",
              "Ensure that any content or materials you supply are lawful and accurate",
            ],
          },
          "Delays caused by missing information, late feedback, or conflicting instructions may require timelines to be adjusted.",
        ],
      },
      {
        title: "6. Timelines and Scheduling",
        content: [
          "Any timelines provided are estimates unless expressly agreed otherwise in writing.",
          "We manage work across multiple clients and will schedule work reasonably and in good faith. Time is not of the essence unless explicitly stated.",
        ],
      },
      {
        title: "7. Changes to Scope",
        content: [
          "If you request changes or additions to the agreed scope, we will discuss the implications on cost and delivery before proceeding.",
          "We are not obliged to undertake additional work until revised terms are agreed in writing.",
        ],
      },
      {
        title: "8. Fees and Payment",
        content: [
          "Fees and payment terms are set out in the applicable Proposal.",
          "Unless otherwise stated:",
          {
            list: [
              "Invoices are payable on receipt",
              "Fees are exclusive of VAT",
            ],
          },
          "If an invoice remains unpaid for more than 14 days after the due date, we may suspend services, access, hosting support, or delivery of work until payment is received. We will not be responsible for any loss or disruption arising from such suspension.",
          "We reserve the right to charge interest on overdue amounts in accordance with the Late Payment of Commercial Debts (Interest) Act 1998, together with reasonable recovery costs, where applicable.",
          "Suspension of services due to non-payment does not constitute termination of the agreement, and fees will continue to accrue in accordance with the agreed Proposal unless otherwise agreed in writing.",
        ],
      },
      {
        title: "9. Support and Service Levels",
        content: [
          "Where ongoing support or maintenance is included, response times and service levels will be set out in the applicable support or maintenance schedule.",
          "Response times relate to acknowledgement and initial assessment. Resolution times may vary depending on complexity, your input, or third-party dependencies.",
        ],
      },
      {
        title: "10. Peak Periods",
        content: [
          "Certain times of the year involve increased demand, including periods such as Black Friday, Christmas, and New Year.",
          "During these periods, non-critical requests may take longer to respond to. We will continue to prioritise critical issues affecting availability, security, or core functionality and will provide advance notice where reasonably possible.",
        ],
      },
      {
        title: "11. Hosting and Infrastructure",
        content: [
          "We may provide managed hosting services, either directly or under one of our trading names, using carefully selected premium third-party hosting and cloud infrastructure providers.",
          "We manage and support the hosting environment within the agreed scope. The underlying infrastructure is operated by independent providers under their own terms and service levels.",
          "While we take reasonable steps to maintain performance, stability, and security, no hosting provider can guarantee uninterrupted availability. Where hosting issues arise, we will use reasonable efforts to investigate, assist, and liaise with the relevant provider to resolve the issue.",
        ],
      },
      {
        title: "12. Third-Party Services",
        content: [
          "Websites, platforms, and marketing activity often rely on third-party services such as plugins, APIs, analytics tools, advertising platforms, and email services.",
          "We will take reasonable care when recommending or integrating third-party services but cannot control their availability, performance, or continued operation. Changes or issues with third-party services may require additional work, which we will discuss with you where applicable.",
        ],
      },
      {
        title: "13. Content and Information",
        content: [
          "You are responsible for reviewing and approving all content, data, pricing, specifications, and information used or published as part of the services.",
          "We do not independently verify legal, regulatory, or factual accuracy unless expressly agreed in writing.",
        ],
      },
      {
        title: "14. Marketing and SEO Services",
        content: [
          "Where we provide marketing services, including SEO, content, or advertising support:",
          {
            list: [
              "We do not guarantee specific rankings, traffic levels, conversions, or commercial outcomes",
              "Results may vary due to factors outside our control, including algorithm changes, competition, and third-party platforms",
              "Recommendations are made in good faith based on experience and industry best practice",
            ],
          },
          "You remain responsible for final approval of content and strategy.",
        ],
      },
      {
        title: "15. Platform and Product Development",
        content: [
          "Where services involve platform or product development, functionality may be delivered in stages.",
          "Any roadmaps, feature lists, or future plans are indicative only and may evolve as the product develops.",
        ],
      },
      {
        title: "16. Performance and Usage",
        content: [
          "Performance expectations are based on anticipated usage at the time of agreement. Significant changes in traffic, users, or usage patterns may require additional optimisation or infrastructure, which we will discuss with you where relevant.",
        ],
      },
      {
        title: "17. Intellectual Property",
        content: [
          "Ownership of deliverables does not transfer until all outstanding fees relating to those deliverables have been paid in full.",
          "Once payment has been made in full:",
          {
            list: [
              "You own the final deliverables created specifically for you",
              "We retain ownership of our pre-existing tools, frameworks, processes, and know-how",
              "Open-source software remains subject to its own licences",
            ],
          },
        ],
      },
      {
        title: "18. Portfolio, Attribution, and White-Label Work",
        content: [
          "For work delivered directly to you, we may reference non-confidential aspects of the work in our portfolio unless agreed otherwise.",
          "Where services are provided on a white-label basis for an agency or intermediary:",
          {
            list: [
              "Such work is excluded from our public portfolio by default",
              "We will not publicly attribute or promote the work unless expressly permitted in writing",
            ],
          },
          "Unless restricted by a specific NDA, we may reference white-label work privately for internal discussions, proposals, or experience-sharing, without disclosing confidential or identifying details.",
        ],
      },
      {
        title: "19. Confidentiality and NDAs",
        content: [
          "Each party agrees to keep confidential information secure and not disclose it except as required to deliver the services.",
          "Where a non-disclosure agreement is in place, it will apply alongside these Terms. Any conflict will be clarified in writing.",
        ],
      },
      {
        title: "20. Data Protection",
        content: [
          "Where personal data is processed:",
          {
            list: [
              "You act as Data Controller",
              "We act as Data Processor",
              "Processing is governed by the Data Processing Agreement",
            ],
          },
          "Where data is processed outside the UK or EEA, appropriate safeguards will be applied in accordance with UK GDPR.",
        ],
      },
      {
        title: "21. Accessibility and Regulatory Matters",
        content: [
          "Unless expressly agreed in writing, we do not warrant compliance with specific regulatory or accessibility standards. Ongoing compliance remains your responsibility.",
        ],
      },
      {
        title: "22. Use of AI Tools",
        content: [
          "We may use AI-assisted tools to support parts of the services. All outputs remain subject to your review and approval.",
        ],
      },
      {
        title: "23. Liability",
        content: [
          "We will perform the services with reasonable skill and care.",
          "To the extent permitted by law, our total liability arising under these Terms is limited to the fees paid by you in the 12 months preceding the claim.",
          "Nothing in these Terms limits liability for matters that cannot be excluded under UK law.",
        ],
      },
      {
        title: "24. Right to Refuse or Withdraw Services",
        content: [
          "We reserve the right to decline or withdraw from providing services where continuing would be unlawful, unethical, or would place us in breach of another agreement, provided we act reasonably and give notice where practicable.",
        ],
      },
      {
        title: "25. Termination",
        content: [
          "Termination terms are set out in the applicable Proposal.",
          "On termination:",
          {
            list: [
              "Outstanding fees become immediately payable",
              "Suspension for non-payment does not amount to termination",
              "We will reasonably assist with transition where agreed",
            ],
          },
        ],
      },
      {
        title: "26. Force Majeure",
        content: [
          "Neither party is liable for delays or failures caused by events beyond their reasonable control.",
        ],
      },
      {
        title: "27. Notices",
        content: [
          "Any notices under these Terms may be given by email to the last known contact details provided by either party and will be deemed received on the next business day.",
        ],
      },
      {
        title: "28. Governing Law",
        content: [
          "These Terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.",
        ],
      },
      {
        title: "29. Entire Agreement",
        content: [
          "These Terms, together with any Proposals and agreed schedules, constitute the entire agreement between the parties. Any variation must be agreed in writing.",
        ],
      },
    ],
  },
  {
    slug: "cookies-policy",
    title: "Cookies Policy",
    description:
      "Information about cookies and similar technologies used on our website, including analytics and marketing tools.",
    group: "policies",
    icon: "/images/common/stat-icons/monitor.svg",
    updated: "09/02/2026",
    sections: [
      {
        content: [
          "CreativePixels (CP Agency Ltd)",
          [
            "This Cookie Policy explains how CP Agency Ltd (“CP”, “we”, “us”, “our”) uses cookies and similar technologies on ",
            {
              text: "https://creativepixels.agency",
              href: "/",
            },
            ".",
          ],
          [
            "This policy should be read alongside our ",
            {
              text: "Privacy Policy",
              href: "/legal/privacy-policy",
            },
            ", which explains how we use personal data more generally.",
          ],
        ],
      },
      {
        title: "1. What Are Cookies?",
        content: [
          "Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to website owners.",
          "Cookies may be:",
          {
            list: [
              "Session cookies, which expire when you close your browser",
              "Persistent cookies, which remain on your device until deleted or expire",
            ],
          },
        ],
      },
      {
        title: "2. Why We Use Cookies",
        content: [
          "We use cookies to:",
          {
            list: [
              "Ensure our website functions correctly",
              "Understand how visitors use our website",
              "Improve performance and user experience",
              "Support marketing and advertising activity (where consent is provided)",
            ],
          },
        ],
      },
      {
        title: "3. Types of Cookies We Use",
        content: [
          "Strictly Necessary Cookies",
          "These cookies are essential for the operation of our website and cannot be switched off.",
          "They are used for:",
          {
            list: [
              "Security",
              "Network management",
              "Form submission",
              "Basic functionality",
            ],
          },
          "These cookies do not require consent.",
          "Analytics & Performance Cookies",
          "These cookies help us understand how visitors interact with our website by collecting information such as page visits, traffic sources, and usage patterns.",
          "Tools may include:",
          {
            list: ["Google Analytics", "Microsoft Clarity"],
          },
          "Data collected is aggregated and anonymised where possible.",
          "These cookies are only set where you provide consent.",
          "Functional Cookies",
          "These cookies enable enhanced functionality and services.",
          "Tools may include:",
          {
            list: ["Crisp live chat"],
          },
          "These cookies may be set where required for functionality and, where applicable, subject to consent.",
          "Marketing & Advertising Cookies",
          "These cookies are used to:",
          {
            list: [
              "Deliver relevant advertising",
              "Measure the effectiveness of marketing campaigns",
              "Understand how users interact with ads",
            ],
          },
          "Tools may include:",
          {
            list: ["Google Ads", "Meta Ads (Facebook and Instagram)"],
          },
          "These cookies are only set where you provide consent.",
        ],
      },
      {
        title: "4. Google Tag Manager",
        content: [
          "We use Google Tag Manager to manage website tags and scripts.",
          "Google Tag Manager itself does not store personal data but may load other tools that do. Any cookies set by tools managed through Google Tag Manager are subject to the categories described in this policy.",
        ],
      },
      {
        title: "5. Third-Party Cookies",
        content: [
          "Some cookies may be placed by third-party services integrated into our website.",
          "These third parties may process data independently under their own privacy and cookie policies. We recommend reviewing their policies for further information.",
        ],
      },
      {
        title: "6. Managing Cookies",
        content: [
          "You can manage or withdraw your cookie preferences at any time by:",
          {
            list: [
              "Using our cookie consent banner (when enabled)",
              "Adjusting your browser settings",
            ],
          },
          "Please note that disabling certain cookies may affect the functionality of the website.",
        ],
      },
      {
        title: "7. Changes to This Policy",
        content: [
          "We may update this Cookie Policy from time to time.",
          [
            "The latest version will always be published on ",
            {
              text: "creativepixels.agency",
              href: "/",
            },
            ".",
          ],
        ],
      },
    ],
  },
  {
    slug: "data-processing-agreement",
    title: "Data Processing Agreement",
    description:
      "These policies explain how we operate, how we protect data, and how our website should be used.",
    group: "policies",
    icon: "/images/common/stat-icons/database.svg",
    updated: "09/02/2026",
    sections: [
      {
        content: [
          [
            {
              text: "(UK GDPR)",
              bold: true,
            },
          ],
          'This Data Processing Agreement ("Agreement") forms part of the Terms of Service between:',
          [
            {
              text: "CP Agency Ltd",
              bold: true,
            },
            ', a company incorporated in England and Wales, trading as Hassan Iqbal, CreativePixels, Creative Hosting, Monthly Design, and other associated trading names ("CP", "we", "us", "our"),',
          ],
          "and",
          'The Client ("Client", "you", "your").',
          "This Agreement applies where CP processes personal data on behalf of the Client in connection with the services provided.",
        ],
      },
      {
        title: "1. Definitions",
        content: [
          'Terms used in this Agreement have the meanings given to them in the UK GDPR and the Data Protection Act 2018, including "personal data", "processing", "controller", and "processor".',
          "For the purposes of this Agreement:",
          {
            list: [
              "The Client is the Data Controller",
              "CP is the Data Processor",
            ],
          },
        ],
      },
      {
        title: "2. Scope and Purpose of Processing",
        content: [
          "CP will process personal data only:",
          {
            list: [
              "To provide the services agreed in the applicable Proposal",
              "In accordance with the Client's documented instructions",
              "As required to comply with applicable law",
            ],
          },
          "Processing activities may include collecting, storing, hosting, accessing, modifying, transmitting, or deleting personal data as necessary to deliver the services.",
        ],
      },
      {
        title: "3. Categories of Data and Data Subjects",
        content: [
          "The personal data processed may include, depending on the services:",
          {
            list: [
              "Names",
              "Contact details",
              "User account information",
              "Website or platform usage data",
              "Form submissions or customer enquiries",
              "IP addresses and technical identifiers",
            ],
          },
          "Data subjects may include:",
          {
            list: [
              "Website visitors",
              "Customers",
              "Users",
              "Employees or representatives of the Client",
            ],
          },
          "The exact nature of data processed depends on how the Client uses the services.",
        ],
      },
      {
        title: "4. CP's Obligations as Processor",
        content: [
          "CP agrees to:",
          {
            list: [
              "Process personal data only on documented instructions from the Client",
              "Ensure that persons authorised to process personal data are subject to confidentiality obligations",
              "Take appropriate technical and organisational measures to protect personal data",
              "Not engage another processor without complying with Section 6 below",
              "Assist the Client in meeting its obligations under UK GDPR where reasonably required",
              "Delete or return personal data at the end of the services, unless retention is required by law",
            ],
          },
        ],
      },
      {
        title: "5. Security Measures",
        content: [
          "CP implements reasonable technical and organisational measures designed to protect personal data against unauthorised or unlawful processing and against accidental loss, destruction, or damage.",
          "These measures may include, where appropriate:",
          {
            list: [
              "Access controls and authentication",
              "Encryption in transit and at rest (where supported)",
              "Secure hosting environments",
              "Regular updates and security patching",
              "Limiting access to authorised personnel only",
            ],
          },
          "No system can be guaranteed to be completely secure, and CP does not warrant that security incidents will never occur.",
        ],
      },
      {
        title: "6. Sub-Processors",
        content: [
          "The Client authorises CP to engage sub-processors to assist in providing the services.",
          "Sub-processors may include:",
          {
            list: [
              "Hosting and cloud infrastructure providers",
              "Email and communications platforms",
              "Analytics, monitoring, or support tools",
              "Group companies or subsidiaries wholly owned and operated by CP",
            ],
          },
          "CP will ensure that any sub-processor is subject to data protection obligations that are no less protective than those set out in this Agreement.",
          "A list of categories of sub-processors may be provided on request.",
        ],
      },
      {
        title: "7. International Data Transfers",
        content: [
          "Where personal data is processed outside the UK or EEA, CP will ensure that appropriate safeguards are in place in accordance with UK GDPR, including the use of approved transfer mechanisms where required.",
        ],
      },
      {
        title: "8. Data Subject Rights",
        content: [
          "CP will, where reasonably possible:",
          {
            list: [
              "Notify the Client if it receives a request from a data subject",
              "Assist the Client in responding to data subject requests, taking into account the nature of the processing",
            ],
          },
          "CP is not responsible for responding directly to data subject requests unless expressly instructed by the Client.",
        ],
      },
      {
        title: "9. Personal Data Breaches",
        content: [
          "CP will notify the Client without undue delay after becoming aware of a personal data breach affecting personal data processed under this Agreement.",
          "CP will provide reasonable information to assist the Client in meeting its notification obligations under UK GDPR.",
        ],
      },
      {
        title: "10. Audits and Information",
        content: [
          "Upon reasonable written request, CP will make available information necessary to demonstrate compliance with this Agreement.",
          "Audits or inspections:",
          {
            list: [
              "Must be reasonable and proportionate",
              "Must not unreasonably disrupt CP's business",
              "May be satisfied through documentation, certifications, or third-party reports where appropriate",
            ],
          },
        ],
      },
      {
        title: "11. Client Responsibilities",
        content: [
          "The Client is responsible for:",
          {
            list: [
              "Determining the lawful basis for processing personal data",
              "Providing lawful instructions to CP",
              "Ensuring that personal data provided to CP is accurate and lawfully obtained",
              "Complying with its own obligations as Data Controller under UK GDPR",
            ],
          },
        ],
      },
      {
        title: "12. Limitation of Liability",
        content: [
          "Liability arising from this Agreement is subject to the limitations set out in the Terms of Service.",
          "Nothing in this Agreement limits liability where such limitation is not permitted under applicable law.",
        ],
      },
      {
        title: "13. Term and Termination",
        content: [
          "This Agreement remains in effect for as long as CP processes personal data on behalf of the Client.",
          "On termination of the services, CP will, at the Client's option and subject to applicable law:",
          {
            list: [
              "Delete personal data, or",
              "Return personal data and delete remaining copies",
            ],
          },
        ],
      },
      {
        title: "14. Governing Law",
        content: [
          "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.",
        ],
      },
      {
        title: "15. Order of Precedence",
        content: [
          "In the event of any conflict:",
          {
            list: [
              "This Data Processing Agreement",
              "The Terms of Service",
              "Any applicable Proposal",
            ],
          },
        ],
      },
      {
        title: "Signatures",
        content: [
          [
            {
              text: "CP Agency Ltd",
              bold: true,
            },
          ],
          "Name: _______________________",
          "Title: _______________________",
          "Date: _______________________",
          "Signature: _______________________",
          [
            {
              text: "Client",
              bold: true,
            },
          ],
          "Name: _______________________",
          "Title: _______________________",
          "Date: _______________________",
          "Signature: _______________________",
        ],
      },
      {
        title: "Need to Discuss Data Processing?",
        content: [
          "Get in touch to discuss your data processing requirements or request a copy of this agreement.",
          [
            {
              text: "Contact us",
              href: "/contact",
            },
          ],
        ],
      },
    ],
  },
  {
    slug: "paid-ads-schedule",
    title: "Paid Ads Schedule",
    description:
      "This Schedule applies only where paid advertising services are included in an agreed Proposal",
    group: "policies",
    icon: "/images/common/stat-icons/megaphone.svg",
    updated: null,
    sections: [
      {
        content: [
          "CP Agency Ltd",
          'This Paid Ads Schedule ("Schedule") forms part of the Terms of Service between CP Agency Ltd ("CP", "we", "us", "our") and the Client.',
          "This Schedule applies only where paid advertising services are included in an agreed Proposal, including campaigns delivered on Meta (Facebook and Instagram), Google Ads (Search, Performance Max, Display, YouTube, Shopping), and other paid media platforms agreed in writing.",
          "Where there is any conflict:",
          {
            list: [
              "The Proposal or any project-specific agreement takes precedence for scope, deliverables, and timelines",
              "The Terms of Service govern all other matters",
              "This Schedule applies unless expressly overridden in writing",
            ],
          },
        ],
      },
      {
        title: "1. Purpose of Paid Ads Services",
        content: [
          "Our paid ads services are designed to:",
          {
            list: [
              "Plan, build, launch, and manage paid advertising campaigns",
              "Optimise campaigns over time based on performance data",
              "Provide reporting, insights, and recommendations",
              "Support tracking, measurement, and conversion setup within the agreed scope",
            ],
          },
          "Paid ads services are intended to manage and improve advertising performance over time, not to replace organic marketing, content production, or web development unless expressly agreed.",
        ],
      },
      {
        title: "2. Platforms Covered",
        content: [
          "Paid ads services may apply to, but are not limited to:",
          {
            list: [
              "Meta Ads (Facebook and Instagram)",
              "Google Ads (Search, Performance Max, Display, YouTube, Shopping)",
              "Other platforms as agreed in writing",
            ],
          },
          "The specific platform(s), campaign types, and objectives are defined in the Proposal.",
        ],
      },
      {
        title: "3. What Paid Ads Services Typically Include",
        content: [
          "Unless otherwise stated in the Proposal, paid ads services may include:",
          {
            list: [
              "Account audit and initial setup or restructuring",
              "Campaign, ad set, and ad build within the agreed platforms",
              "Audience research, targeting, and segmentation",
              "Keyword research (where applicable)",
              "Ongoing optimisation of bids, budgets, audiences, placements, and creative",
              "Reasonable copywriting for ads within scope",
              "Conversion tracking and pixel/tag setup or troubleshooting within scope",
              "A/B and creative testing within agreed budgets",
              "Regular reporting and performance reviews",
              "Strategic recommendations based on observed performance",
            ],
          },
          "All paid ads services are provided on a reasonable endeavours basis.",
        ],
      },
      {
        title: "4. What Paid Ads Services Do Not Include",
        content: [
          "Unless expressly agreed otherwise, paid ads services do not include:",
          {
            list: [
              "Production of original photography, videography, or design assets beyond the agreed creative scope",
              "Landing page design, build, or development",
              "Website performance, speed, or conversion-rate optimisation outside the ad campaigns themselves",
              "SEO, organic social, email marketing, or content strategy",
              "CRM, analytics platform, or third-party integration work outside the agreed tracking setup",
              "Advertising spend (media spend), which is paid by the Client directly to the relevant platform",
              "Recovery from account suspensions, disapprovals, or policy strikes caused by Client-supplied content, claims, or website issues",
              "Legal, regulatory, or compliance review of advertised products, claims, or offers",
            ],
          },
          "Where work falls outside scope, we will discuss options and pricing before proceeding.",
        ],
      },
      {
        title: "5. Minimum Term",
        content: [
          "Paid ads engagements operate on a minimum term of six (6) months from the campaign start date, unless a different term is expressly agreed in writing in the Proposal.",
          "This minimum term reflects the time required to:",
          {
            list: [
              "Set up, structure, and stabilise accounts",
              "Allow platform algorithms to learn and exit the initial learning phase",
              "Gather sufficient data to make informed optimisation decisions",
              "Test, iterate, and refine creative, audiences, and bidding strategies",
              "Demonstrate meaningful, comparable performance trends",
            ],
          },
          "Fees for the full minimum term remain payable in accordance with the Proposal, even where the Client requests early termination, save where termination arises from our material breach not remedied within a reasonable period after written notice.",
          "After the initial minimum term, the engagement continues on a rolling monthly basis unless otherwise agreed, and may be terminated by either party giving at least thirty (30) days’ written notice, expiring no earlier than the end of the minimum term.",
        ],
      },
      {
        title: "6. Account Establishment and Learning Period",
        content: [
          "Paid advertising performance is rarely immediate. Platform algorithms (including Meta’s Advantage and Google’s Smart Bidding systems) require time and data to learn, stabilise, and produce reliable results.",
          "The Client acknowledges that:",
          {
            list: [
              "Accounts and campaigns typically require a minimum of three (3) months to become well established",
              "During this period, performance may fluctuate as the platforms learn, audiences are tested, and creative is iterated",
              "Cost per result, return on ad spend, and other key metrics may be inconsistent or unfavourable in the early weeks",
              "Frequent, large, or unnecessary changes during this period (including pausing campaigns, resetting budgets, or switching objectives) can extend the learning phase and delay results",
              "Meaningful, like-for-like performance comparisons are generally only possible after the establishment period",
            ],
          },
          "We will manage campaigns in good faith throughout this period and provide regular updates, but we do not warrant specific performance during the establishment period or at any point thereafter.",
        ],
      },
      {
        title: "7. Performance, Results, and No Guarantees",
        content: [
          "We do not guarantee specific results, including but not limited to:",
          {
            list: [
              "Impressions, clicks, click-through rates, or reach",
              "Cost per click, cost per acquisition, or cost per result",
              "Conversion volume, conversion rates, or return on ad spend",
              "Revenue, sales, leads, app installs, or any other commercial outcome",
              "Search rankings, quality scores, relevance scores, or platform-assigned ratings",
            ],
          },
          "Performance is influenced by many factors outside our control, including platform algorithm changes, auction dynamics, competitor activity, seasonality, market conditions, product or offer competitiveness, pricing, website performance and conversion rate, fulfilment, and the quality of Client-supplied assets and information.",
          "Recommendations are made in good faith based on experience, available data, and current platform best practice.",
        ],
      },
      {
        title: "8. Media Spend (Ad Budget)",
        content: [
          "Media spend (the budget paid to advertising platforms) is paid by the Client directly to the relevant platform, unless expressly agreed otherwise in writing.",
          "The Client is responsible for:",
          {
            list: [
              "Maintaining a valid, funded payment method on the ad account at all times",
              "Setting and approving budget levels in writing",
              "Any platform fees, taxes, surcharges, currency conversion fees, or chargebacks applied by the platform",
              "Any losses or campaign disruption arising from declined payments, exhausted budgets, or removed payment methods",
            ],
          },
          "Our management fees are separate from media spend and are payable in accordance with the Proposal regardless of the level of media spend.",
          "We will operate within the agreed budget but cannot guarantee precise spend pacing due to platform delivery mechanics. Minor over- or under-delivery within platform tolerances is normal.",
        ],
      },
      {
        title: "9. Account Ownership and Access",
        content: [
          "The Client owns, or must own, the advertising accounts used to deliver campaigns, including the underlying ad accounts, business managers, pixels, conversion APIs, tags, audiences, and historical data.",
          "Where we create new accounts or assets on behalf of the Client, ownership transfers to the Client and we will be granted appropriate access to manage them.",
          "The Client agrees to:",
          {
            list: [
              "Maintain administrative ownership of all ad accounts, business managers, Google accounts, pixels, and tracking assets",
              "Grant and maintain the access levels we reasonably require to deliver the services",
              "Not remove or restrict our access during the term without prior written agreement",
              "Notify us in advance of any changes to account ownership, billing, or structure",
            ],
          },
          "We do not warehouse Client ad accounts. On termination, the Client retains full ownership and historical data, and we will remove our access in line with platform requirements.",
        ],
      },
      {
        title: "10. Approvals, Claims, and Compliance",
        content: [
          "The Client is responsible for the accuracy, legality, and compliance of all advertised products, services, offers, claims, prices, and creative content, including any Client-supplied or Client-approved assets.",
          "Before any campaign goes live, the Client agrees to review and approve:",
          {
            list: [
              "Ad copy and creative",
              "Targeting and audience selections",
              "Landing page destinations",
              "Offers, prices, terms, disclaimers, and any regulated claims",
            ],
          },
          "We will use reasonable care to follow platform policies and applicable advertising codes, but we do not provide legal, regulatory, or industry-specific compliance advice (including but not limited to financial promotions, healthcare, supplements, cryptocurrency, employment, housing, credit, and other regulated or restricted categories).",
          "The Client is responsible for ensuring that any advertising complies with the relevant laws, codes (including the UK CAP Code where applicable), and platform policies, and for obtaining any required certifications, verifications, or approvals.",
          "We will not knowingly create, manage, or run advertising that is unlawful, that promotes gambling or alcohol, or that we reasonably consider would breach platform policy or applicable advertising codes. Where we decline to deliver such advertising, this does not amount to a breach by us of these Terms or the Proposal.",
        ],
      },
      {
        title: "11. Platform Policies, Disapprovals, and Suspensions",
        content: [
          "Meta, Google, and other ad platforms apply their own policies and may, at their sole discretion:",
          {
            list: [
              "Disapprove ads, audiences, or landing pages",
              "Restrict, limit, or pause accounts or campaigns",
              "Suspend or disable ad accounts, business managers, or associated assets",
              "Change features, policies, attribution models, or reporting at any time",
            ],
          },
          "We will use reasonable efforts to address disapprovals, appeal incorrect decisions, and liaise with platform support, but we do not control these decisions and cannot guarantee outcomes or timelines for resolution.",
          "We are not responsible for losses, lost revenue, or campaign disruption arising from platform-level decisions, policy changes, attribution changes, reporting outages, or account-level actions, including where these affect the establishment or learning period referenced in section 6.",
        ],
      },
      {
        title: "12. Tracking, Data, and Attribution",
        content: [
          "Where we set up or manage tracking (including pixels, conversion APIs, GA4, server-side tracking, and platform tags), we will do so within the agreed scope and on a reasonable endeavours basis.",
          "The Client acknowledges that:",
          {
            list: [
              "Tracking is affected by browser changes, cookie restrictions, ad blockers, consent choices, and platform privacy updates (such as iOS app tracking and similar measures)",
              "Reported metrics across Meta, Google, GA4, the Client’s own analytics, and the Client’s CRM or commerce platform will rarely match exactly",
              "Attribution windows, models, and definitions vary by platform and may be changed by the platform without notice",
              "Reasonable variance in reported figures is normal and not an error",
            ],
          },
          "The Client is responsible for cookie consent, privacy notices, and any consent-management configuration on their website. Data protection obligations are governed by the Terms of Service and the applicable Data Processing Agreement.",
        ],
      },
      {
        title: "13. Reporting and Reviews",
        content: [
          "Unless otherwise agreed in the Proposal, we will provide:",
          {
            list: [
              "A regular performance report (typically monthly)",
              "A performance review or call at a reasonable cadence agreed with the Client",
              "Ad-hoc updates on material changes, issues, or opportunities",
            ],
          },
          "Reporting is based on data made available by the relevant platforms at the time of reporting.",
          "Platforms may revise historical figures retrospectively (for example, where conversions are deduplicated, fraud is removed, or attribution is updated), and reports reflect the data available at the time they are produced.",
        ],
      },
      {
        title: "14. Creative Assets",
        content: [
          "Where the Client supplies creative assets, the Client warrants that they hold the necessary rights, licences, and consents (including talent, music, and image rights) for use in paid advertising on the agreed platforms.",
          "Where we produce or adapt creative within scope, the Client is responsible for final review and approval before campaigns go live.",
          "We are not responsible for losses, takedowns, or claims arising from Client-supplied or Client-approved assets.",
        ],
      },
      {
        title: "15. Pausing, Holds, and Reduced Activity",
        content: [
          "The Client may request that campaigns are paused or scaled back. Where this occurs:",
          {
            list: [
              "Management fees remain payable in accordance with the Proposal and the minimum term",
              "Pausing or significantly reducing spend can reset or extend platform learning phases and may impact subsequent performance",
              "Repeated or extended pauses may require renewed setup work, which may fall outside scope",
            ],
          },
          "Where the Client wishes to pause for an extended period, we will discuss the implications and any reasonable adjustments before proceeding.",
        ],
      },
      {
        title: "16. Fair Use (Retainers)",
        content: [
          "Where paid ads services are provided on a retainer basis:",
          {
            list: [
              "Time and activity must be used reasonably and in good faith",
              "Excessive or disproportionate ad-hoc requests, change requests, or revisions may be reviewed",
              "Where usage consistently exceeds expectations, we may propose adjustments or alternative arrangements",
            ],
          },
          "This ensures fair service across all clients.",
        ],
      },
      {
        title: "17. Suspension of Services",
        content: [
          "We may suspend paid ads services where:",
          {
            list: [
              "Invoices remain unpaid",
              "Required access is unavailable",
              "The Client requests, supplies, or insists on advertising content that, in our reasonable view, would breach platform policy, applicable law, or these Terms",
              "Continued service would be unlawful, unsafe, or impractical",
            ],
          },
          "Suspension does not waive payment obligations under the Proposal, this Schedule, or the Terms of Service, and the minimum term continues to run during any suspension.",
        ],
      },
      {
        title: "18. Communication Channels",
        content: [
          "To ensure requests, approvals, and instructions are properly tracked, communications must be submitted via approved channels:",
          {
            list: [
              "Email",
              "Slack (where a shared workspace is in place)",
              "Approved project or ticketing systems",
            ],
          },
          "Requests sent via SMS, WhatsApp, social media, or other instant messaging platforms are not treated as valid instructions or approvals.",
          "Phone calls and meetings may be used for discussion, but instructions, approvals, and budget changes must be confirmed in writing via an approved channel.",
        ],
      },
      {
        title: "19. Updates to This Schedule",
        content: [
          "This Schedule may be updated from time to time. The version referenced in the applicable Proposal will apply unless otherwise agreed.",
        ],
      },
      {
        title: "20. Relationship to the Terms of Service",
        content: [
          "This Schedule forms part of and is governed by the Terms of Service.",
          "We reserve the right to charge interest on overdue amounts in accordance with the Late Payment of Commercial Debts (Interest) Act 1998, together with reasonable recovery costs, where applicable.",
          "Suspension of services due to non-payment does not constitute termination of the agreement, and fees will continue to accrue in accordance with the agreed Proposal unless otherwise agreed in writing.",
          "In the event of any conflict, the Terms of Service prevail unless expressly overridden in writing.",
        ],
      },
      {
        title: "Need to Discuss Paid Ads?",
        content: [
          "Get in touch to discuss a paid advertising plan tailored to your goals.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How we collect, use, store, and protect personal information when you visit our website, contact us, or work with CreativePixels.",
    group: "policies",
    icon: "/images/common/stat-icons/shield.svg",
    updated: "09/02/2026",
    sections: [
      {
        content: [
          'This Privacy Policy explains how CP Agency Ltd ("CP", "we", "us", "our") collects, uses, and protects personal data when you visit https://creativepixels.agency or otherwise interact with us.',
          "CP Agency Ltd is incorporated in England and Wales and trades as CreativePixels, Hassan Iqbal, Creative Hosting, Monthly Design, and other associated trading names.",
          "We are committed to handling personal data responsibly, transparently, and in accordance with UK data protection law.",
        ],
      },
      {
        title: "1. Who We Are",
        content: [
          [
            {
              text: "Data Controller",
              bold: true,
            },
          ],
          "CP Agency Ltd",
          "Bartle House, Oxford Court",
          "Manchester, M2 3WQ",
          "United Kingdom",
          [
            "Email: ",
            {
              text: "legal@cp.agency",
              href: "mailto:legal@cp.agency",
            },
          ],
          "For the purposes of the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, CP Agency Ltd is the Data Controller of personal data collected through this website.",
        ],
      },
      {
        title: "2. Scope of This Policy",
        content: [
          "This Privacy Policy applies to:",
          {
            list: [
              "Visitors to creativepixels.agency",
              "Individuals who contact us via the website, email, or chat",
              "Prospective clients, partners, and agencies",
              "Marketing and advertising interactions relating to our website",
            ],
          },
          "Personal data processed on behalf of clients as part of service delivery is governed by our Data Processing Agreement (DPA), not this Privacy Policy.",
        ],
      },
      {
        title: "3. Personal Data We Collect",
        content: [
          "We may collect and process the following categories of personal data:",
          {
            list: [
              "Name",
              "Email address",
              "Telephone number",
              "Company name and job title",
              "Enquiry details and messages",
              "Communications with us (email, chat, calls)",
              "Website usage data (IP address, browser type, pages visited)",
              "Marketing and advertising interaction data",
              "Client or partner information where a business relationship exists",
            ],
          },
          "We do not intentionally collect special category data.",
        ],
      },
      {
        title: "4. How We Collect Personal Data",
        content: [
          "We collect personal data when you:",
          {
            list: [
              "Submit an enquiry form on our website",
              "Use live chat or messaging tools",
              "Contact us by email or phone",
              "Book a call or meeting",
              "Interact with our advertising or marketing",
              "Visit and browse our website",
            ],
          },
        ],
      },
      {
        title: "5. How We Use Personal Data",
        content: [
          "We use personal data to:",
          {
            list: [
              "Respond to enquiries and communications",
              "Provide information about our services",
              "Manage and develop business relationships",
              "Operate and improve our website",
              "Analyse website usage and performance",
              "Measure and optimise marketing activity",
              "Comply with legal and regulatory obligations",
            ],
          },
          "We do not sell personal data.",
        ],
      },
      {
        title: "6. Lawful Bases for Processing",
        content: [
          "We process personal data under one or more of the following lawful bases:",
          {
            list: [
              [
                {
                  text: "Contract",
                  bold: true,
                },
                " – where processing is necessary to respond to enquiries or deliver services",
              ],
              [
                {
                  text: "Legitimate interests",
                  bold: true,
                },
                " – to operate, improve, and promote our business",
              ],
              [
                {
                  text: "Consent",
                  bold: true,
                },
                " – where explicitly provided (for example, marketing cookies)",
              ],
              [
                {
                  text: "Legal obligation",
                  bold: true,
                },
                " – where required by law",
              ],
            ],
          },
        ],
      },
      {
        title: "7. Marketing Communications",
        content: [
          "We may send marketing communications where:",
          {
            list: [
              "You have opted in, or",
              "We have a legitimate business relationship and a lawful basis to do so",
            ],
          },
          [
            "You can opt out of marketing communications at any time by contacting us at ",
            {
              text: "legal@cp.agency",
              href: "mailto:legal@cp.agency",
            },
            " or using any unsubscribe mechanism provided.",
          ],
        ],
      },
      {
        title: "8. Cookies and Tracking Technologies",
        content: [
          "Our website uses cookies and similar technologies to operate effectively and understand how visitors use the site.",
          "These may include tools such as:",
          {
            list: [
              "Google Analytics",
              "Google Tag Manager",
              "Microsoft Clarity",
              "Google Ads",
              "Meta Ads (Facebook and Instagram)",
              "Crisp live chat",
            ],
          },
          [
            "Full details are provided in our ",
            {
              text: "Cookie Policy",
              href: "/legal/cookies-policy",
            },
            ", which should be read alongside this Privacy Policy.",
          ],
        ],
      },
      {
        title: "9. Data Sharing and Third Parties",
        content: [
          "We may share personal data with trusted third parties where necessary, including:",
          {
            list: [
              "Website hosting and cloud infrastructure providers",
              "Analytics, advertising, and tracking platforms",
              "Communication and live chat providers",
              "Internal group companies and delivery teams",
              "Professional advisers and service providers",
            ],
          },
          "All third parties are required to process personal data securely and in accordance with applicable law.",
        ],
      },
      {
        title: "10. International Data Transfers",
        content: [
          "Some personal data may be processed outside the UK or European Economic Area.",
          [],
          "Where this occurs, we ensure appropriate safeguards are in place in line with UK GDPR requirements, including contractual protections and security measures.",
        ],
      },
      {
        title: "11. Data Security",
        content: [
          "We take reasonable technical and organisational measures to protect personal data, including:",
          {
            list: [
              "Secure hosting environments",
              "Access controls and authentication",
              "Encryption where appropriate",
              "Restricted internal access",
              "Confidentiality obligations for staff and contractors",
            ],
          },
          "No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        title: "12. Data Retention",
        content: [
          "We retain personal data only for as long as necessary for the purposes for which it was collected, including to meet legal, accounting, or reporting obligations.",
        ],
      },
      {
        title: "13. Your Rights",
        content: [
          "Under UK data protection law, you have the right to:",
          {
            list: [
              "Access your personal data",
              "Request correction or deletion",
              "Object to processing",
              "Request restriction of processing",
              "Withdraw consent at any time",
              "Lodge a complaint with the UK Information Commissioner's Office (ICO)",
            ],
          },
          [
            "To exercise your rights, please contact ",
            {
              text: "legal@cp.agency",
              href: "mailto:legal@cp.agency",
            },
            ".",
          ],
        ],
      },
      {
        title: "14. Changes to This Policy",
        content: [
          "We may update this Privacy Policy from time to time.",
          [],
          "The latest version will always be published on creativepixels.agency.",
        ],
      },
    ],
  },
];

export const getLegalDocument = (slug) =>
  legalDocuments.find((document) => document.slug === slug);
