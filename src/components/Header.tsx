import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../data/common';

interface HeaderProps {
  onOpenContact: () => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="nav-bar">
          <div className="nav-inner">
            <Link to="/" className="nav-brand" aria-label={`${SITE.name} — ${SITE.fullName}`}>
              <span className="brand-mark" aria-hidden="true">
                <picture className="brand-pic">
                  <source srcSet="/brand/ane-symbol.avif" type="image/avif" />
                  <img
                    src="/brand/ane-symbol.webp"
                    alt=""
                    width={24}
                    height={18}
                    decoding="async"
                    className="brand-img"
                  />
                </picture>
              </span>
              <span className="brand-word">{SITE.name}</span>
            </Link>

            <nav className="nav-links" aria-label="Main">
              {SITE.nav.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`nav-link${pathname === link.href ? ' is-active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="nav-actions">
              <button type="button" className="nav-cta" onClick={onOpenContact}>
                {SITE.nav.ctaLabel}
              </button>
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={menuOpen}
                aria-controls="mobileMenu"
                onClick={() => setMenuOpen((v) => !v)}
              >
                {menuOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="mobileMenu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
                <span className="brand-mark" aria-hidden="true">
                  <picture className="brand-pic">
                    <source srcSet="/brand/ane-symbol.avif" type="image/avif" />
                    <img
                      src="/brand/ane-symbol.webp"
                      alt=""
                      width={24}
                      height={18}
                      decoding="async"
                      className="brand-img"
                    />
                  </picture>
                </span>
                <span className="brand-word">{SITE.name}</span>
              </Link>
              <button type="button" className="nav-toggle" onClick={() => setMenuOpen(false)}>
                Close
              </button>
            </div>

            <nav className="mobile-menu__nav" aria-label="Mobile">
              {SITE.nav.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mobile-menu__cta">
              <button
                type="button"
                className="nav-cta"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenContact();
                }}
              >
                {SITE.nav.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

