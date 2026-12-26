import '@fontsource-variable/schibsted-grotesk';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/common';
import { SERVICES } from '../../data/serviceData';
import AneRobot from '../robot/AneRobot';

interface ServicesPageProps {
  onOpenContact: () => void;
}

export default function ServicesPage({ onOpenContact }: ServicesPageProps) {
  return (
    <>
      <section className="hero" aria-label="Services overview">
        <svg className="hero__arcs" viewBox="0 0 800 800" fill="none" aria-hidden="true">
          <circle cx="520" cy="380" r="240" stroke="currentColor" strokeWidth="1" />
          <path d="M180 580 A 360 360 0 0 1 760 200" stroke="currentColor" strokeWidth="1" />
          <path d="M280 640 A 280 280 0 0 1 720 280" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="container hero__inner">
          <div className="hero__grid">
            <div className="hero__left">
              <div className="hero__headline-group">
                <span className="hero__pill">Our Services</span>
                <h1 className="hero__h1">
                  {SITE.servicesSection.headingLead}
                  <br />
                  <span className="hero__h1-muted">{SITE.servicesSection.headingMuted}</span>
                </h1>
                <p className="lead hero__lead">{SITE.hero.paragraph}</p>
                <div className="hero__actions">
                  <button type="button" className="btn btn--primary btn--lg" onClick={onOpenContact}>
                    {SITE.nav.ctaLabel}
                  </button>
                  <Link to="/solutions" className="btn btn--secondary btn--lg">
                    Explore Solutions
                  </Link>
                </div>
              </div>

              <p className="hero__sub">{SITE.hero.originLine}</p>
            </div>

            <div className="hero__right">
              <AneRobot />
            </div>
          </div>
        </div>
      </section>

      <section className="container services-page">
        <div className="services-head">
          <p className="eyebrow">All Service Pillars</p>
          <h2 className="h-section services-head__title">
            Five core disciplines.{' '}
            <span className="text-muted-heading">Built under one partner.</span>
          </h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const cover = service.images[0];
            return (
              <Link key={service.slug} to={`/services/${service.slug}`} className="service-card">
                {cover && (
                  <div className="service-card__media">
                    <picture>
                      <source srcSet={`${cover.imageBase}.avif`} type="image/avif" />
                      <img
                        src={`${cover.imageBase}.webp`}
                        alt={cover.alt}
                        width={cover.width}
                        height={cover.height}
                        loading="lazy"
                        decoding="async"
                        className="service-card__img"
                      />
                    </picture>
                  </div>
                )}
                <div className="service-card__body">
                  <div className="service-card__top">
                    <span className="mono-meta">{service.badge}</span>
                    <span
                      className={`pip${service.tone === 'secondary' ? ' pip--secondary' : ''}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="body-sm service-card__summary">{service.summary}</p>
                  <ul className="service-card__subs" style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {service.subServices.map((sub) => (
                      <li key={sub} className="service-row__sub">
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <p className="service-card__meta">
                    <span>{service.priceInr}</span>
                    <span className="service-card__arrow" aria-hidden="true">
                      Learn More →
                    </span>
                  </p>
                </div>
              </Link>
            );
          })}

          <button type="button" className="service-card service-card--cta" onClick={onOpenContact}>
            <div className="service-card__media service-card__media--cta" aria-hidden="true">
              <span className="service-card__cta-badge">Custom Solution</span>
            </div>
            <div className="service-card__body" style={{ textAlign: 'left' }}>
              <div className="service-card__top">
                <span className="mono-meta service-card__cta-meta">Tailored Scope</span>
                <span className="pip pip--light" aria-hidden="true" />
              </div>
              <h3 className="service-card__title service-card__cta-title">
                {SITE.servicesSection.actionCard.title}
              </h3>
              <p className="body-sm service-card__cta-summary">
                {SITE.servicesSection.actionCard.summary}
              </p>
              <p className="service-card__meta service-card__cta-meta">
                <span>{SITE.servicesSection.actionCard.meta}</span>
                <span className="service-card__arrow" aria-hidden="true">
                  →
                </span>
              </p>
            </div>
          </button>
        </div>

        <p className="mono-meta services-note">{SITE.servicesSection.extraCostNote}</p>
      </section>
    </>
  );
}
