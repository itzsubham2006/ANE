import '@fontsource-variable/schibsted-grotesk';
import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { SITE } from '../../data/common';
import { SERVICES } from '../../data/serviceData';

interface ServiceDetailPageProps {
  onOpenContact: () => void;
}

export default function ServiceDetailPage({ onOpenContact }: ServiceDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((item) => item.slug === slug);

  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setSlide(0);
    setPaused(false);
  }, [slug]);

  useEffect(() => {
    if (!service || service.images.length <= 1 || paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % service.images.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [service, paused]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      {/* 1. Top Split Hero: Left Text, Right Image Slider */}
      <section className="container detail-hero">
        <Link to="/services" className="mono-meta detail-back">
          ← All services
        </Link>

        <div className="detail-hero-split">
          <div className="detail-hero-split__text">
            <div className="detail-eyebrow">
              <span
                className={`pip pip--sm${service.tone === 'secondary' ? ' pip--secondary' : ''}`}
                aria-hidden="true"
              />
              <span className="mono-meta">{service.category}</span>
            </div>

            <h1 className="h-hero detail-title">{service.title}</h1>
            <p className="lead detail-lead">{service.summary}</p>

            <ul className="detail-subs" aria-label="Included capabilities">
              {service.subServices.map((sub) => (
                <li key={sub} className="detail-sub">
                  {sub}
                </li>
              ))}
            </ul>

            <div className="detail-actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={onOpenContact}>
                {SITE.nav.ctaLabel}
              </button>
              <Link to="/solutions" className="btn btn--secondary btn--lg">
                Explore Solutions
              </Link>
            </div>
          </div>

          {/* Right: Smooth Image Slider */}
          {service.images.length > 0 && (
            <div
              className="about-hero-split__media detail-slider"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="about-slider__viewport">
                {service.images.map((img, idx) => (
                  <div
                    key={img.imageBase}
                    className={`about-slider__slide${idx === slide ? ' is-active' : ''}`}
                    aria-hidden={idx !== slide}
                  >
                    <picture>
                      <source srcSet={`${img.imageBase}.avif`} type="image/avif" />
                      <img
                        src={`${img.imageBase}.webp`}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="about-hero-split__img"
                      />
                    </picture>
                  </div>
                ))}
              </div>

              {service.images.length > 1 && (
                <div className="about-slider__bar">
                  <span className="about-slider__caption">{service.shortTitle} Showcase</span>
                  <div className="about-slider__controls">
                    <div className="about-slider__dots" role="tablist" aria-label="Service images">
                      {service.images.map((img, idx) => (
                        <button
                          key={img.imageBase}
                          type="button"
                          role="tab"
                          aria-selected={idx === slide}
                          aria-label={`View image ${idx + 1}`}
                          className={`about-slider__dot${idx === slide ? ' is-active' : ''}`}
                          onClick={() => {
                            setPaused(true);
                            setSlide(idx);
                          }}
                        />
                      ))}
                    </div>
                    <div className="about-slider__arrows">
                      <button
                        type="button"
                        className="about-slider__arrow"
                        aria-label="Previous image"
                        onClick={() => {
                          setPaused(true);
                          setSlide(
                            (prev) => (prev - 1 + service.images.length) % service.images.length,
                          );
                        }}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="about-slider__arrow"
                        aria-label="Next image"
                        onClick={() => {
                          setPaused(true);
                          setSlide((prev) => (prev + 1) % service.images.length);
                        }}
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. Pricing Section (Below Hero Image Slider) */}
      <section className="section-rule">
        <div className="container detail-pricing-band">
          <div className="detail-pricing-card">
            <div className="detail-pricing-card__left">
              <p className="eyebrow">Investment &amp; Scope</p>
              <div className="detail-price__row">
                <span className="detail-price__inr">{service.priceInr}</span>
                {service.priceUsd && (
                  <span className="detail-price__usd">{service.priceUsd}</span>
                )}
              </div>
              {service.priceNote && <p className="body-sm">{service.priceNote}</p>}
              {service.slug === 'software-saas-development' && (
                <p className="body-sm detail-note">
                  Domain, hosting, and ongoing maintenance are scoped separately based on project scale.
                </p>
              )}
            </div>
            <div className="detail-pricing-card__right">
              <button type="button" className="btn btn--primary btn--lg" onClick={onOpenContact}>
                Request Custom Quote →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deliverables & Workflow Cards */}
      <section className="section-rule">
        <div className="container section-pad detail-grid">
          <article className="detail-box-card">
            <p className="eyebrow">Deliverables</p>
            <h2 className="h-section detail-sub-heading">What is included</h2>
            <ul className="detail-list">
              {service.deliverables.map((item) => (
                <li key={item} className="detail-item">
                  <span className="pip pip--sm" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="detail-box-card">
            <p className="eyebrow">Workflow</p>
            <h2 className="h-section detail-sub-heading">How we deliver it</h2>
            <ol className="detail-steps">
              {service.process.map((step, i) => (
                <li key={step} className="detail-step">
                  <span className="delivery-card__num">0{i + 1}</span>
                  <span className="detail-step__text">{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      {/* 4. More from ANE */}
      <section className="section-rule">
        <div className="container section-pad">
          <p className="eyebrow">More from ANE</p>
          <div className="other-grid">
            {others.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="other-link">
                <span className="other-title">{item.shortTitle}</span>
                <span className="mono-meta" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
