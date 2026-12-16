import { useLayoutEffect, useRef, useSyncExternalStore, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_GROUPS = [
  {
    title: 'Services',
    links: [
      { label: 'SEO & Search Growth', to: '/services/seo' },
      { label: 'Custom Websites', to: '/services/websites' },
      { label: 'Business Automation', to: '/services/automation' },
      { label: '3D Painting', to: '/services/3d-painting' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'All Services', to: '/services' },
      { label: 'Request a Service', to: '/request' },
    ],
  },
] as const;

const minuteStore = {
  subscribe(callback: () => void) {
    const id = window.setInterval(callback, 15_000);
    return () => window.clearInterval(id);
  },
};

function useLocalClock() {
  return useSyncExternalStore(
    minuteStore.subscribe,
    () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date()),
    () => '',
  );
}

function FooterWordmark({ text }: { text: string }) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;

    const fit = () => {
      const natural = measure.getBoundingClientRect().width + 6;
      if (natural <= 6) return;
      const size = Math.min((box.clientWidth / natural) * 52, 168);
      box.style.setProperty('--wordmark-size', `${size}px`);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    void document.fonts?.ready.then(fit).catch(() => {});

    return () => ro.disconnect();
  }, [text]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--wx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--wy', `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={boxRef} aria-hidden="true" onPointerMove={handleMove} className={styles.wordmarkBox}>
      <span ref={measureRef} className={styles.measure}>
        {text}
      </span>
      <div className={styles.wordmarkMotion}>
        <div className={styles.wordmarkStack}>
          <span className={[styles.wordmarkText, styles.wordmarkBase].join(' ')}>{text}</span>
          <span className={[styles.wordmarkText, styles.wordmarkGlow].join(' ')}>{text}</span>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const time = useLocalClock();

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brandLink}>
              <span>ANE</span>
            </Link>
            <p className={styles.tagline}>
              Anything and Everything — SEO, custom websites, business automation, and 3D painting
              built to order.
            </p>
          </div>

          <nav aria-label="Footer navigation" className={styles.navGrid}>
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <p className={styles.groupTitle}>{group.title}</p>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className={styles.link}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.metaBar}>
          <p>&copy; {CURRENT_YEAR} ANE. All rights reserved.</p>
          <div className={styles.metaRight}>
            <span className={styles.clock}>{time ? `Local ${time}` : ''}</span>
            <button type="button" onClick={scrollToTop} className={styles.topBtn}>
              Back to top
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={styles.topArrow}
              >
                <path
                  d="M8 13V3M3.5 7.5L8 3l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.wordmarkPad}>
        <FooterWordmark text="ANE" />
      </div>
    </footer>
  );
}
