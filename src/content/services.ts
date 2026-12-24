export interface ServiceEntry {
  number: string;
  slug: string;
  title: string;
  category: 'Web & Search' | 'Systems & AI' | 'Design & Print';
  summary: string;
  deliverables: readonly string[];
  process: readonly string[];
}

export const SERVICES: readonly ServiceEntry[] = [
  {
    number: '01',
    slug: 'websites',
    title: 'Websites',
    category: 'Web & Search',
    summary:
      'Fast, accessible static and marketing websites structured around clear typography and responsive grids.',
    deliverables: [
      'Responsive layouts from 360px up',
      'Clean semantic HTML and CSS',
      'Static hosting and domain setup',
    ],
    process: [
      'Define page structure and written copy.',
      'Build reusable components with strict spacing.',
      'Verify performance, keyboard focus, and mobile viewports.',
    ],
  },
  {
    number: '02',
    slug: 'seo',
    title: 'SEO',
    category: 'Web & Search',
    summary:
      'Technical structure, metadata, crawlability, and page speed improvements that help search engines index your site.',
    deliverables: [
      'Technical and structural site audit',
      'Semantic headings, metadata, and schema',
      'Core Web Vitals and asset optimization',
    ],
    process: [
      'Inspect indexing, broken links, and page speed.',
      'Align page hierarchy and metadata with search intent.',
      'Deliver prioritized technical fixes.',
    ],
  },
  {
    number: '03',
    slug: 'web-apps',
    title: 'Web Apps',
    category: 'Web & Search',
    summary:
      'Focused browser applications built with strict TypeScript, clear state handling, and maintainable architecture.',
    deliverables: [
      'Typed frontend architecture',
      'Accessible forms, tables, and interactive views',
      'Loading, empty, and error state coverage',
    ],
    process: [
      'Map core user workflows and data models.',
      'Implement modular components and client state.',
      'Test edge cases and responsive breakpoints.',
    ],
  },
  {
    number: '04',
    slug: 'automation',
    title: 'Automation',
    category: 'Systems & AI',
    summary:
      'Streamline repetitive operational tasks by connecting forms, spreadsheets, notifications, and internal tools.',
    deliverables: [
      'Workflow mapping and bottleneck review',
      'API and webhook integrations',
      'Automated reporting and status alerts',
    ],
    process: [
      'Document manual steps and handoff points.',
      'Connect tools with reliable error handling.',
      'Hand over clear runbooks for your team.',
    ],
  },
  {
    number: '05',
    slug: 'logo-poster-design',
    title: 'Logo & Poster Design',
    category: 'Design & Print',
    summary:
      'Geometric brand marks, identity systems, and print-ready posters built with restrained grids and crisp hierarchy.',
    deliverables: [
      'Vector brand marks in SVG and PNG',
      'Light and dark mark variations',
      'Print-ready poster layouts',
    ],
    process: [
      'Establish visual direction and proportions.',
      'Refine geometry across small and large sizes.',
      'Export clean vector and print assets.',
    ],
  },
  {
    number: '06',
    slug: '3d-printing',
    title: '3D Printing',
    category: 'Design & Print',
    summary:
      'Precision 3D printed prototypes, enclosures, and custom parts fabricated to your dimensional requirements.',
    deliverables: [
      'Model review and printability check',
      'Material, layer, and infill tuning',
      'Finished physical parts',
    ],
    process: [
      'Review 3D model files and tolerances.',
      'Configure slicing and support geometry.',
      'Print, inspect, and finish before delivery.',
    ],
  },
  {
    number: '07',
    slug: 'ai-tools',
    title: 'AI Tools',
    category: 'Systems & AI',
    summary:
      'Practical AI utilities, document workflows, and prompt-driven assistants tailored to real business tasks.',
    deliverables: [
      'Use-case scoping and tool selection',
      'Structured prompt and retrieval pipelines',
      'Lightweight internal interfaces',
    ],
    process: [
      'Identify tasks where AI saves measurable time.',
      'Build grounded workflows with clear guardrails.',
      'Test output reliability before rollout.',
    ],
  },
] as const;
