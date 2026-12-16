import { MarqueeHero, type ShowcaseImage } from '../components/MarqueeHero/MarqueeHero';
import { ServiceCard } from '../components/ServiceCard/ServiceCard';
import { CORE_SERVICES } from '../data/services';
import styles from './HomePage.module.css';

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

      <section className={`container ${styles.section}`} aria-labelledby="services-heading">
        <div className={styles.sectionHead}>
          <h2 id="services-heading" className={styles.sectionTitle}>
            What we deliver
          </h2>
          <p className={styles.sectionLead}>
            Choose a single service or combine multiple capabilities under one roof.
          </p>
        </div>

        <div className={styles.grid}>
          {CORE_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </>
  );
}
