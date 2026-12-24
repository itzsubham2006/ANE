export const SITE = {
  name: 'ANE',
  fullName: 'Anything and Everything',
  description:
    'ANE builds websites, SEO, web apps, automation, logo and poster design, 3D printing, and AI tools.',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact', href: '/contact' },
  ],
  hero: {
    line1: 'Anything &',
    line2: 'Everything, Built',
    sub1: 'Websites, SEO, web apps, automation, brand design,',
    sub2: '3D printing, and AI tools under one studio.',
    primaryCta: { label: 'Explore Services', href: '/services' },
    secondaryCta: { label: 'Contact ANE', href: '/contact' },
    videoSrc:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4',
  },
  capabilities: [
    'Web & SEO',
    'Web Apps',
    'Automation & AI',
    '3D & Design',
  ],
  faqs: [
    {
      id: 'scope',
      question: 'What services does ANE provide?',
      answer:
        'We build websites, technical SEO, web apps, business automation, logo and poster design, 3D printed parts, and practical AI tools.',
    },
    {
      id: 'combine',
      question: 'Can we combine multiple services in one project?',
      answer:
        'Yes. Most clients pair a custom website or web app with technical SEO, brand design, or workflow automation.',
    },
    {
      id: '3d',
      question: 'How does 3D printing work?',
      answer:
        'Share your 3D model files or dimensions via Contact. We review printability, tolerances, and material before printing.',
    },
    {
      id: 'start',
      question: 'How do I get in touch?',
      answer:
        'Use the Contact page to reach us directly by email with your project scope or questions.',
    },
  ],
  contact: {
    heading: 'Start a conversation',
    lead: 'Reach out directly to discuss websites, SEO, web apps, automation, design, 3D printing, or AI tools.',
    email: 'hello@ane.studio',
  },
} as const;
