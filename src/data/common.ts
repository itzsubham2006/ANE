export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
  github: string;
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  service: string;
  quote: string;
  rating: number;
}


export interface WorkItem {
  slug: string;
  title: string;
  listTitle: string;
  category: string;
  filterKey: '3d' | 'software' | 'automation' | 'marketing' | 'it';
  description: string;
  outcome: string;
  imageBase: string;
  alt: string;
  tags: readonly string[];
  serviceSlug: string;
  tone: 'primary' | 'secondary';
  isSample: boolean;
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
  announcement: 'ANE — Anything N Everything · Everything Digital. One Powerful Partner.',
  promptLines: [
    'Build a custom SaaS platform for my business.',
    'Automate our workflows with AI agents and n8n.',
    'Create 3D product models and interactive visuals.',
  ] as readonly string[],
  location: {
    city: 'Kokrajhar',
    postalCode: '783370',
    state: 'Assam',
    country: 'India',
    landmark: 'Near Central Institute of Technology',
    fullAddressLines: [
      'ANE (Anything N Everything)',
      'Near Central Institute of Technology',
      'Kokrajhar, 783370',
      'Assam, India',
    ],
    mapsQueryUrl: 'https://maps.google.com/?q=Central+Institute+of+Technology+Kokrajhar+Assam+783370',
  },
  contact: {
    phoneDisplay: '+91 60002 12823',
    phoneHref: 'tel:+916000212823',
    emailDisplay: 'info@ane.services',
    emailHref: 'mailto:info@ane.services',
    whatsappNumber: '916000212823',
    whatsappHref: 'https://wa.me/916000212823',
    socials: [
      { label: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/916000212823' },
      { label: 'LinkedIn', value: 'ANE Digital Solutions', href: 'https://ane.services' },
      { label: 'Instagram', value: '@ane.services', href: 'https://ane.services' },
    ] as readonly ContactLink[],
    panelTitle: "Let's Talk",
    panelIntro: 'Reach ANE directly via email, phone, or WhatsApp — or visit our full contact page.',
    metaLine: 'Kokrajhar (783370) · Assam · Global Remote Delivery',
    ctaHeadingLead: 'Have an Idea?',
    ctaHeadingAccent: "Let's Build Something Amazing.",
    ctaSupporting: "Let's transform your ideas into powerful digital experiences.",
    ctaButton: 'Start Your Project',
    ctaMeta: 'Direct email · WhatsApp · Custom project scoping',
    pageTitle: 'Contact Us — ANE | Start Your Digital Project',
    pageHeadlineLead: "Let's Build",
    pageHeadlineAccent: 'Something Amazing.',
    pageIntro:
      'Share your project requirements, timeline, or goals. We partner with startups, growing businesses, and enterprises locally and worldwide.',
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Contact', href: '/contact' },
    ],
    ctaLabel: 'Get a Quote',
  },
  hero: {
    eyebrow: 'ANE — Anything N Everything',
    headingLineOne: 'Turning Ideas Into',
    headingLineTwo: 'Digital Reality.',
    paragraph:
      'From immersive 3D experiences and intelligent software to AI-powered automation, we help businesses build, grow and transform in the digital world.',
    primaryCta: 'Explore Our Services',
    primaryCtaHref: '/services',
    secondaryCta: "Let's Talk",
    secondaryCtaHref: '/contact',
    originLine: 'Everything Digital. One Powerful Partner.',
  },
  stripItems: [
    { label: '3D Modeling & Visualization', tone: 'primary' as const },
    { label: 'Software & SaaS Development', tone: 'secondary' as const },
    { label: 'AI & Business Automation', tone: 'primary' as const },
    { label: 'Marketing & IT Solutions', tone: 'secondary' as const },
  ],
  studioSection: {
    eyebrow: 'Company Introduction',
    headingLead: 'One Partner.',
    headingMuted: 'Endless Possibilities.',
    lead: 'ANE (Anything N Everything) is a multi-disciplinary creative technology and digital solutions company combining design, engineering, and automation under one roof.',
    bodyOne:
      'Instead of coordinating separate vendors for 3D design, software engineering, AI workflows, and digital marketing, businesses work with one cohesive team from strategy through deployment.',
    bodyTwo:
      'Operating from Kokrajhar (783370), Assam and serving startups and enterprises globally, we turn complex technical and creative challenges into scalable digital products.',
  },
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
    pricingHeading: 'Indicative engagement ranges',
    pricingItems: [
      {
        index: '01',
        service: 'Websites & Landing Pages',
        inr: '₹5,000–₹10,000',
        usd: '~$54–$108',
        note: 'Fast static & marketing builds',
      },
      {
        index: '02',
        service: 'Web Applications & SaaS MVP',
        inr: '₹12,000–₹18,000+',
        usd: '~$129–$194+',
        note: 'Custom architecture & UI',
      },
      {
        index: '03',
        service: 'AI & Business Automation',
        inr: '₹40,000–₹1,00,000',
        usd: '~$431–$1,077',
        note: 'AI agents, n8n & WhatsApp flows',
      },
      {
        index: '04',
        service: 'SEO & Digital Marketing (3 months)',
        inr: '₹5,000+',
        usd: '~$54+',
        note: 'Search, social & growth',
      },
      {
        index: '05',
        service: 'Brand Identity, Posters & 3D',
        inr: '₹3,000–₹15,000',
        usd: '~$32–$162',
        note: 'Identity & 3D visualization',
      },
      {
        index: '06',
        service: 'Managed Care & Cloud Handling',
        inr: '₹500 / month+',
        usd: '~$5 / month+',
        note: 'Ongoing support & updates',
      },
    ],
  },
  whySection: {
    eyebrow: 'Why Choose ANE?',
    headingLead: 'Technology Meets',
    headingMuted: 'Creativity.',
    intro:
      'We bridge the gap between high-craft visual design and production-grade software and automation engineering.',
    items: [
      {
        index: '01',
        title: 'One-stop digital solutions',
        body: 'From 3D product renders to SaaS platforms, AI automation, and digital marketing — everything operates under one unified partner.',
        imageBase: '/images/work-design',
      },
      {
        index: '02',
        title: 'Custom-built solutions',
        body: 'No cookie-cutter templates. Every interface, workflow, and software system is engineered around your exact business model.',
        imageBase: '/images/work-webapps',
      },
      {
        index: '03',
        title: 'Creative and technical expertise',
        body: 'Designers, 3D artists, full-stack developers, and automation engineers collaborate in a single workflow.',
        imageBase: '/images/work-3dprint',
      },
      {
        index: '04',
        title: 'Smart automation',
        body: 'Eliminate repetitive manual work with AI agents, n8n pipelines, WhatsApp automation, and seamless API integrations.',
        imageBase: '/images/work-automation',
      },
      {
        index: '05',
        title: 'Scalable technology',
        body: 'Clean TypeScript architecture, cloud-ready infrastructure, and modular codebases built to grow with your users.',
        imageBase: '/images/work-seo',
      },
      {
        index: '06',
        title: 'Client-focused approach',
        body: 'Transparent milestones, direct communication, and measurable business outcomes from initial discovery to post-launch growth.',
        imageBase: '/images/work-websites',
      },
    ],
  },
  reviewsSection: {
    eyebrow: 'Client Feedback',
    headingLead: 'Trusted by teams.',
    emptyMessage: 'Client testimonials and case outcomes will appear here.',
  },
  processSection: {
    eyebrow: 'Our Process',
    headingLead: 'Six structured phases.',
    headingMuted: 'From initial discovery to measurable growth.',
    intro:
      'Every engagement follows a disciplined, transparent delivery pipeline designed for speed, quality, and long-term reliability.',
    steps: [
      {
        index: '01',
        title: 'Discover',
        body: 'Understand business requirements, user needs, technical constraints, and growth objectives.',
      },
      {
        index: '02',
        title: 'Strategize',
        body: 'Create the right solution blueprint, scope, technology stack, and automation architecture.',
      },
      {
        index: '03',
        title: 'Design',
        body: 'Develop the visual experience, UI/UX flows, 3D assets, and system architecture.',
      },
      {
        index: '04',
        title: 'Build',
        body: 'Develop and implement clean software, integrations, AI workflows, and responsive interfaces.',
      },
      {
        index: '05',
        title: 'Launch',
        body: 'Deploy and deliver with thorough QA, SEO metadata, performance checks, and team handoff.',
      },
      {
        index: '06',
        title: 'Grow',
        body: 'Support and optimize with ongoing maintenance, analytics, marketing, and iterative scaling.',
      },
    ],
  },
  workSection: {
    eyebrow: 'Our Work / Portfolio',
    headingLead: 'Selected blueprints',
    headingMuted: '& sample showcases.',
    allLinkLabel: 'View All Projects →',
    allLinkHref: '/work',
  },
  marqueeSection: {
    eyebrow: 'Core Business Areas',
    stat: '7 integrated disciplines',
    rowOne: [
      '3D Modeling & Visualization',
      'Website & Software Development',
      'SaaS Application Development',
      'AI & Business Automation',
      'Social Media Automation',
      'Digital Marketing & Branding',
      'IT & Digital Solutions',
    ],
    rowTwo: [
      '3D Product Rendering',
      'Custom ERP & CRM',
      'n8n & AI Agents',
      'WhatsApp Automation',
      'Technical SEO',
      'Brand Identity',
      'Cloud & Consulting',
    ],
  },
  faqSection: {
    eyebrow: 'FAQ',
    headingLead: 'Common questions',
    headingMuted: 'on capabilities, timelines, and engagement.',
    note: 'Have a specific project in mind? Reach out directly via our contact page or WhatsApp.',
    subheading: 'Frequently asked questions',
    items: [
      {
        question: 'What services does ANE provide?',
        answer:
          'ANE covers seven core areas: 3D Modeling & Visualization, Website & Software Development, SaaS Application Development, AI & Business Automation, Social Media Automation, Digital Marketing & Branding, and IT & Digital Solutions.',
        tone: 'primary' as const,
      },
      {
        question: 'Do you work with startups as well as established enterprises?',
        answer:
          'Yes. We help early-stage founders launch MVPs and brand identities, and partner with growing businesses and enterprises to build custom SaaS, ERP/CRM systems, and AI workflow automation.',
        tone: 'secondary' as const,
      },
      {
        question: 'Can we combine multiple services into one project?',
        answer:
          'Absolutely. Many clients pair a custom website or SaaS platform with 3D product visualization, technical SEO, brand identity, and AI or WhatsApp automation.',
        tone: 'primary' as const,
      },
      {
        question: 'How does your AI & Business Automation service work?',
        answer:
          'We audit repetitive manual processes and build reliable automations using AI agents, n8n workflows, WhatsApp Business integrations, and custom API pipelines.',
        tone: 'secondary' as const,
      },
      {
        question: 'Where is ANE located and do you work remotely?',
        answer:
          'Our studio is based in Kokrajhar (783370), Assam, near Central Institute of Technology, and we collaborate seamlessly with clients across India and worldwide.',
        tone: 'primary' as const,
      },
    ],
  },
  footer: {
    intro:
      'ANE (Anything N Everything) is a creative technology and digital solutions partner delivering 3D visualization, software & SaaS engineering, AI automation, digital marketing, and IT solutions.',
    exploreLinks: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Contact Us', href: '/contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
    copyrightHolder: 'ANE (Anything N Everything)',
  },
} as const;

