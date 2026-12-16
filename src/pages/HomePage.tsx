import { FaqSection } from '../components/FaqSection/FaqSection';
import { FeaturesPanel } from '../components/FeaturesPanel/FeaturesPanel';
import { MarqueeHero, type ShowcaseImage } from '../components/MarqueeHero/MarqueeHero';

const SHOWCASE_ITEMS: ShowcaseImage[] = [
  { src: '/showcase/seo.svg', alt: 'Search Engine Optimization service card' },
  { src: '/showcase/websites.svg', alt: 'Custom Website Development service card' },
  { src: '/showcase/automation.svg', alt: 'Business Automation service card' },
  { src: '/images/3d_printing_1.jpg', alt: '3D Printing service card' },
  { src: '/images/SEO_1.png', alt: 'Technical SEO and search visibility card' },
  { src: '/images/web_dev_1.webp', alt: 'Responsive web engineering card' },
  { src: '/images/AI_automation_1.webp', alt: 'Workflow automation card' },
  { src: '/images/3d_printing_2.webp', alt: 'Custom 3D printing card' },
];

export function HomePage() {
  return (
    <>
      <MarqueeHero
        tagline="Anything and Everything — Built to Order"
        description="ANE delivers SEO, custom websites, business automation, and 3D printing tailored to what your project actually needs."
        ctaText="Start a request"
        ctaTo="/request"
        secondaryText="Explore services"
        secondaryTo="/services"
        images={SHOWCASE_ITEMS}
      />
      <FeaturesPanel />
      <FaqSection />
    </>
  );
}
