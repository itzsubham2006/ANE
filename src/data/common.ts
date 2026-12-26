export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export const SITE = {
  name: 'ANE',
  fullName: 'Anything N Everything',
  tagline: 'Everything Digital. One Powerful Partner.',
  finalMessage: 'ANE – Anything N Everything. Different Possibilities. One Shared Direction.',
  url: 'https://ane.services',
  locale: 'en_IN',
  title: 'ANE — Anything N Everything | Creative Technology & Digital Solutions',
  description:
    'Everything Digital. One Powerful Partner. 3D modeling & visualization, SaaS & software development, AI & business automation, digital marketing, and IT solutions.',
  location: {
    city: 'Kokrajhar',
    postalCode: '783370',
    state: 'Assam',
    country: 'India',
    landmark: 'Near Central Institute of Technology',
    mapsQueryUrl: 'https://maps.google.com/?q=Central+Institute+of+Technology+Kokrajhar+Assam+783370',
  },
  contact: {
    phoneDisplay: '+91 60002 12823',
    phoneHref: 'tel:+916000212823',
    emailDisplay: 'info@ane.services',
    emailHref: 'mailto:info@ane.services',
    whatsappHref: 'https://wa.me/916000212823',
    socials: [
      { label: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/916000212823' },
      { label: 'LinkedIn', value: 'ANE Digital Solutions', href: 'https://ane.services' },
      { label: 'Instagram', value: '@ane.services', href: 'https://ane.services' },
    ] as readonly ContactLink[],
    panelTitle: "Let's Talk",
    panelIntro: 'Reach ANE directly via email, phone, or WhatsApp — or visit our full contact page.',
    pageIntro:
      'Share your project requirements, timeline, or goals. We partner with startups, growing businesses, and enterprises locally and worldwide.',
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Contact', href: '/contact' },
    ],
    ctaLabel: 'Get a Quote',
  },
  hero: {
    paragraph:
      'From immersive 3D experiences and intelligent software to AI-powered automation, we help businesses build, grow and transform in the digital world.',
    originLine: 'Everything Digital. One Powerful Partner.',
  },
  stripItems: [
    { label: '3D Modeling & Visualization' },
    { label: 'Software & SaaS Development' },
    { label: 'AI & Business Automation' },
    { label: 'Marketing & IT Solutions' },
  ],
  servicesSection: {
    eyebrow: 'Our Services',
    headingLead: 'Comprehensive capabilities.',
    headingMuted: 'Built for modern businesses.',
    introPrefix:
      'Explore our five core service pillars across 3D visualization, software & SaaS engineering, AI automation, digital marketing, and IT infrastructure. View the full ',
    introLink: { label: 'services directory', href: '/services' },
    introSuffix: ' or explore tailored ',
    introLinkTwo: { label: 'business solutions', href: '/solutions' },
    introEnd: '.',
    actionCard: {
      index: '+',
      title: 'Custom Scope',
      summary:
        'Need a multi-disciplinary build combining 3D, software, AI automation, and branding? Let us design a tailored roadmap.',
      meta: 'Get a Quote',
    },
    extraCostNote:
      'Note: Domain registration, cloud hosting, third-party API usage, and ongoing maintenance are scoped transparently based on project scale.',
  },
  footer: {
    intro:
      'An independent design and technology studio in Kokrajhar, Assam — delivering 3D visualization, software & SaaS engineering, AI automation, digital marketing, and IT solutions.',
    exploreLinks: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Contact Us', href: '/contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
} as const;

export const ABOUT_CONTENT = {
  bodyOne:
    'Founded with the vision of removing vendor fragmentation for startups and growing businesses, we bring creative direction and deep engineering together in one cohesive team.',
  bodyTwo:
    'Operating from Kokrajhar (783370), Assam and collaborating globally, we help ambitious organizations turn ideas into scalable software, immersive 3D experiences, and automated workflows.',
  mission: {
    eyebrow: 'Our Mission',
    title: 'Empowering businesses through unified technology and craft.',
    body: 'To deliver high-impact 3D visualization, custom software and SaaS platforms, intelligent AI automation, and digital growth strategies under one reliable partner — making enterprise-grade digital execution accessible, fast, and measurable.',
  },
  vision: {
    eyebrow: 'Our Vision',
    title: 'Becoming the go-to creative technology partner for modern teams.',
    body: 'To bridge the gap between imagination and execution — building a future where startups and enterprises anywhere can launch, automate, and scale every digital capability seamlessly with one trusted team.',
  },
  message: {
    eyebrow: 'Message from ANE',
    paragraphs: [
      'Every great business starts with an idea — but turning that idea into a real product often forces founders to juggle separate agencies for 3D design, web development, SaaS engineering, AI automation, and marketing.',
      'We built ANE to change that. Whether you need a single landing page, a custom ERP/CRM system, an AI-powered WhatsApp pipeline, or photorealistic 3D product visuals, we treat every project with the same precision, ownership, and creative care.',
    ],
    signOff: '— Team ANE, Kokrajhar · Assam',
  },
} as const;

export const SOLUTIONS_HERO = {
  eyebrow: 'AI & Workflow Solutions',
  headingLead: 'Save Time.',
  headingMuted: 'Fix Workflow Bottlenecks.',
  lead: 'In an AI-first world, manual repetitive work slows businesses down. We combine AI agents, n8n automation, WhatsApp pipelines, and custom software to solve workflow issues and deliver products faster.',
} as const;

export const WORKFLOW_SOLUTIONS = [
  {
    index: '01',
    issue: 'Missed Leads & Slow Follow-Ups',
    solution: 'AI + WhatsApp Lead Qualification',
    impact: '24/7 Instant Response',
    description:
      'Customers message at all hours. Our AI agents qualify inquiries on WhatsApp or your website, answer FAQs, and sync qualified leads straight into your CRM.',
  },
  {
    index: '02',
    issue: 'Manual Copy-Pasting Between Apps',
    solution: 'n8n & API Workflow Automation',
    impact: 'Zero Manual Data Entry',
    description:
      'We connect forms, spreadsheets, payment gateways, CRMs, and ERP tools with automated n8n pipelines so data flows accurately without human intervention.',
  },
  {
    index: '03',
    issue: 'Repetitive Customer Support Tickets',
    solution: 'Custom Business AI Assistants',
    impact: 'Faster Resolution',
    description:
      'Train AI assistants on your product catalogs, pricing, and policies to handle routine support queries while escalating complex cases to your team.',
  },
  {
    index: '04',
    issue: 'Inconsistent Social & Marketing Ops',
    solution: 'Social Media & Content Automation',
    impact: 'Consistent Growth',
    description:
      'Automate content pipelines, post scheduling, lead capture, and campaign reporting so your brand stays active without eating up daily team hours.',
  },
  {
    index: '05',
    issue: 'Slow Product & MVP Launch Cycles',
    solution: 'AI-Accelerated Software & 3D Delivery',
    impact: 'Rapid Time-to-Market',
    description:
      'From 3D product renders before manufacturing to modular TypeScript SaaS MVPs, we ship production-ready digital products on tight timelines.',
  },
  {
    index: '06',
    issue: 'Delayed Reports & Blind Spots',
    solution: 'Automated Dashboards & Alerts',
    impact: 'Real-Time Visibility',
    description:
      'Receive automated daily sales, operations, and system health summaries directly on WhatsApp or email with custom executive dashboards.',
  },
] as const;

export const AI_DELIVERY_STEPS = [
  {
    index: '01',
    title: 'Audit Workflow Bottlenecks',
    body: 'We map where your team loses hours every week—manual follow-ups, spreadsheet entry, or disconnected tools.',
  },
  {
    index: '02',
    title: 'Architect AI & Automation',
    body: 'We design the exact mix of AI agents, n8n workflows, APIs, and custom software with clear accuracy guardrails.',
  },
  {
    index: '03',
    title: 'Build, Test & Integrate',
    body: 'We implement and stress-test every edge case across WhatsApp, web apps, and databases before going live.',
  },
  {
    index: '04',
    title: 'Deploy & Save Time Daily',
    body: 'Your product ships with documentation, monitoring, and ongoing support so your team focuses on growth.',
  },
] as const;

export const FDE_SECTION = {
  eyebrow: 'Forward Deployed Engineering',
  headingLead: 'Embedded Engineers.',
  headingMuted: 'Real-World Speed.',
  lead: 'Instead of handing off vague specs to disconnected teams, ANE works like a Forward Deployed Engineering partner—embedding directly into your business workflows to build, integrate, and ship production AI and software fast.',
  pillars: [
    {
      index: '01',
      title: 'Direct Client Immersion',
      body: 'We work directly alongside your team to uncover real bottlenecks across WhatsApp, CRM, spreadsheets, and daily operations.',
    },
    {
      index: '02',
      title: 'Rapid Prototyping to Production',
      body: 'Move from workflow audit to live AI agents, n8n pipelines, and custom apps inside your actual environment in days, not months.',
    },
    {
      index: '03',
      title: 'End-to-End Ownership',
      body: 'One dedicated engineering partner handles discovery, architecture, API integrations, QA, and team handover with zero handoff delays.',
    },
    {
      index: '04',
      title: 'Measurable Time Savings',
      body: 'Every build is measured by hours saved, faster response times, and cleaner operational execution—not just lines of code.',
    },
  ],
} as const;

export const SOLUTIONS = [
  {
    index: '01',
    audience: 'For Startups & Founders',
    title: 'MVP, Brand & Launch Stack',
    summary:
      'Go from idea to market with a cohesive brand identity, high-speed website or SaaS MVP, 3D product visuals, and technical SEO.',
    included: [
      'Brand Identity Design & Visual Guidelines',
      'Website or SaaS MVP Development',
      '3D Product Modeling & Pitch Visuals',
      'Domain, Cloud Hosting & Technical SEO',
    ],
    ctaHref: '/contact',
  },
  {
    index: '02',
    audience: 'For Growing Businesses',
    title: 'AI & Workflow Automation Suite',
    summary:
      'Eliminate manual data entry, speed up customer replies, and connect your tools with n8n pipelines, AI agents, and WhatsApp automation.',
    included: [
      'n8n Workflow & API Integrations',
      'WhatsApp & Lead Qualification Automation',
      'Social Media Automation & Content Systems',
      'Custom Internal Dashboards & Portals',
    ],
    ctaHref: '/services/ai-business-automation',
  },
  {
    index: '03',
    audience: 'For Enterprises & Teams',
    title: 'Custom Software, ERP/CRM & Cloud',
    summary:
      'Modernize operations with bespoke ERP/CRM systems, scalable SaaS architectures, digital transformation consulting, and dedicated IT support.',
    included: [
      'Custom ERP, CRM & Operations Software',
      'Scalable Cloud & Infrastructure Setup',
      'Digital Transformation Consulting',
      'Ongoing SLA Maintenance & IT Support',
    ],
    ctaHref: '/services/software-saas-development',
  },
] as const;