// Replace `image` paths below with your own 4 images inside `public/images/` (e.g. '/images/slide-1.jpg')
export const HERO_SLIDES = [
  {
    index: '01',
    eyebrow: '01 · 3D Modeling & Visualization',
    headingLead: 'Precision 3D Craft.',
    headingMuted: 'Built for Impact.',
    description:
      'Photorealistic 3D product modeling, studio rendering, motion animation, and interactive product visualization before you manufacture.',
    ctaLabel: 'Explore 3D Services',
    ctaHref: '/services/3d-modeling-visualization',
    image: '/images/work-3dprint.webp',
    imageAlt: '3D product modeling and visualization showcase',
  },
  {
    index: '02',
    eyebrow: '02 · SaaS Application Development',
    headingLead: 'Scalable SaaS.',
    headingMuted: 'Engineered to Grow.',
    description:
      'Custom SaaS platforms, modern web applications, and ERP & CRM systems built with TypeScript for speed and reliability.',
    ctaLabel: 'Explore SaaS & Software',
    ctaHref: '/services/software-saas-development',
    image: '/images/work-websites.webp',
    imageAlt: 'Modern SaaS application interface design',
  },
  {
    index: '03',
    eyebrow: '03 · Business Automation',
    headingLead: 'Smart Automation.',
    headingMuted: 'Zero Manual Bottlenecks.',
    description:
      'AI agents, n8n workflow pipelines, WhatsApp automation, and API integrations that save hours every single day.',
    ctaLabel: 'Explore Automation',
    ctaHref: '/solutions',
    image: '/images/work-automation.webp',
    imageAlt: 'Connected workflow automation network',
  },
  {
    index: '04',
    eyebrow: '04 · Human & Digital Connection',
    headingLead: 'Human Creativity.',
    headingMuted: 'Digital Intelligence.',
    description:
      'Where human vision meets intelligent technology—ANE bridges strategy, design, and AI to turn ideas into digital reality.',
    ctaLabel: 'Explore Our Services',
    ctaHref: '/services',
    image: '/images/service-ai-tools.webp',
    imageAlt: 'Human and digital intelligence connecting',
  },
] as const;

