import { useState } from 'react';
import { CORE_SERVICES, type ServiceItem } from '../../data/services';
import { Button } from '../Button/Button';
import styles from './FeaturesPanel.module.css';

const SERVICE_IMAGES: Record<string, string> = {
  seo: '/showcase/seo.svg',
  websites: '/showcase/websites.svg',
  automation: '/showcase/automation.svg',
  '3d-painting': '/showcase/painting-3d.svg',
};

function PanelPreview({ service }: { service: ServiceItem }) {
  const imageSrc = SERVICE_IMAGES[service.id] ?? '/showcase/seo.svg';

  return (
    <div className={styles.panelCard}>
      <div className={styles.mediaBox}>
        <img
          src={imageSrc}
          alt={`${service.title} preview`}
          loading="lazy"
          decoding="async"
          className={styles.mediaImg}
        />
      </div>
      <div className={styles.panelBody}>
        <p className={styles.panelSummary}>{service.summary}</p>
        <ul className={styles.deliverables}>
          {service.deliverables.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className={styles.panelAction}>
          <Button to={`/request?service=${service.id}`}>Request this service</Button>
        </div>
      </div>
    </div>
  );
}

export function FeaturesPanel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = CORE_SERVICES[activeIndex] ?? CORE_SERVICES[0];

  return (
    <section className={`container ${styles.section}`} aria-labelledby="services-heading">
      <div className={styles.grid}>
        <div>
          <h2 id="services-heading" className={styles.heading}>
            Services.
          </h2>
          <ul className={styles.list}>
            {CORE_SERVICES.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <li key={service.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={[styles.itemBtn, isActive ? styles.itemBtnActive : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span className={styles.badge}>{index + 1}</span>
                    <span className={styles.itemTitle}>{service.title}</span>
                  </button>

                  {isActive && (
                    <div className={styles.mobilePanel}>
                      <PanelPreview service={service} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.desktopPanel}>
          <PanelPreview key={activeService.id} service={activeService} />
        </div>
      </div>
    </section>
  );
}
