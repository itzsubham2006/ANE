import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { StateBox } from '../components/StateBox/StateBox';
import { CORE_SERVICES } from '../data/services';
import styles from './ServiceDetailPage.module.css';

const SERVICE_IMAGES: Record<string, string> = {
  seo: '/showcase/seo.svg',
  websites: '/showcase/websites.svg',
  automation: '/showcase/automation.svg',
  '3d-painting': '/showcase/painting-3d.svg',
};

export function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = CORE_SERVICES.find((item) => item.id === serviceId);

  if (!service) {
    return (
      <div className="container">
        <StateBox
          kind="error"
          title="Service not found"
          message="The requested service could not be found. Browse all available ANE services below."
          action={<Button to="/services">View all services</Button>}
        />
      </div>
    );
  }

  return (
    <div className={`container ${styles.wrapper}`}>
      <Link to="/services" className={styles.backLink}>
        &larr; All services
      </Link>

      <section className={styles.hero} aria-labelledby="service-detail-heading">
        <div>
          <div className={styles.meta}>
            <span className={styles.index}>{service.index}</span>
            <span className={styles.category}>{service.category}</span>
          </div>
          <h1 id="service-detail-heading" className={styles.title}>
            {service.title}
          </h1>
          <p className={styles.summary}>{service.summary}</p>
          <p className={styles.idealFor}>
            <strong>Ideal for:</strong> {service.idealFor}
          </p>
          <Button to={`/request?service=${service.id}`}>Request this service</Button>
        </div>

        <div className={styles.mediaBox}>
          <img
            src={SERVICE_IMAGES[service.id] ?? '/showcase/seo.svg'}
            alt={`${service.title} preview`}
            className={styles.mediaImg}
          />
        </div>
      </section>

      <div className={styles.detailsGrid}>
        <section className={styles.panel} aria-labelledby="deliverables-heading">
          <h2 id="deliverables-heading" className={styles.panelTitle}>
            What is included
          </h2>
          <ul className={styles.list}>
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.panel} aria-labelledby="process-heading">
          <h2 id="process-heading" className={styles.panelTitle}>
            How we work
          </h2>
          <ol className={styles.list}>
            {service.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