export const CORE_AREAS = [
  '3D Modeling & Visualization',
  'Website & Software Development',
  'SaaS Application Development',
  'AI & Business Automation',
  'Social Media Automation',
  'Digital Marketing & Branding',
  'IT & Digital Solutions',
] as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About ANE',
  headingLead: 'One Partner.',
  headingMuted: 'Endless Possibilities.',
  lead: 'ANE (Anything N Everything) is a multi-disciplinary creative technology and digital solutions company combining 3D design, software engineering, and AI automation under one roof.',
  bodyOne:
    'Founded with the vision of removing vendor fragmentation for startups and growing businesses, we bring creative direction and deep engineering together in one cohesive team.',
  bodyTwo:
    'Operating from Kokrajhar (783370), Assam and collaborating globally, we help ambitious organizations turn ideas into scalable software, immersive 3D experiences, and automated workflows.',
  imageBase: '/images/work-design',
  imageAlt: 'ANE — Anything N Everything creative technology studio',
  gallery: [
    {
      image: '/images/work-design.webp',
      alt: 'ANE — Anything N Everything brand identity showcase',
      caption: 'Brand & Creative Direction',
    },
    {
      image: '/images/work-webapps.webp',
      alt: 'Software and SaaS application engineering',
      caption: 'Software & SaaS Engineering',
    },
    {
      image: '/images/work-automation.webp',
      alt: 'AI agents and business workflow automation',
      caption: 'AI & Workflow Automation',
    },
    {
      image: '/images/work-3dprint.webp',
      alt: '3D product modeling and visualization',
      caption: '3D Modeling & Visualization',
    },
  ],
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
    headline: 'ANE – Anything N Everything. Different Possibilities. One Shared Direction.',
    paragraphs: [
      'Every great business starts with an idea — but turning that idea into a real product often forces founders to juggle separate agencies for 3D design, web development, SaaS engineering, AI automation, and marketing.',
      'We built ANE to change that. Whether you need a single landing page, a custom ERP/CRM system, an AI-powered WhatsApp pipeline, or photorealistic 3D product visuals, we treat every project with the same precision, ownership, and creative care.',
    ],
    signOff: '— Team ANE, Kokrajhar · Assam',
  },
} as const;

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'member-1',
    name: 'Team Member 01',
    role: 'Founder & Creative Director',
    bio: 'Leads product direction, 3D design systems, and brand architecture across every ANE engagement.',
    avatar: '',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    id: 'member-2',
    name: 'Team Member 02',
    role: 'Lead Full-Stack Engineer',
    bio: 'Architects scalable TypeScript web applications, SaaS platforms, and custom ERP/CRM systems.',
    avatar: '',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    id: 'member-3',
    name: 'Team Member 03',
    role: 'AI & Automation Engineer',
    bio: 'Builds reliable AI agents, n8n workflow pipelines, WhatsApp automation, and API integrations.',
    avatar: '',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
] as const;

