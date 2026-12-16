export type ServiceCategory = 'Digital' | 'Automation' | '3D & Craft';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: ServiceCategory;
  image: string;
  gallery: string[];
  summary: string;
  idealFor: string;
  deliverables: string[];
  process: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    title: 'Search Engine Optimization (SEO)',
    category: 'Digital',
    image: '/images/SEO_1.png',
    gallery: ['/images/SEO_1.png', '/images/SEO_2.webp'],
    summary:
      'Technical audits, on-page structure, and search visibility improvements built to help customers find your business.',
    idealFor: 'Businesses and creators looking to improve organic search visibility and site health.',
    deliverables: [
      'Site structure & technical SEO audit',
      'Keyword & search intent mapping',
      'Metadata, schema, and speed tuning',
    ],
    process: [
      'Audit current crawlability, indexing, and page performance.',
      'Align page structure, headings, and metadata with target search intent.',
      'Deliver clear implementation fixes and ongoing tracking guidance.',
    ],
  },
  {
    id: 'websites',
    index: '02',
    title: 'Custom Website Development',
    category: 'Digital',
    image: '/images/web_dev_1.webp',
    gallery: ['/images/web_dev_1.webp', '/images/web_dev_2.webp'],
    summary:
      'Responsive, accessible websites tailored to your brand and business goals—from landing pages to full web apps.',
    idealFor: 'Companies and startups needing a fast, custom-built web presence.',
    deliverables: [
      'Mobile-first responsive design',
      'Clean frontend & backend integration',
      'Deployment & domain setup',
    ],
    process: [
      'Define pages, user flows, and content structure.',
      'Build responsive, accessible components with clean code.',
      'Test across mobile, tablet, and desktop viewports before launch.',
    ],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Business Automation',
    category: 'Automation',
    image: '/images/AI_automation_1.webp',
    gallery: ['/images/AI_automation_1.webp'],
    summary:
      'Streamline repetitive workflows, lead capture, notifications, and internal operations so your team saves time.',
    idealFor: 'Teams spending too much manual effort on data entry, routing, or reporting.',
    deliverables: [
      'Workflow mapping & bottleneck review',
      'API, CRM, and spreadsheet integrations',
      'Automated reporting & alerts',
    ],
    process: [
      'Map your current manual workflow and identify repetitive steps.',
      'Connect your existing tools, forms, and spreadsheets reliably.',
      'Verify error handling and hand over clear documentation.',
    ],
  },
  {
    id: '3d-printing',
    index: '04',
    title: '3D Printing',
    category: '3D & Craft',
    image: '/images/3d_printing_1.jpg',
    gallery: [
      '/images/3d_printing_1.jpg',
      '/images/3d_printing_2.webp',
      '/images/3d_printing_3.webp',
      '/images/3d_printing_4.webp',
    ],
    summary:
      'Precision 3D printing and custom fabrication tailored to client models, prototypes, and functional parts.',
    idealFor: 'Clients seeking custom 3D printed models, prototypes, or bespoke physical parts.',
    deliverables: [
      'Model review & printability check',
      'Material, layer, and infill tuning',
      'Post-processing & final delivery',
    ],
    process: [
      'Review 3D model files, dimensions, and material requirements.',
      'Prepare slicing, supports, and print settings for clean tolerances.',
      'Print, inspect, and finish parts before delivery.',
    ],
  },
];
