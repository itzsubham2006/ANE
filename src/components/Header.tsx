import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../data/common';
import { Icon } from './Icons';

interface HeaderProps {
  onOpenContact: () => void;
  floating?: boolean;
  playing?: boolean;
  onToggleMotion?: () => void;
}

export default function Header({ onOpenContact, floating = false, playing, onToggleMotion }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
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

          <div className="fg-header__actions">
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
                className="fg-icon-pill fg-header__motion"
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
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobileMenu"
          className="fg-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="fg-drawer">
            <div className="fg-drawer__top">
              <Link to="/" className="fg-brand" onClick={() => setMenuOpen(false)}>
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
              <button
                type="button"
                className="fg-icon-pill"
                aria-label="Close navigation"
                onClick={() => setMenuOpen(false)}
              >
                <Icon name="close" size={22} />
              </button>
            </div>

            <nav className="fg-drawer__nav" aria-label="Mobile navigation">
              {SITE.nav.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={`fg-drawer__link${pathname === link.href ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="fg-drawer__foot">
              <button
                type="button"
                className="fg-btn fg-btn--primary fg-btn--lg fg-drawer__cta"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenContact();
                }}
              >
                <span>{SITE.nav.ctaLabel}</span>
                <Icon name="diagonal" size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