export const CLIENT_REVIEWS: readonly ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Sample Client 01',
    role: 'Founder',
    company: 'Retail & D2C Brand',
    service: 'Software & SaaS',
    quote:
      'ANE delivered our web platform and internal dashboard with remarkable speed and clarity. Having design and engineering under one roof saved us weeks.',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Sample Client 02',
    role: 'Operations Lead',
    company: 'Growing Service Team',
    service: 'AI & Automation',
    quote:
      'Their n8n and WhatsApp automation workflows eliminated hours of manual lead follow-up every single day. Clean execution from discovery to launch.',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Sample Client 03',
    role: 'Product Manager',
    company: 'Hardware Startup',
    service: '3D Visualization',
    quote:
      'The 3D product models and studio renders gave our launch campaign an international agency finish. Every detail matched our CAD specs.',
    rating: 5,
  },
] as const;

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


export const WORK_ITEMS: readonly WorkItem[] = [
  {
    slug: 'industrial-product-3d-suite',
    title: 'Hardware Product 3D Visualization',
    listTitle: 'Sample Blueprint: Hardware Product 3D Visualization — CAD to studio renders & prototype',
    category: '3D Modeling & Visualization',
    filterKey: '3d',
    description:
      'Sample showcase demonstrating CAD-accurate 3D product modeling, studio lighting renders, and physical prototype validation.',
    outcome: 'Sample · 4K Renders & CAD',
    imageBase: '/images/work-3dprint',
    alt: '3D printer extruder fabricating a precision prototype model on a glass build plate',
    tags: ['3D Modeling', 'Product Rendering', 'Prototyping'],
    serviceSlug: '3d-modeling-visualization',
    tone: 'primary',
    isSample: true,
  },
  {
    slug: 'b2b-saas-operations-portal',
    title: 'Multi-Tenant SaaS & ERP Portal',
    listTitle: 'Sample Blueprint: Multi-Tenant SaaS & ERP Portal — Role-based operations dashboard',
    category: 'Software & SaaS Development',
    filterKey: 'software',
    description:
      'Sample SaaS architecture featuring typed data tables, role-based access, billing workflows, and responsive mobile views.',
    outcome: 'Sample · TypeScript SaaS',
    imageBase: '/images/work-webapps',
    alt: 'Modern web engineering and SaaS application architecture visual',
    tags: ['SaaS', 'TypeScript', 'ERP / CRM'],
    serviceSlug: 'software-saas-development',
    tone: 'secondary',
    isSample: true,
  },
  {
    slug: 'ai-n8n-whatsapp-pipeline',
    title: 'AI Agent & WhatsApp Automation',
    listTitle: 'Sample Blueprint: AI Agent & WhatsApp Automation — Lead capture to CRM sync',
    category: 'AI & Business Automation',
    filterKey: 'automation',
    description:
      'Sample automation blueprint connecting WhatsApp inquiries, AI qualification agents, n8n workflows, and CRM updates.',
    outcome: 'Sample · Zero Manual Handoff',
    imageBase: '/images/work-automation',
    alt: 'Connected hexagon network representing AI agents and n8n workflow automation',
    tags: ['AI Agents', 'n8n', 'WhatsApp API'],
    serviceSlug: 'ai-business-automation',
    tone: 'primary',
    isSample: true,
  },
  {
    slug: 'technical-seo-growth-engine',
    title: 'Technical SEO & Core Web Vitals',
    listTitle: 'Sample Blueprint: Technical SEO & Core Web Vitals — 99 Performance & Schema',
    category: 'Social Media & Digital Marketing',
    filterKey: 'marketing',
    description:
      'Sample technical SEO overhaul delivering structured JSON-LD schema, XML sitemaps, and 99 PageSpeed performance.',
    outcome: 'Sample · 99 PageSpeed Score',
    imageBase: '/images/work-seo',
    alt: 'Google PageSpeed Insights report showing a score of 99 and passing Core Web Vitals',
    tags: ['Technical SEO', 'JSON-LD', 'Core Web Vitals'],
    serviceSlug: 'social-media-digital-marketing',
    tone: 'secondary',
    isSample: true,
  },
  {
    slug: 'minimalist-brand-identity-system',
    title: 'Minimalist Brand Identity System',
    listTitle: 'Sample Blueprint: Minimalist Brand Identity System — Logo geometry & visual guidelines',
    category: 'Social Media & Digital Marketing',
    filterKey: 'marketing',
    description:
      'Sample brand identity system featuring monochrome logo geometry, editorial typography, and digital campaign templates.',
    outcome: 'Sample · Vector & Brand System',
    imageBase: '/images/work-design',
    alt: 'ANE brand identity showcase featuring Anything. Everything. typography and symbol mark',
    tags: ['Brand Identity', 'Design System', 'Content'],
    serviceSlug: 'social-media-digital-marketing',
    tone: 'primary',
    isSample: true,
  },
  {
    slug: 'cloud-web-platform-launch',
    title: 'High-Speed Agency Web Platform',
    listTitle: 'Sample Blueprint: High-Speed Agency Web Platform — Static edge deployment & DNS',
    category: 'IT & Digital Solutions',
    filterKey: 'it',
    description:
      'Sample corporate web platform engineered with semantic HTML, optimized AVIF/WebP assets, and cloud edge hosting.',
    outcome: 'Sample · Sub-50 KB Payload',
    imageBase: '/images/work-websites',
    alt: 'Browser mockup showing a modern visual web design canvas',
    tags: ['Cloud Hosting', 'Edge CDN', 'Web Performance'],
    serviceSlug: 'it-digital-solutions',
    tone: 'secondary',
    isSample: true,
  },
] as const;

export const WORK_FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: '3d', label: '3D Modeling' },
  { key: 'software', label: 'Software & SaaS' },
  { key: 'automation', label: 'AI & Automation' },
  { key: 'marketing', label: 'Marketing & Brand' },
  { key: 'it', label: 'IT Solutions' },
] as const;

