import { Link } from 'react-router-dom';
import { SITE } from '../data/common';
import { SERVICES } from '../data/serviceData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          {/* Column 1: Brand + Intro */}
          <div className="footer-col footer-col--brand">
            <Link to="/" className="footer-brand" aria-label={`${SITE.name} — ${SITE.fullName}`}>
              <span className="footer-brand__icon" aria-hidden="true">
                <picture>
                  <source srcSet="/brand/ane-symbol.avif" type="image/avif" />
                  <img
                    src="/brand/ane-symbol.webp"
                    alt=""
                    width={22}
                    height={16}
                    decoding="async"
                    className="footer-brand__img"
                  />
                </picture>
              </span>
              <span className="footer-brand__text">
                <span className="footer-brand__name">{SITE.name}</span>
                <span className="footer-brand__sub">{SITE.fullName}</span>
              </span>
            </Link>
            <p className="footer-brand__intro">{SITE.footer.intro}</p>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col">
            <p className="footer-label">Navigation</p>
            <ul className="footer-list">
              {SITE.footer.exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer-col">
            <p className="footer-label">Services</p>
            <ul className="footer-list">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="footer-link">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="footer-col">
            <p className="footer-label">Connect</p>
            <div className="footer-connect">
              <a href={SITE.contact.emailHref} className="footer-link">
                {SITE.contact.emailDisplay}
              </a>
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                WhatsApp: {SITE.contact.phoneDisplay}
              </a>
            </div>
            <ul className="footer-socials">
              {SITE.contact.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="footer-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                  >
                    {item.label === 'WhatsApp' && (
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path
                          fill="#25D366"
                          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"
                        />
                      </svg>
                    )}
                    {item.label === 'LinkedIn' && (
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path
                          fill="#0A66C2"
                          d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2zM8.09 19H5.12V9.46h2.97V19zM6.6 8.15a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44zM19 19h-2.96v-4.64c0-1.11-.02-2.53-1.54-2.53-1.54 0-1.78 1.21-1.78 2.45V19h-2.96V9.46h2.84v1.3h.04c.4-.75 1.36-1.54 2.81-1.54 3 0 3.55 1.98 3.55 4.55V19z"
                        />
                      </svg>
                    )}
                    {item.label === 'Instagram' && (
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <defs>
                          <linearGradient id="igGradFooter" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#F58529" />
                            <stop offset="50%" stopColor="#DD2A7B" />
                            <stop offset="100%" stopColor="#515BD4" />
                          </linearGradient>
                        </defs>
                        <path
                          fill="url(#igGradFooter)"
                          d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
                        />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-colophon">
            © {year} {SITE.finalMessage}
          </p>
          <div className="footer-legal">
            {SITE.footer.legalLinks.map((link) => (
              <Link key={link.href} to={link.href} className="footer-legal__link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
