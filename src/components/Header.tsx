import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../data/common';
import { Icon } from './Icons';

const PRIMARY_MENU_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/#process' },
  { label: 'Projects', href: '/#studio-gallery-title' },
] as const;

const SECONDARY_MENU_LINKS = [
  { label: 'Home', href: '/#top' },
  { label: 'Services', href: '/#services' },
  { label: 'Our studio', href: '/#studio' },
  { label: 'Solutions', href: '/solutions' },
] as const;

const BOOK_CALL_HREF = `${SITE.contact.whatsappHref}?text=${encodeURIComponent(
  'Hi ANE, I’d like to book a call about a project. What times are available?',
)}`;

interface HeaderProps {
  onOpenContact: () => void;
  floating?: boolean;
  playing?: boolean;
  onToggleMotion?: () => void;
}

export default function Header({ onOpenContact, floating = false, playing, onToggleMotion }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  function openContactFromMenu() {
    setMenuOpen(false);
    onOpenContact();
  }

  return (
    <header className={`fg-header${floating ? ' fg-header--floating' : ''}`}>
      <div className="fg-header__inner">
        <Link to="/" className="fg-brand" aria-label={`${SITE.name} — ${SITE.fullName}, home`}>
          <picture className="fg-brand__pic" aria-hidden="true">
            <source srcSet="/brand/ane-logo.avif" type="image/avif" />
            <img
              src="/brand/ane-logo.webp"
              alt=""
              width={36}
              height={36}
              decoding="async"
              className="fg-brand__img"
            />
          </picture>
          <span className="fg-brand__word">
            {SITE.name}
            <span>.</span>
          </span>
        </Link>

        <nav className="fg-nav" aria-label="Main navigation">
          {SITE.nav.links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'page' : undefined}
                className={`fg-nav__link${active ? ' is-active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div ref={actionsRef} className="fg-header__actions">
          <button
            type="button"
            className="fg-btn fg-btn--primary fg-header__cta"
            aria-haspopup="dialog"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
          >
            <span>{SITE.nav.ctaLabel}</span>
            <Icon name="diagonal" size={16} className="fg-header__cta-icon" />
          </button>

          {onToggleMotion && (
            <button
              type="button"
              className={`fg-icon-pill fg-header__motion${menuOpen ? ' is-menu-open' : ''}`}
              aria-label={playing ? 'Pause motion' : 'Resume motion'}
              title={playing ? 'Pause motion' : 'Resume motion'}
              onClick={onToggleMotion}
            >
              <Icon name={playing ? 'pause' : 'play'} size={18} />
            </button>
          )}

          <button
            ref={toggleRef}
            type="button"
            className="fg-icon-pill fg-header__toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>

          <nav id="mobileMenu" aria-label="Mobile navigation" hidden={!menuOpen} className="fg-mobile-menu">
            <ul className="fg-mobile-menu__grid">
              {PRIMARY_MENU_LINKS.map(({ label, href }) => {
                const isActive = href === '/about' && pathname === href;
                return (
                  <li key={href}>
                    <Link
                      to={href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`fg-mobile-menu__item${isActive ? ' is-active' : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  to="/pricing"
                  aria-current={pathname === '/pricing' ? 'page' : undefined}
                  className={`fg-mobile-menu__item${pathname === '/pricing' ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  Pricing
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  className="fg-mobile-menu__item"
                  onClick={openContactFromMenu}
                >
                  Contact
                </button>
              </li>
              <li>
                <a
                  href={BOOK_CALL_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fg-mobile-menu__item fg-mobile-menu__item--accent"
                  onClick={() => setMenuOpen(false)}
                >
                  Book a call
                </a>
              </li>
            </ul>

            <div className="fg-mobile-menu__footer">
              {SECONDARY_MENU_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  aria-current={href === '/solutions' && pathname === href ? 'page' : undefined}
                  className="fg-mobile-menu__sublink"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
