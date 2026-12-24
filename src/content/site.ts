export interface NavDropdownGroup {
  heading: string;
  links: readonly { label: string; href: string }[];
}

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
  statusBadge: 'Kokrajhar · 783370 · Assam',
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
    servicesGroups: [
      {
        heading: 'Web & Systems',
        links: [
          { label: 'Websites', href: '/services/websites' },
          { label: 'SEO', href: '/services/seo' },
          { label: 'Web applications', href: '/services/web-apps' },
          { label: 'Automation', href: '/services/automation' },
        ],
      },
      {
        heading: 'Design, Print & AI',
        links: [
          { label: 'Logo & poster design', href: '/services/logo-poster-design' },
          { label: '3D printing', href: '/services/3d-printing' },
          { label: 'AI tools', href: '/services/ai-tools' },
        ],
      },
    ] as readonly NavDropdownGroup[],
    servicesFooterLink: { label: 'All services →', href: '/services' },
    links: [
      { label: 'Work', href: '/work' },
      { label: 'Process', href: '/#process' },
      { label: 'Studio', href: '/#studio' },
      { label: 'FAQ', href: '/#faq' },
    ],
    ctaLabel: 'Book a call',
  },
  hero: {
    headlineLead: 'Anything & Everything,',
    headlineAccent: 'Built',
    paragraph:
      'Websites, SEO, web apps, automation, brand design, 3D printing, and AI tools under one studio',
    primaryCta: 'Talk to ANE',
    secondaryCta: { label: 'See the work', href: '/work' },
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
    summary: 'Websites, SEO, web apps, automation, brand design, 3D printing, and AI tools.',
    exploreLinks: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Work', href: '/work' },
      { label: 'Process', href: '/#process' },
      { label: 'Studio', href: '/#studio' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/contact' },
    ],
    servicesHeading: 'Disciplines',
    serviceGroups: [
      {
        title: 'Web',
        links: [
          { label: 'Websites', href: '/services/websites' },
          { label: 'SEO', href: '/services/seo' },
        ],
      },
      {
        title: 'Applications',
        links: [{ label: 'Web applications', href: '/services/web-apps' }],
      },
      {
        title: 'Automation',
        links: [{ label: 'Workflow automation', href: '/services/automation' }],
      },
      {
        title: 'Design & Print',
        links: [
          { label: 'Logo & poster design', href: '/services/logo-poster-design' },
          { label: '3D printing', href: '/services/3d-printing' },
        ],
      },
      {
        title: 'AI',
        links: [{ label: 'AI tools', href: '/services/ai-tools' }],
      },
    ],
    allServicesLabel: 'All services →',
    copyrightHolder: 'ANE (Anything and Everything)',
  },
} as const;
