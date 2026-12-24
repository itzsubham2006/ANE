export interface WorkItem {
  slug: string;
  title: string;
  listTitle: string;
  category: string;
  outcome: string;
  imageBase: string;
  alt: string;
  tags: readonly string[];
  serviceSlug: string;
  tone: 'primary' | 'secondary';
}

export const WORK_ITEMS: readonly WorkItem[] = [
  {
    slug: 'websites',
    title: 'Web Design & Static Sites',
    listTitle: 'Web Design & Static Sites — Lean multi-page grid built for mobile speed',
    category: 'Websites · Responsive Grid',
    outcome: 'Under 50 KB JS',
    imageBase: '/images/work-websites',
    alt: 'Browser mockup showing a modern visual web design canvas on a blue-to-pink gradient backdrop',
    tags: ['Astro', 'Semantic HTML', 'Mobile-First'],
    serviceSlug: 'websites',
    tone: 'primary',
  },
  {
    slug: 'seo',
    title: 'Search & Schema Blueprint',
    listTitle: 'Search & Schema Blueprint — Clean crawl hierarchy and metadata foundation',
    category: 'SEO · Technical Audit',
    outcome: 'Structured & crawlable',
    imageBase: '/images/work-seo',
    alt: 'Google PageSpeed Insights report showing a score of 99 and passing Core Web Vitals',
    tags: ['Meta Tags', 'Sitemap XML', 'Core Web Vitals'],
    serviceSlug: 'seo',
    tone: 'secondary',
  },
  {
    slug: 'web-apps',
    title: 'Web Applications & Stacks',
    listTitle: 'Web Applications & Stacks — Modular browser apps built with modern web tech',
    category: 'Web Apps · Engineering',
    outcome: 'Typed & modular',
    imageBase: '/images/work-webapps',
    alt: 'WEB typography artwork composed of HTML, CSS, JavaScript, SEO, and responsive design terms',
    tags: ['TypeScript', 'Modular UI', 'State Flows'],
    serviceSlug: 'web-apps',
    tone: 'primary',
  },
  {
    slug: 'automation',
    title: 'Connected Workflow Pipeline',
    listTitle: 'Connected Workflow Pipeline — Automated handoffs across scripts and APIs',
    category: 'Automation · Integrations',
    outcome: 'Zero manual steps',
    imageBase: '/images/work-automation',
    alt: 'Hand interacting with a connected hexagon network representing automation and systems',
    tags: ['Webhooks', 'APIs', 'Reporting'],
    serviceSlug: 'automation',
    tone: 'secondary',
  },
  {
    slug: 'logo-poster-design',
    title: 'ANE Identity & Posters',
    listTitle: 'ANE Identity & Posters — Hard-edge brand marks and print-ready layouts',
    category: 'Logo & Poster · Print',
    outcome: 'SVG & print ready',
    imageBase: '/images/work-design',
    alt: 'ANE brand identity showcase featuring Anything. Everything. typography and the ANE symbol mark',
    tags: ['Vector Marks', 'Poster Grid', 'Print Specs'],
    serviceSlug: 'logo-poster-design',
    tone: 'primary',
  },
  {
    slug: '3d-printing',
    title: 'Prototype Fabrication',
    listTitle: 'Prototype Fabrication — Layered enclosures and custom parts printed in-studio',
    category: '3D Printing · Prototyping',
    outcome: '0.2 mm layers',
    imageBase: '/images/work-3dprint',
    alt: '3D printer extruder printing a red brick tower model on a glass build plate',
    tags: ['CAD Review', 'Slicing', 'Physical Parts'],
    serviceSlug: '3d-printing',
    tone: 'secondary',
  },
] as const;

export const WORK_CATEGORIES = [
  'Websites',
  'SEO',
  'Web Apps',
  'Automation',
  'Logo & Poster Design',
  '3D Printing',
  'AI Tools',
] as const;
