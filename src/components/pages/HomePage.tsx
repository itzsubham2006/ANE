import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE, CLIENT_REVIEWS, HERO_SLIDES } from '../../data/common';
import { SERVICES } from '../../data/serviceData';

interface HomePageProps {
  onOpenContact: () => void;
}

export default function HomePage({ onOpenContact }: HomePageProps) {
  const [heroSlide, setHeroSlide] = useState<number>(0);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [stepPaused, setStepPaused] = useState<boolean>(false);
  const [whyIndex, setWhyIndex] = useState<number>(0);
  const [whyPaused, setWhyPaused] = useState<boolean>(false);

  useEffect(() => {
    if (heroPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [heroPaused]);

  useEffect(() => {
    if (stepPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SITE.processSection.steps.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [stepPaused]);

  useEffect(() => {
    if (whyPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setWhyIndex((prev) => (prev + 1) % SITE.whySection.items.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [whyPaused]);

  return (
    <>
      {/* 1. Full-Screen 5-Slide Hero Slider */}
      <section
        id="top"
        className="hero-slider"
        aria-label="Featured highlights"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div
          className="hero-slider__track"
          style={{ transform: `translateX(-${heroSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.index} className="hero-slide" aria-hidden={idx !== heroSlide}>
              <img
                src={slide.image}
                alt={slide.imageAlt}
                width={1600}
                height={900}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="hero-slide__img"
              />
              <div className="hero-slide__scrim" aria-hidden="true" />

              <div className="container hero-slide__inner">
                <div className="hero-slide__content">
                  <span className="hero-slide__pill">{slide.eyebrow}</span>
                  <h1 className="hero-slide__h1">
                    {slide.headingLead}
                    <br />
                    <span className="hero-slide__h1-muted">{slide.headingMuted}</span>
                  </h1>
                  <p className="hero-slide__lead">{slide.description}</p>
                  <div className="hero__actions">
                    <Link to={slide.ctaHref} className="btn btn--primary btn--lg hero-slide__cta">
                      {slide.ctaLabel}
                    </Link>
                    <button
                      type="button"
                      className="btn btn--secondary btn--lg hero-slide__cta-sec"
                      onClick={onOpenContact}
                    >
                      {SITE.hero.secondaryCta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="container hero-slider__controls">
          <div className="hero-slider__dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.index}
                type="button"
                role="tab"
                aria-selected={idx === heroSlide}
                aria-label={`Slide ${slide.index}: ${slide.headingLead}`}
                className={`hero-slider__dot${idx === heroSlide ? ' is-active' : ''}`}
                onClick={() => {
                  setHeroPaused(true);
                  setHeroSlide(idx);
                }}
              >
                <span className="hero-slider__dot-num">{slide.index}</span>
                <span className="hero-slider__dot-bar" />
              </button>
            ))}
          </div>

          <div className="hero-slider__arrows">
            <button
              type="button"
              className="hero-slider__arrow"
              aria-label="Previous slide"
              onClick={() => {
                setHeroPaused(true);
                setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
              }}
            >
              ←
            </button>
            <button
              type="button"
              className="hero-slider__arrow"
              aria-label="Next slide"
              onClick={() => {
                setHeroPaused(true);
                setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
              }}
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Strip (Animated) */}
      <section className="section-rule strip-wrap" aria-label="Core capabilities">
        <div className="marquee-viewport strip-marquee">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-half strip-half" aria-hidden={dup === 1}>
                {SITE.stripItems.map((item) => (
                  <div key={`${dup}-${item.label}`} className="strip-item">
                    <span
                      className={`pip pip--sm${item.tone === 'secondary' ? ' pip--secondary' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section id="studio" className="section-rule">
        <div className="container section-pad">
          <div className="studio-head">
            <p className="eyebrow">{SITE.studioSection.eyebrow}</p>
          </div>

          <div className="studio-grid">
            <div className="studio-grid__media">
              <picture>
                <source srcSet="/images/work-design.avif" type="image/avif" />
                <img
                  src="/images/work-design.webp"
                  alt="ANE — Anything N Everything creative technology studio"
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="studio-img"
                />
              </picture>
            </div>

            <div className="studio-grid__content">
              <h2 className="h-section studio-title">
                {SITE.studioSection.headingLead}{' '}
                <span className="text-muted-heading">{SITE.studioSection.headingMuted}</span>
              </h2>
              <p className="lead studio-lead">{SITE.studioSection.lead}</p>
              <p className="body-sm studio-body">{SITE.studioSection.bodyOne}</p>
              <p className="body-sm studio-body">{SITE.studioSection.bodyTwo}</p>
              <div className="studio-actions">
                <Link to="/about" className="btn btn--secondary btn--md">
                  About ANE →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section id="services" className="section-rule">
        <div className="container section-pad">
          <div className="services-head">
            <p className="eyebrow">{SITE.servicesSection.eyebrow}</p>
            <h2 className="h-section services-head__title">
              {SITE.servicesSection.headingLead}{' '}
              <span className="text-muted-heading">{SITE.servicesSection.headingMuted}</span>
            </h2>
            <p className="body-sm services-head__intro">
              {SITE.servicesSection.introPrefix}
              <Link to={SITE.servicesSection.introLink.href} className="inline-link">
                {SITE.servicesSection.introLink.label}
              </Link>
              {SITE.servicesSection.introSuffix}
              <Link to={SITE.servicesSection.introLinkTwo.href} className="inline-link">
                {SITE.servicesSection.introLinkTwo.label}
              </Link>
              {SITE.servicesSection.introEnd}
            </p>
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
                    <p className="service-card__meta">
                      <span>Learn More</span>
                      <span className="service-card__arrow" aria-hidden="true">
                        →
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
        </div>
      </section>

      {/* 5. Why Choose ANE (Left 2x3 Cards + Right Animated Image) */}
      <section id="why-ane" className="section-rule">
        <div
          className="container section-pad"
          onMouseEnter={() => setWhyPaused(true)}
          onMouseLeave={() => setWhyPaused(false)}
        >
          <div className="why-head">
            <p className="eyebrow">{SITE.whySection.eyebrow}</p>
            <h2 className="h-section why-head__title">
              {SITE.whySection.headingLead}{' '}
              <span className="text-muted-heading">{SITE.whySection.headingMuted}</span>
            </h2>
            <p className="body-sm why-head__intro">{SITE.whySection.intro}</p>
          </div>

          <div className="why-split">
            {/* Left: 2x3 grid of all 6 points in card form */}
            <div className="why-cards-grid">
              {SITE.whySection.items.map((item, idx) => {
                const isActive = idx === whyIndex;
                return (
                  <button
                    key={item.index}
                    type="button"
                    className={`why-mini-card${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      setWhyPaused(true);
                      setWhyIndex(idx);
                    }}
                    onMouseEnter={() => setWhyIndex(idx)}
                  >
                    <div className="why-mini-card__top">
                      <span className="why-card__num">{item.index}</span>
                      <span
                        className={`pip pip--sm${idx % 2 === 1 ? ' pip--secondary' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="why-mini-card__title">{item.title}</h3>
                    <p className="body-sm why-mini-card__body">{item.body}</p>
                  </button>
                );
              })}
            </div>

            {/* Right: Large rounded animated image */}
            <div className="why-showcase">
              <div className="why-slider-viewport">
                <div
                  className="why-slider-track"
                  style={{ transform: `translateX(-${whyIndex * 100}%)` }}
                >
                  {SITE.whySection.items.map((item) => (
                    <div key={item.index} className="why-slide">
                      <picture>
                        <source srcSet={`${item.imageBase}.avif`} type="image/avif" />
                        <img
                          src={`${item.imageBase}.webp`}
                          alt={item.title}
                          width={800}
                          height={500}
                          loading="lazy"
                          decoding="async"
                          className="why-showcase__img"
                        />
                      </picture>
                    </div>
                  ))}
                </div>
              </div>
              <div className="why-showcase__caption">
                <span className="why-card__num">{SITE.whySection.items[whyIndex].index}</span>
                <span className="why-showcase__title">
                  {SITE.whySection.items[whyIndex].title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Process (Interactive Animated Flow) */}
      <section id="process" className="section-rule">
        <div className="container section-pad">
          <div className="process-head">
            <p className="eyebrow">{SITE.processSection.eyebrow}</p>
            <h2 className="h-section process-head__title">
              {SITE.processSection.headingLead}{' '}
              <span className="text-muted-heading">{SITE.processSection.headingMuted}</span>
            </h2>
            <p className="body-sm process-head__intro">{SITE.processSection.intro}</p>
          </div>

          {/* Horizontal flow progress bar */}
          <div
            className="process-flow-bar"
            onMouseEnter={() => setStepPaused(true)}
            onMouseLeave={() => setStepPaused(false)}
          >
            <div className="process-flow-track" aria-hidden="true">
              <div
                className="process-flow-fill"
                style={{
                  width: `${(activeStep / (SITE.processSection.steps.length - 1)) * 100}%`,
                }}
              />
            </div>
            <div className="process-flow-nodes" role="tablist" aria-label="Process phases">
              {SITE.processSection.steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <button
                    key={step.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`process-node${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    onClick={() => {
                      setActiveStep(idx);
                      setStepPaused(true);
                    }}
                  >
                    <span className="process-node__dot">{step.index}</span>
                    <span className="process-node__label">{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Connected step cards */}
          <div
            className="process-grid"
            onMouseEnter={() => setStepPaused(true)}
            onMouseLeave={() => setStepPaused(false)}
          >
            {SITE.processSection.steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <article
                  key={step.index}
                  className={`process-step${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveStep(idx);
                    setStepPaused(true);
                  }}
                >
                  <div className="process-step__bar" aria-hidden="true" />
                  <div className="process-step__head">
                    <span className="process-step__badge">{step.index}</span>
                    <h3 className="process-step__title">{step.title}</h3>
                    {idx < SITE.processSection.steps.length - 1 && (
                      <span className="process-step__arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                  <p className="body-sm process-step__body">{step.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Client Feedback (From CLIENT_REVIEWS in common.ts) */}
      <section id="reviews" className="section-rule">
        <div className="container section-pad">
          <div className="reviews-head">
            <p className="eyebrow">{SITE.reviewsSection.eyebrow}</p>
            <h2 className="h-section reviews-title">{SITE.reviewsSection.headingLead}</h2>
          </div>

          <div className="reviews-grid">
            {CLIENT_REVIEWS.map((review) => {
              const initials = review.name
                .split(' ')
                .map((w) => w[0])
                .slice(0, 2)
                .join('')
                .toUpperCase();

              return (
                <article key={review.id} className="review-card">
                  <div className="review-card__top">
                    <span className="review-card__stars" aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}
                    </span>
                    <span className="review-card__service">{review.service}</span>
                  </div>
                  <blockquote className="review-card__quote">“{review.quote}”</blockquote>
                  <footer className="review-card__author">
                    <span className="review-card__avatar" aria-hidden="true">
                      {initials}
                    </span>
                    <div>
                      <p className="review-card__name">{review.name}</p>
                      <p className="review-card__meta">
                        {review.role} · {review.company}
                      </p>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Capabilities Marquee */}
      <section className="section-rule marquee-section" aria-label={SITE.marqueeSection.eyebrow}>
        <div className="container marquee-head">
          <p className="eyebrow">{SITE.marqueeSection.eyebrow}</p>
          <span className="mono-meta">{SITE.marqueeSection.stat}</span>
        </div>

        <div className="marquee-stack">
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-half" aria-hidden={dup === 1}>
                  {SITE.marqueeSection.rowOne.map((item) => (
                    <span key={`${dup}-${item}`} className="marquee-item">
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="marquee-viewport" data-reverse="true">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-half" aria-hidden={dup === 1}>
                  {SITE.marqueeSection.rowTwo.map((item) => (
                    <span key={`${dup}-${item}`} className="marquee-item marquee-item--muted">
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className="section-rule">
        <div className="container section-pad faq-layout">
          <div className="faq-left">
            <p className="eyebrow">{SITE.faqSection.eyebrow}</p>
            <h2 className="h-section faq-title">
              {SITE.faqSection.headingLead}{' '}
              <span className="text-muted-heading">{SITE.faqSection.headingMuted}</span>
            </h2>
            <p className="body-sm faq-note">{SITE.faqSection.note}</p>
          </div>

          <div className="faq-right">
            <p className="mono-meta faq-sub">{SITE.faqSection.subheading}</p>
            <div className="faq-list">
              {SITE.faqSection.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span className="faq-q">{item.question}</span>
                      <span className="faq-plus" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="body-sm faq-a">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
