export type ServiceCategory = 'Digital' | 'Automation' | '3D & Craft';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  deliverables: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    title: 'Search Engine Optimization (SEO)',
    category: 'Digital',
    summary:
      'Technical audits, on-page structure, and search visibility improvements built to help customers find your business.',
    deliverables: [
      'Site structure & technical SEO audit',
      'Keyword & search intent mapping',
      'Metadata, schema, and speed tuning',
    ],
  },
  {
    id: 'websites',
    index: '02',
    title: 'Custom Website Development',
    category: 'Digital',
    summary:
      'Responsive, accessible websites tailored to your brand and business goals—from landing pages to full web apps.',
    deliverables: [
      'Mobile-first responsive design',
      'Clean frontend & backend integration',
      'Deployment & domain setup',
    ],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Business Automation',
    category: 'Automation',
    summary:
      'Streamline repetitive workflows, lead capture, notifications, and internal operations so your team saves time.',
    deliverables: [
      'Workflow mapping & bottleneck review',
      'API, CRM, and spreadsheet integrations',
      'Automated reporting & alerts',
    ],
  },
  {
    id: '3d-painting',
    index: '04',
    title: '3D Painting',
    category: '3D & Craft',
    summary:
      'Detailed 3D painting and surface finishing tailored to client specifications, models, and custom visual concepts.',
    deliverables: [
      'Custom color & finish planning',
      'Layered 3D painting & detailing',
      'Progress previews & final delivery',
    ],
  },
];
