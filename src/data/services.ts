export type ServiceCategory = 'Digital' | 'Automation' | '3D & Craft';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: ServiceCategory;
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
    id: '3d-painting',
    index: '04',
    title: '3D Painting',
    category: '3D & Craft',
    summary:
      'Detailed 3D painting and surface finishing tailored to client specifications, models, and custom visual concepts.',
    idealFor: 'Clients seeking custom 3D painted models, surfaces, or bespoke visual finishes.',
    deliverables: [
      'Custom color & finish planning',
      'Layered 3D painting & detailing',
      'Progress previews & final delivery',
    ],
    process: [
      'Review model specifications, reference concepts, and finish goals.',
      'Plan palette, layering, and surface preparation.',
      'Execute detailed 3D painting with progress check-ins before delivery.',
    ],
  },
];
