import { Link } from 'react-router-dom';
import { SITE } from '../data/common';
import { SERVICES } from '../data/serviceData';
import { Icon } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fg-footer">
      <div className="fg-container fg-footer__inner">
        <div className="fg-footer__grid">
          <div className="fg-footer__brand-col">
            <Link to="/" className="fg-brand fg-brand--dark" aria-label={`${SITE.name} — ${SITE.fullName}, home`}>
              <picture className="fg-brand__pic" aria-hidden="true">
                <source srcSet="/brand/ane-logo.avif" type="image/avif" />
                <img
                  src="/brand/ane-logo.webp"
                  alt=""
                  width={36}
                  height={36}
                  decoding="async"
                  className="fg-brand__img fg-brand__img--invert"
                />
              </picture>
              <span className="fg-brand__word">
                {SITE.name}
                <span className="fg-brand__dot">.</span>
              </span>
            </Link>
            <p className="fg-footer__intro">{SITE.footer.intro}</p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="fg-footer__heading">
              Explore
            </h2>
            <ul className="fg-footer__list">
              {SITE.footer.exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="fg-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="fg-footer__heading">
              Services
            </h2>
            <ul className="fg-footer__list">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="fg-footer__link">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="fg-footer__heading">Contact</h2>
            <ul className="fg-footer__list">
              <li>
                <a href={SITE.contact.emailHref} className="fg-footer__link fg-footer__link--icon">
                  <Icon name="mail" size={16} />
                  <span>{SITE.contact.emailDisplay}</span>
                </a>
              </li>
              <li>
                <a href={SITE.contact.phoneHref} className="fg-footer__link fg-footer__link--icon">
                  <Icon name="phone" size={16} />
                  <span>{SITE.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fg-footer__link fg-footer__link--icon"
                >
                  <Icon name="chat" size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="fg-footer__bottom">
          <p className="fg-footer__copy">
            © {year} {SITE.finalMessage}
          </p>
          <div className="fg-footer__legal">
            {SITE.footer.legalLinks.map((link) => (
              <Link key={link.href} to={link.href} className="fg-footer__link">
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className="fg-footer__link fg-footer__link--icon"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>Back to top</span>
              <Icon name="down" size={16} className="fg-footer__top-icon" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
