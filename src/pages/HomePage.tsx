import { FaqSection } from '../components/FaqSection/FaqSection';
import { FeaturesPanel } from '../components/FeaturesPanel/FeaturesPanel';
import { MarqueeHero, type ShowcaseImage } from '../components/MarqueeHero/MarqueeHero';

const SHOWCASE_ITEMS: ShowcaseImage[] = [
  { src: '/showcase/seo.svg', alt: 'Search Engine Optimization service card' },
  { src: '/showcase/websites.svg', alt: 'Custom Website Development service card' },
  { src: '/showcase/automation.svg', alt: 'Business Automation service card' },
  { src: '/showcase/painting-3d.svg', alt: '3D Painting service card' },
  { src: '/showcase/seo.svg', alt: 'Technical SEO and search visibility card' },
  { src: '/showcase/websites.svg', alt: 'Responsive web engineering card' },
  { src: '/showcase/automation.svg', alt: 'Workflow automation card' },
  { src: '/showcase/painting-3d.svg', alt: 'Custom 3D surface finishing card' },
];

export function HomePage() {
  return (
    <>
      <MarqueeHero
        tagline="Anything and Everything — Built to Order"
        title={
          <>
            Digital Growth &amp;
            <br />
            3D Craft, Done Right
          </>
        }
        description="ANE delivers SEO, custom websites, business automation, and 3D painting tailored to what your project actually needs."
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
