import { useEffect, useRef } from 'react';
import { ABOUT_CONTENT, SITE } from '../../data/common';
import { Icon, type IconName } from '../Icons';

const DIRECTION_ITEMS: readonly {
  title: string;
  headline?: string;
  copy: string;
  area: 'tl' | 'tr' | 'bl' | 'br';
  icon: IconName;
}[] = [
  {
    title: ABOUT_CONTENT.mission.eyebrow,
    headline: ABOUT_CONTENT.mission.title,
    copy: ABOUT_CONTENT.mission.body,
    area: 'tl',
    icon: 'target',
  },
  {
    title: ABOUT_CONTENT.vision.eyebrow,
    headline: ABOUT_CONTENT.vision.title,
    copy: ABOUT_CONTENT.vision.body,
    area: 'tr',
    icon: 'eye',
  },
  {
    title: 'One cohesive team',
    copy: '3D visualization, software engineering, and AI automation work together from the start. You collaborate with one team instead of coordinating separate vendors.',
    area: 'bl',
    icon: 'layers',
  },
  {
    title: 'Rooted in Assam',
    copy: 'Based in Kokrajhar (783370), Assam, we collaborate globally with startups and growing businesses to build software, create 3D experiences, and automate everyday workflows.',
    area: 'br',
    icon: 'pin',
  },
];

const SHORTCUTS: readonly { label: string; href: string; icon: IconName; external?: boolean }[] = [
  { label: 'Email ANE', href: SITE.contact.emailHref, icon: 'mail' },
  { label: 'Call ANE', href: SITE.contact.phoneHref, icon: 'phone' },
  { label: 'Chat with ANE on WhatsApp', href: SITE.contact.whatsappHref, icon: 'chat', external: true },
];

export default function AboutPage() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prev = document.title;
    document.title = `About ${SITE.name} | ${SITE.fullName}`;
    headingRef.current?.focus({ preventScroll: true });
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="fg-about">
      {/* 1. Notched Hero */}
      <section aria-labelledby="about-title" className="fg-container fg-about-hero">
        <div className="fg-about-hero__media-wrap">
          <div className="fg-about-hero__bar">
            <p className="fg-about-hero__eyebrow">
              <span className="fg-about-hero__plus" aria-hidden="true">
                <span>+</span>
              </span>
              Who we are
            </p>
            <ul aria-label="Contact ANE" className="fg-about-hero__shortcuts">
              {SHORTCUTS.map(({ label, href, icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="fg-about-hero__shortcut"
                  >
                    <Icon name={icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <svg aria-hidden="true" width="0" height="0" className="fg-clip-defs">
            <defs>
              <clipPath id="about-photo-shape" clipPathUnits="objectBoundingBox">
                <path d="M .026 .15 H .847 C .88 .15 .869 0 .91 0 H .975 Q 1 0 1 .065 V .68 Q 1 .744 .974 .744 H .804 Q .777 .744 .777 .823 V .932 Q .777 1 .75 1 H .103 Q .074 1 .074 .93 V .515 Q .074 .477 .052 .477 H .027 Q 0 .477 0 .412 V .212 Q 0 .15 .026 .15 Z" />
              </clipPath>
            </defs>
          </svg>

          <figure className="fg-about-hero__figure">
            <span aria-hidden="true" className="fg-about-hero__watermark">
              ANE.
            </span>
            <picture>
              <source srcSet="/images/studio-logo-design.avif" type="image/avif" />
              <img
                src="/images/studio-logo-design.webp"
                alt="Hands sketching logo ideas at a desk with swatches and a laptop"
                width={1080}
                height={810}
                fetchPriority="high"
                decoding="async"
                className="fg-about-hero__img"
              />
            </picture>
          </figure>
        </div>

        <ul aria-label="ANE at a glance" className="fg-about-facts">
          <li>
            <strong>Based in</strong> {SITE.location.city} ({SITE.location.postalCode}), {SITE.location.state}
          </li>
          <li className="fg-about-facts__item">
            <span className="fg-about-facts__diamond" aria-hidden="true" />
            Collaborating globally
          </li>
          <li className="fg-about-facts__item">
            <span className="fg-about-facts__diamond" aria-hidden="true" />
            3D design · Software · AI automation
          </li>
        </ul>

        <div className="fg-about-intro">
          <h1 ref={headingRef} id="about-title" tabIndex={-1} className="fg-about-intro__title">
            {SITE.fullName}. <span className="fg-heading-muted">Under one roof.</span>
          </h1>
          <div className="fg-about-intro__copy">
            <p>
              <strong>
                {SITE.name} ({SITE.fullName})
              </strong>{' '}
              is a multi-disciplinary creative technology and digital solutions company combining 3D design, software engineering, and AI automation under one roof.
            </p>
            <p>{ABOUT_CONTENT.bodyOne}</p>
            <p>{ABOUT_CONTENT.bodyTwo}</p>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision (3-column framed globe layout) */}
      <section aria-labelledby="direction-title" className="fg-direction">
        <div className="fg-container fg-direction__inner">
          <div className="fg-direction__head">
            <p className="fg-direction__eyebrow">Purpose &amp; Direction</p>
            <h2 id="direction-title" className="fg-direction__title">
              Mission &amp; Vision.
            </h2>
            <p className="fg-lead">
              We bring creative direction and engineering together so ambitious teams can take an idea from first sketch to launch.
            </p>
          </div>

          <div className="fg-direction__grid">
            <figure className="fg-direction__frame">
              <span aria-hidden="true" className="fg-direction__pin" />
              <span aria-hidden="true" className="fg-direction__ring" />
              <div className="fg-direction__stage">
                <span aria-hidden="true" className="fg-direction__watermark">
                  ANE.
                </span>
                <picture>
                  <source srcSet="/images/terra-dusk.avif" type="image/avif" />
                  <img
                    src="/images/terra-dusk.webp"
                    alt="Earth at dusk, with India near the center and city lights visible on the night side"
                    width={768}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="fg-direction__img"
                  />
                </picture>
              </div>
            </figure>

            {DIRECTION_ITEMS.map(({ title, headline, copy, area, icon }) => (
              <article key={title} className={`fg-direction__card fg-direction__card--${area}`}>
                <div className="fg-direction__card-head">
                  <span className="fg-direction__icon">
                    <Icon name={icon} size={24} />
                  </span>
                  <h3 className="fg-direction__card-title">{title}</h3>
                </div>
                <p className="fg-direction__card-copy">
                  {headline && (
                    <>
                      <strong>{headline}</strong>{' '}
                    </>
                  )}
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Message from ANE */}
      <section aria-labelledby="team-message-title" className="fg-container fg-message">
        <h2 id="team-message-title" className="fg-message__eyebrow">
          {ABOUT_CONTENT.message.eyebrow}
        </h2>
        <blockquote className="fg-message__quote">
          <p className="fg-message__headline">
            Different Possibilities. One Shared Direction.
          </p>
          <div className="fg-message__body">
            {ABOUT_CONTENT.message.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="fg-message__sign">{ABOUT_CONTENT.message.signOff}</p>
        </blockquote>
      </section>
    </div>
  );
}
