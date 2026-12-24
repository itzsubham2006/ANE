export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export const SITE = {
  name: 'ANE',
  fullName: 'Anything and Everything',
  url: 'https://ane.services',
  locale: 'en_IN',
  title: 'ANE — Anything and Everything | Studio in Kokrajhar, Assam',
  description:
    'Websites, SEO, web apps, automation, brand design, 3D printing, and AI tools built under one studio in Kokrajhar (783370), Assam, near Central Institute of Technology.',
  announcement: 'ANE Studio · Kokrajhar (783370), Assam — 7 services under one roof',
  promptLines: [
    'Build me a fast website for my shop.',
    'Help my business show up on Google.',
    '3D print a prototype of my idea.',
  ] as readonly string[],
  location: {
    city: 'Kokrajhar',
    postalCode: '783370',
    state: 'Assam',
    country: 'India',
    landmark: 'Near Central Institute of Technology',
    fullAddressLines: [
      'ANE (Anything and Everything)',
      'Near Central Institute of Technology',
      'Kokrajhar, 783370',
      'Assam, India',
    ],
  },
  // Fill in your real contact details and social URLs here.
  // No placeholder handles or fake links are invented.
  contact: {
    phoneDisplay: '[6000212823]',
    phoneHref: 'tel:6000212823',
    emailDisplay: '[info@ane.services]',
    emailHref: 'mailto:info@ane.services',
    socials: [
      { label: 'WhatsApp', value: '[Add WhatsApp link]', href: '' },
      { label: 'Social', value: '[Add social link]', href: '' },
    ] as readonly ContactLink[],
    panelTitle: 'Talk to ANE',
    panelIntro: 'Direct contact details only. No forms, no queues.',
    metaLine: 'Kokrajhar (783370) · Assam · Direct studio line',
    ctaHeadingLead: 'Talk to ANE.',
    ctaHeadingAccent: 'Clear scope from day one.',
    ctaMeta: 'Direct email · Direct phone · Kokrajhar, Assam',
    pageTitle: 'Contact ANE | Direct Email & Phone',
    pageHeadlineLead: 'Talk to ANE.',
    pageHeadlineAccent: 'Direct lines only.',
    pageIntro:
      'Reach the studio in Kokrajhar (783370), Assam, near Central Institute of Technology using the email, phone number, or links below.',
  },
  nav: {
    links: [
      { label: 'Services', href: '/#services' },
      { label: 'Work', href: '/#work' },
      { label: 'Reviews', href: '/#reviews' },
    ],
    ctaLabel: 'Start a project',
  },
  hero: {
    paragraph:
      'Websites, SEO, web apps, automation, brand design, 3D printing, and AI tools under one studio',
    primaryCta: 'Talk to ANE',
    originLine: 'Website from Kokrajhar(783370) Assam',
  },
  stripItems: [
    { label: 'Websites & SEO', tone: 'primary' as const },
    { label: 'Web Apps & Automation', tone: 'secondary' as const },
    { label: 'Logo & Poster Design', tone: 'primary' as const },
    { label: '3D Printing & AI Tools', tone: 'secondary' as const },
  ],
  servicesSection: {
    eyebrow: 'What we do',
    headingLead: 'Five plus services.',
    headingMuted: 'Seven disciplines, one studio.',
    introPrefix:
      'Every project runs out of our studio in Kokrajhar (783370), Assam, near Central Institute of Technology. Explore the full index on our ',
    introLink: { label: 'services page', href: '/services' },
    introSuffix: ' or start directly with ',
    introLinkTwo: { label: '3D printing', href: '/services/3d-printing' },
    introEnd: ', web development, or AI tooling.',
    actionCard: {
      index: '+',
      title: 'Start a project',
      summary:
        'Combine web, search, brand design, 3D printing, or automation into one practical scope.',
      meta: 'Talk to ANE',
    },
    extraCostNote:
      'Note: For web applications, domain, hosting, and ongoing maintenance cost extra. USD equivalents are approximate at ₹92.87 = $1 USD.',
    pricingHeading: 'Indicative pricing',
    pricingItems: [
      {
        index: '01',
        service: 'Monthly handling of web application',
        inr: '₹500 / month',
        usd: '~$5 / month',
        note: 'Ongoing handling',
      },
      {
        index: '02',
        service: 'Static website',
        inr: '₹5,000–₹10,000',
        usd: '~$54–$108',
        note: 'As per requirements',
      },
      {
        index: '03',
        service: 'SEO (Search Engine Optimization) + social media handling (3 months)',
        inr: '₹5,000+',
        usd: '~$54+',
        note: '3-month package',
      },
      {
        index: '04',
        service: 'Web application',
        inr: '₹12,000–₹18,000',
        usd: '~$129–$194',
        note: 'As per requirements',
      },
      {
        index: '05',
        service: 'AI automation',
        inr: '₹40,000–₹1,00,000',
        usd: '~$431–$1,077',
        note: 'Scope-dependent range',
      },
      {
        index: '06',
        service: 'Posters / Logo',
        inr: '₹3,000–₹15,000',
        usd: '~$32–$162',
        note: 'Print & brand design',
      },
    ],
  },
  reviewsSection: {
    eyebrow: 'Reviews',
    headingLead: 'Client reviews.',
    emptyMessage: 'Reviews will appear here',
  },
  processSection: {
    eyebrow: 'How we work',
    headingLead: 'Four steps.',
    headingMuted: 'Clear scope and clean execution from brief to handoff.',
    intro:
      'Whether you meet us near Central Institute of Technology in Kokrajhar or coordinate remotely, every build follows the same four-stage workflow.',
    steps: [
      {
        index: '01',
        title: 'Scope',
        body: 'Outline your goal, constraints, and required deliverables over a direct call or email. We confirm the scope before work begins.',
      },
      {
        index: '02',
        title: 'Design',
        body: 'Layout hierarchy, typography, brand assets, or CAD geometry are reviewed early so the final output matches the brief.',
      },
      {
        index: '03',
        title: 'Build',
        body: 'We develop fast code, configured automations, print-ready artwork, or sliced 3D models with tight tolerances.',
      },
      {
        index: '04',
        title: 'Deliver',
        body: 'Final deployment, metadata and sitemap checks, source handoff, or inspected physical prints ready for use.',
      },
    ],
  },
  studioSection: {
    eyebrow: 'Kokrajhar · 783370 · Assam',
    headingLead: 'Based in Kokrajhar.',
    headingMuted: 'Meet near CIT if you are local.',
    lead: 'Our studio operates from Kokrajhar (783370), Assam, near Central Institute of Technology. Local businesses, founders, and teams can collaborate directly or coordinate remotely.',
    bodyOne:
      'Because websites, technical SEO, web applications, automation, logo and poster design, 3D printing, and AI tools all happen under one roof, nothing gets lost between separate vendors.',
    bodyTwo:
      'Start with a single build such as a fast static website or a batch of custom 3D printed parts, then expand into search, internal web tools, or workflow automation when needed.',
  },
  workSection: {
    eyebrow: 'Selected capabilities',
    headingLead: 'Built for real work,',
    headingMuted: 'across screens, systems, and print.',
    allLinkLabel: 'All work →',
    allLinkHref: '/work',
  },
  marqueeSection: {
    eyebrow: 'Capabilities',
    stat: '7 core disciplines',
    rowOne: [
      'Websites',
      'Technical SEO',
      'Web Apps',
      'Automation',
      'Logo Design',
      'Poster Print',
      '3D Printing',
      'AI Tools',
    ],
    rowTwo: [
      'Static Speed',
      'Semantic HTML',
      'Schema & Sitemap',
      'API Pipelines',
      'Vector Marks',
      'CAD Slicing',
      'Prompt Systems',
      'Kokrajhar · 783370',
    ],
  },
  faqSection: {
    eyebrow: 'FAQ',
    headingLead: 'Common questions',
    headingMuted: 'on scope, delivery, and services.',
    note: 'Have something specific to build or print? Reach out directly by email or phone.',
    subheading: 'Questions before we talk',
    items: [
      {
        question: 'What services does ANE offer?',
        answer:
          'We cover seven disciplines under one studio: websites, SEO, web applications, automation, logo and poster design, 3D printing, and AI tools.',
        tone: 'primary' as const,
      },
      {
        question: 'Where is ANE located?',
        answer:
          'We are based in Kokrajhar (783370), Assam, near Central Institute of Technology, and work with both local and remote teams.',
        tone: 'secondary' as const,
      },
      {
        question: 'Can multiple services be combined in one project?',
        answer:
          'Yes. Projects often pair a website with technical SEO, brand identity, automation, or custom AI tools—or combine design with 3D printed prototypes.',
        tone: 'primary' as const,
      },
      {
        question: 'How does 3D printing work?',
        answer:
          'Share your CAD file, STL mesh, or exact dimensions by email or phone. We review printability, layer tolerance, and material before fabrication.',
        tone: 'secondary' as const,
      },
      {
        question: 'How do I start a project with ANE?',
        answer:
          'Click any Talk to ANE or Book a call button to open our direct contact panel with email, phone, and link details. There are no forms to fill out.',
        tone: 'primary' as const,
      },
    ],
  },
  footer: {
    exploreLinks: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Work', href: '/work' },
      { label: 'Process', href: '/#process' },
      { label: 'Studio', href: '/#studio' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/contact' },
    ],
    copyrightHolder: 'ANE (Anything and Everything)',
  },
} as const;
