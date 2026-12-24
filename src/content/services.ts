export interface ServiceImage {
  imageBase: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ServiceItem {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Web & Search' | 'Software & Systems' | 'Design, Print & AI';
  summary: string;
  meta: string;
  badge: string;
  priceInr: string;
  priceUsd?: string;
  priceNote?: string;
  tone: 'primary' | 'secondary';
  images: readonly ServiceImage[];
  deliverables: readonly string[];
  process: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    index: '01',
    slug: 'websites',
    title: 'Websites',
    shortTitle: 'Websites',
    category: 'Web & Search',
    summary:
      'Fast static and marketing websites structured around clean typography, semantic HTML, and responsive grids.',
    meta: 'Static & fast',
    badge: 'Performance',
    priceInr: '₹5,000–₹10,000',
    priceUsd: '~$54–$108 USD',
    priceNote: 'As per requirements',
    tone: 'primary',
    images: [
      {
        imageBase: '/images/work-websites',
        alt: 'Browser mockup showing a modern visual web design canvas on a blue-to-pink gradient backdrop',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-websites-2',
        alt: 'Browser mockup showing a collaborative interface design layout on a blue-to-pink gradient backdrop',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Responsive layouts from 360px to 1920px',
      'Clean semantic HTML, CSS, and minimal JS',
      'Open Graph metadata, sitemap, and deployment',
    ],
    process: [
      'Map page sections, content hierarchy, and mobile breakpoints.',
      'Build reusable components with strict 4px spacing and hard-edge styling.',
      'Audit speed, contrast, keyboard focus, and cross-viewport rendering.',
    ],
  },
  {
    index: '02',
    slug: 'seo',
    title: 'SEO',
    shortTitle: 'SEO',
    category: 'Web & Search',
    summary:
      'Technical structure, crawlability, metadata, structured data, and speed tuning built for search engines and AI answers.',
    meta: 'Technical & local',
    badge: 'Search',
    priceInr: '₹5,000+',
    priceUsd: '~$54+ USD',
    priceNote: 'SEO + social media handling (3 months)',
    tone: 'secondary',
    images: [
      {
        imageBase: '/images/work-seo',
        alt: 'Google PageSpeed Insights report showing a score of 99 and passing Core Web Vitals',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-seo-search',
        alt: 'Laptop displaying Google search autocomplete suggestions for a business query',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Technical crawl, heading, and link audit',
      'Meta descriptions, canonical tags, and XML sitemap',
      'Local search groundwork for Kokrajhar and Assam',
    ],
    process: [
      'Review indexing status, semantic structure, and Core Web Vitals.',
      'Align titles, descriptions, and schema with search intent.',
      'Ship clean markup fixes ready for search crawling.',
    ],
  },
  {
    index: '03',
    slug: 'web-apps',
    title: 'Web Applications',
    shortTitle: 'Web Apps',
    category: 'Software & Systems',
    summary:
      'Focused browser tools and web applications built with strict TypeScript. Domain, hosting, and maintenance cost extra.',
    meta: 'Custom build',
    badge: 'Engineering',
    priceInr: '₹12,000–₹18,000',
    priceUsd: '~$129–$194 USD',
    priceNote: 'As per requirements · Monthly handling ₹500 (~$5 USD)',
    tone: 'primary',
    images: [
      {
        imageBase: '/images/work-webapps',
        alt: 'WEB typography artwork composed of modern web engineering terms',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Typed frontend architecture and state flows',
      'Accessible tables, filters, and interactive views',
      'Clear loading, empty, and error state handling',
    ],
    process: [
      'Define user workflows, inputs, and edge cases.',
      'Implement small modular components with minimal dependencies.',
      'Verify responsiveness, accessibility, and production build size.',
    ],
  },
  {
    index: '04',
    slug: 'automation',
    title: 'Automation',
    shortTitle: 'Automation',
    category: 'Software & Systems',
    summary:
      'Practical workflow automations connecting spreadsheets, webhooks, alerts, and repetitive operational steps.',
    meta: 'Workflow ops',
    badge: 'Systems',
    priceInr: '₹40,000–₹1,00,000',
    priceUsd: '~$431–$1,077 USD',
    priceNote: 'AI automation range',
    tone: 'secondary',
    images: [
      {
        imageBase: '/images/work-automation',
        alt: 'Hand interacting with a connected hexagon network representing automation workflows',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Manual workflow audit and bottleneck mapping',
      'API, webhook, and scheduled task integrations',
      'Simple runbooks for ongoing operation',
    ],
    process: [
      'Document repeated tasks and handoff points.',
      'Connect tools with validation and failure handling.',
      'Verify end-to-end runs and hand over documentation.',
    ],
  },
  {
    index: '05',
    slug: 'logo-poster-design',
    title: 'Logo & Poster Design',
    shortTitle: 'Logo & Posters',
    category: 'Design, Print & AI',
    summary:
      'Geometric brand marks, identity systems, and print-ready posters crafted with disciplined grids and sharp hierarchy.',
    meta: 'Brand & print',
    badge: 'Identity',
    priceInr: '₹3,000–₹15,000',
    priceUsd: '~$32–$162 USD',
    priceNote: 'Posters & logo design',
    tone: 'primary',
    images: [
      {
        imageBase: '/images/work-design',
        alt: 'ANE brand identity showcase featuring Anything. Everything. typography and symbol mark',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-design-app',
        alt: 'ANE mobile app icon concept mockup on a smartphone home screen',
        width: 960,
        height: 431,
      },
    ],
    deliverables: [
      'Vector brand marks in SVG and PNG formats',
      'Light, dark, and monochrome mark variants',
      'Print-ready poster layouts and export specs',
    ],
    process: [
      'Establish visual direction, proportion, and typography.',
      'Refine mark geometry across favicon and display sizes.',
      'Deliver organized vector and print files.',
    ],
  },
  {
    index: '06',
    slug: '3d-printing',
    title: '3D Printing',
    shortTitle: '3D Printing',
    category: 'Design, Print & AI',
    summary:
      'Custom 3D printed prototypes, enclosures, brackets, and small-batch physical parts fabricated to exact dimensions.',
    meta: 'Rapid fabrication',
    badge: 'Hardware',
    priceInr: 'Custom quote',
    priceUsd: 'By size & material',
    tone: 'secondary',
    images: [
      {
        imageBase: '/images/work-3dprint',
        alt: '3D printer extruder printing a red brick tower model on a glass build plate',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-3dprint-machine',
        alt: 'Enclosed black 3D printer displaying a finished prototype model inside the build chamber',
        width: 800,
        height: 800,
      },
    ],
    deliverables: [
      'STL/CAD printability and tolerance check',
      'Material, infill, and layer-height configuration',
      'Inspected, finished physical parts',
    ],
    process: [
      'Review supplied 3D files or dimensional sketches.',
      'Tune orientation, supports, and slicer parameters.',
      'Print, inspect fitment, and prepare for handoff in Kokrajhar.',
    ],
  },
  {
    index: '07',
    slug: 'ai-tools',
    title: 'AI Tools',
    shortTitle: 'AI Tools',
    category: 'Design, Print & AI',
    summary:
      'Lightweight AI utilities, structured prompt workflows, and practical assistants tailored to everyday studio and business tasks.',
    meta: 'Applied AI',
    badge: 'Tooling',
    priceInr: 'Custom quote',
    priceUsd: 'Scoped with AI automation',
    tone: 'primary',
    images: [
      {
        imageBase: '/images/service-ai-tools',
        alt: 'Robotic hand touching a luminous glass interface symbolizing practical AI tools',
        width: 612,
        height: 382,
      },
    ],
    deliverables: [
      'Scoped use-case definition and model selection',
      'Structured prompt and document pipelines',
      'Clean interfaces with clear output guardrails',
    ],
    process: [
      'Pinpoint tasks where automation or AI saves real effort.',
      'Build grounded workflows with predictable outputs.',
      'Validate accuracy and failure cases before rollout.',
    ],
  },
] as const;
