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
  category:
    | '3D Modeling & Visualization'
    | 'Software & SaaS Development'
    | 'AI & Business Automation'
    | 'Social Media & Digital Marketing'
    | 'IT & Digital Solutions';
  summary: string;
  meta: string;
  badge: string;
  priceInr: string;
  priceUsd?: string;
  priceNote?: string;
  tone: 'primary' | 'secondary';
  subServices: readonly string[];
  images: readonly ServiceImage[];
  deliverables: readonly string[];
  process: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    index: '01',
    slug: '3d-modeling-visualization',
    title: '3D Modeling & Visualization',
    shortTitle: '3D Modeling & Visualization',
    category: '3D Modeling & Visualization',
    summary:
      'High-precision 3D product modeling, photorealistic rendering, motion animation, and interactive product visualization.',
    meta: '3D & Visuals',
    badge: '3D Studio',
    priceInr: 'Custom quote',
    priceUsd: 'By scope & complexity',
    priceNote: 'Product modeling, rendering & animation',
    tone: 'primary',
    subServices: [
      '3D Product Modeling',
      '3D Rendering',
      '3D Animation',
      'Product Visualization',
    ],
    images: [
      {
        imageBase: '/images/work-3dprint',
        alt: 'Precision 3D model fabrication and physical prototyping showcase',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-3dprint-machine',
        alt: 'Enclosed 3D prototyping chamber with finished model',
        width: 800,
        height: 800,
      },
    ],
    deliverables: [
      'Clean topology 3D models ready for web, marketing, or fabrication',
      'Studio-lit photorealistic product renders and turntables',
      '3D explainer animations and interactive web-ready assets',
    ],
    process: [
      'Review CAD drawings, reference photos, or product dimensions.',
      'Model geometry, materials, and studio lighting setups.',
      'Render high-resolution stills, animations, or WebGL-ready files.',
    ],
  },
  {
    index: '02',
    slug: 'software-saas-development',
    title: 'Software & SaaS Development',
    shortTitle: 'Software & SaaS',
    category: 'Software & SaaS Development',
    summary:
      'Custom websites, scalable SaaS applications, ERP & CRM systems, and high-performance web applications built with TypeScript.',
    meta: 'Engineering',
    badge: 'Software & SaaS',
    priceInr: '₹12,000–₹18,000+',
    priceUsd: '~$129–$194+ USD',
    priceNote: 'Static websites from ₹5,000 · Custom SaaS scoped by features',
    tone: 'secondary',
    subServices: [
      'Website Development',
      'Custom Software Development',
      'SaaS Applications',
      'ERP & CRM Systems',
      'Web Applications',
    ],
    images: [
      {
        imageBase: '/images/work-webapps',
        alt: 'Modern web engineering and SaaS application architecture visual',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/work-websites',
        alt: 'Responsive website interface design showcase',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Responsive websites, SaaS dashboards, and multi-tenant web apps',
      'Custom ERP, CRM, and internal operations software',
      'Clean TypeScript architecture, API design, and SEO-ready markup',
    ],
    process: [
      'Define user journeys, data models, and system architecture.',
      'Build modular frontend and backend components with strict typing.',
      'Verify performance, security, accessibility, and production deployment.',
    ],
  },
  {
    index: '03',
    slug: 'ai-business-automation',
    title: 'AI & Business Automation',
    shortTitle: 'AI & Automation',
    category: 'AI & Business Automation',
    summary:
      'Intelligent AI agents, n8n workflow automation, WhatsApp automation, and end-to-end API integrations that eliminate manual bottlenecks.',
    meta: 'AI & Workflows',
    badge: 'Automation',
    priceInr: '₹40,000–₹1,00,000',
    priceUsd: '~$431–$1,077 USD',
    priceNote: 'Scoped to workflow complexity & integrations',
    tone: 'primary',
    subServices: [
      'AI Agents',
      'n8n Workflow Automation',
      'Business Process Automation',
      'WhatsApp Automation',
      'API Integrations',
    ],
    images: [
      {
        imageBase: '/images/work-automation',
        alt: 'Connected automation network representing n8n workflows and API pipelines',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-ai-tools',
        alt: 'AI agent interface representing intelligent business automation',
        width: 612,
        height: 382,
      },
    ],
    deliverables: [
      'Custom AI agents for support, lead qualification, and internal ops',
      'n8n workflows connecting CRMs, sheets, webhooks, and notifications',
      'Automated WhatsApp messaging flows and reliable API bridges',
    ],
    process: [
      'Audit repetitive operational steps and data handoffs.',
      'Design fault-tolerant automation pipelines with human-in-the-loop guardrails.',
      'Test edge cases, deploy monitoring, and hand over clear documentation.',
    ],
  },
  {
    index: '04',
    slug: 'social-media-digital-marketing',
    title: 'Social Media & Digital Marketing',
    shortTitle: 'Marketing & Brand',
    category: 'Social Media & Digital Marketing',
    summary:
      'Technical SEO, social media management and automation, digital advertising, content creation, and minimalist brand identity design.',
    meta: 'Growth & Brand',
    badge: 'Marketing',
    priceInr: '₹5,000+',
    priceUsd: '~$54+ USD',
    priceNote: 'SEO & social packages · Brand identity ₹3,000–₹15,000',
    tone: 'secondary',
    subServices: [
      'Social Media Management',
      'Social Media Automation',
      'SEO Services',
      'Digital Advertising',
      'Content Creation',
      'Brand Identity Design',
    ],
    images: [
      {
        imageBase: '/images/work-seo',
        alt: 'PageSpeed Insights 99 score and technical SEO performance report',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/work-design',
        alt: 'ANE brand identity and visual design showcase',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Technical SEO audits, structured data, and search growth',
      'Automated social publishing pipelines and campaign creatives',
      'Minimalist brand identity systems, vector logos, and ad assets',
    ],
    process: [
      'Audit brand positioning, search visibility, and audience channels.',
      'Establish cohesive visual identity, content calendar, and SEO structure.',
      'Execute campaigns, automate distribution, and track conversion metrics.',
    ],
  },
  {
    index: '05',
    slug: 'it-digital-solutions',
    title: 'IT & Digital Solutions',
    shortTitle: 'IT & Cloud',
    category: 'IT & Digital Solutions',
    summary:
      'Reliable cloud infrastructure, domain and hosting setup, technical consulting, digital transformation, and ongoing IT support.',
    meta: 'Infrastructure',
    badge: 'IT Solutions',
    priceInr: '₹500 / month+',
    priceUsd: '~$5 / month+',
    priceNote: 'Managed handling & custom consulting',
    tone: 'primary',
    subServices: [
      'Cloud Solutions',
      'Domain & Hosting',
      'Technical Consulting',
      'Digital Transformation',
      'IT Support',
    ],
    images: [
      {
        imageBase: '/images/service-websites-2',
        alt: 'Collaborative cloud and digital workspace interface',
        width: 800,
        height: 500,
      },
      {
        imageBase: '/images/service-seo-search',
        alt: 'Digital presence and domain infrastructure check',
        width: 800,
        height: 500,
      },
    ],
    deliverables: [
      'Cloud deployment, DNS, SSL, and domain management',
      'Technology roadmap and digital transformation consulting',
      'Ongoing uptime monitoring, backups, and technical support',
    ],
    process: [
      'Assess existing infrastructure, security posture, and bottlenecks.',
      'Architect reliable cloud hosting and streamlined digital workflows.',
      'Provide proactive maintenance, updates, and responsive support.',
    ],
  },
] as const;

