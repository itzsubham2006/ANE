import { useEffect, useState } from 'react';
import './MobileMenu.css';

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  links: readonly NavLink[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function MobileMenu({
  links,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="mobile-only">
      <button
        type="button"
        className="burger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen((prev) => !prev)}
      >
        <i />
        <i />
      </button>

      <nav
        id="mobile-nav-drawer"
        className={`menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        aria-label="Mobile menu"
      >
        <div className="menu-inner">
          <p className="menu-eyebrow">Menu</p>
          <ul className="menu-list">
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-foot">
            <a href={ctaHref} className="pill" onClick={() => setOpen(false)}>
              <span>{ctaLabel}</span>
            </a>
            <a href={secondaryHref} className="menu-ghost" onClick={() => setOpen(false)}>
              {secondaryLabel}
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
