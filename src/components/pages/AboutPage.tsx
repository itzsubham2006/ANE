import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ABOUT_CONTENT, CORE_AREAS, SITE, TEAM_MEMBERS } from '../../data/common';

export default function AboutPage() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % ABOUT_CONTENT.gallery.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <>
      {/* 1. Top Section: Text Left, Image Right */}
      <section className="container about-hero">
        <div className="about-hero-split">
          <div className="about-hero-split__text">
            <p className="eyebrow">{ABOUT_CONTENT.eyebrow}</p>
            <h1 className="h-hero about-hero__title">
              {ABOUT_CONTENT.headingLead}{' '}
              <span className="text-muted-heading">{ABOUT_CONTENT.headingMuted}</span>
            </h1>
            <p className="lead about-hero__lead">{ABOUT_CONTENT.lead}</p>
            <p className="body-sm about-split__p">{ABOUT_CONTENT.bodyOne}</p>
            <p className="body-sm about-split__p">{ABOUT_CONTENT.bodyTwo}</p>
            <div className="hero__actions" style={{ marginTop: '24px' }}>
              <Link to="/services" className="btn btn--primary btn--lg">
                Explore Our Services
              </Link>
              <Link to="/contact" className="btn btn--secondary btn--lg">
                Let's Talk
              </Link>
            </div>
          </div>

          <div
            className="about-hero-split__media about-slider"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="about-slider__viewport">
              {ABOUT_CONTENT.gallery.map((item, idx) => (
                <div
                  key={item.image}
                  className={`about-slider__slide${idx === slide ? ' is-active' : ''}`}
                  aria-hidden={idx !== slide}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={600}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="about-hero-split__img"
                  />
                </div>
              ))}
            </div>

            <div className="about-slider__bar">
              <span className="about-slider__caption">
                {ABOUT_CONTENT.gallery[slide].caption}
              </span>
              <div className="about-slider__controls">
                <div className="about-slider__dots" role="tablist" aria-label="About gallery">
                  {ABOUT_CONTENT.gallery.map((item, idx) => (
                    <button
                      key={item.image}
                      type="button"
                      role="tab"
                      aria-selected={idx === slide}
                      aria-label={item.caption}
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
                        (prev) => (prev - 1 + ABOUT_CONTENT.gallery.length) % ABOUT_CONTENT.gallery.length,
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
                      setSlide((prev) => (prev + 1) % ABOUT_CONTENT.gallery.length);
                    }}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="about-mv-head">
            <p className="eyebrow">Purpose &amp; Direction</p>
            <h2 className="h-section about-mv-head__title">
              Mission &amp; <span className="text-muted-heading">Vision.</span>
            </h2>
          </div>

          <div className="about-mv-grid">
            <article className="about-mv-card">
              <div className="why-card__top">
                <span className="eyebrow">{ABOUT_CONTENT.mission.eyebrow}</span>
                <span className="pip" aria-hidden="true" />
              </div>
              <h3 className="about-mv-card__title">{ABOUT_CONTENT.mission.title}</h3>
              <p className="body-sm about-mv-card__body">{ABOUT_CONTENT.mission.body}</p>
            </article>

            <article className="about-mv-card">
              <div className="why-card__top">
                <span className="eyebrow">{ABOUT_CONTENT.vision.eyebrow}</span>
                <span className="pip pip--secondary" aria-hidden="true" />
              </div>
              <h3 className="about-mv-card__title">{ABOUT_CONTENT.vision.title}</h3>
              <p className="body-sm about-mv-card__body">{ABOUT_CONTENT.vision.body}</p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Message from ANE */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="about-message-card">
            <p className="eyebrow">{ABOUT_CONTENT.message.eyebrow}</p>
            <h2 className="h-section about-message-card__headline">
              {ABOUT_CONTENT.message.headline}
            </h2>
            <div className="about-message-card__body">
              {ABOUT_CONTENT.message.paragraphs.map((p) => (
                <p key={p} className="lead about-message-card__p">
                  {p}
                </p>
              ))}
            </div>
            <p className="about-message-card__sign">{ABOUT_CONTENT.message.signOff}</p>
          </div>
        </div>
      </section>

      {/* 4. Meet Our Team (Rendered in loop from TEAM_MEMBERS in common.ts) */}
      <section id="team" className="section-rule">
        <div className="container section-pad">
          <div className="team-head">
            <span className="team-head__accent" aria-hidden="true" />
            <h2 className="h-section team-head__title">
              Meet Our <span className="text-muted-heading">Team</span>
            </h2>
            <p className="body-sm team-head__sub">The talented individuals behind ANE</p>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => {
              const initials = member.name
                .split(' ')
                .map((w) => w[0])
                .slice(0, 2)
                .join('')
                .toUpperCase();

              return (
                <article key={member.id} className="team-card">
                  <div className="team-avatar">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        width={84}
                        height={84}
                        loading="lazy"
                        className="team-avatar__img"
                      />
                    ) : (
                      <span className="team-avatar__initials" aria-hidden="true">
                        {initials}
                      </span>
                    )}
                  </div>

                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                  <p className="body-sm team-card__bio">{member.bio}</p>

                  <div className="team-socials">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="team-social-btn"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"
                          />
                        </svg>
                      </a>
                    )}
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="team-social-btn"
                        aria-label={`${member.name} on GitHub`}
                      >
                        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-1.03-.01-1.87-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Core Business Areas */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="about-areas">
            <p className="eyebrow">7 Core Business Areas · {SITE.tagline}</p>
            <ul className="about-areas__list about-areas__list--grid">
              {CORE_AREAS.map((area, i) => (
                <li key={area} className="about-areas__item">
                  <span className="mono-meta">{String(i + 1).padStart(2, '0')}</span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
