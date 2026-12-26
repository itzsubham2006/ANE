import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/common';
import { Icon } from './Icons';

interface CtaBandProps {
  onOpenContact: () => void;
  playing?: boolean;
}

export default function CtaBand({ onOpenContact, playing = true }: CtaBandProps) {
  const artRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!playing || !artRef.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(artRef.current);
    return () => observer.disconnect();
  }, [playing]);

  return (
    <section aria-labelledby="project-invitation-title" className="fg-cta-section">
      <div className="fg-cta-card">
        <div className="fg-cta-card__copy">
          <p className="fg-cta-card__eyebrow">
            <span className="fg-eyebrow-diamond" aria-hidden="true" />
            Start a project
          </p>
          <h2 id="project-invitation-title" className="fg-cta-card__title">
            Let’s make your idea real.
          </h2>
          <p className="fg-cta-card__lead">
            Tell us what you want to make and who it’s for. We’ll help you decide what to build first.
          </p>
          <div className="fg-cta-card__actions">
            <button
              type="button"
              aria-haspopup="dialog"
              className="fg-btn fg-btn--primary fg-cta-card__btn"
              onClick={onOpenContact}
            >
              <span>Start your project</span>
              <Icon name="diagonal" size={16} className="fg-cta-card__arrow" />
            </button>
            <a href={SITE.contact.emailHref} className="fg-cta-card__email">
              Email ANE
            </a>
          </div>
        </div>

        <div
          ref={artRef}
          aria-hidden="true"
          className={`fg-cta-card__art${revealed ? ' is-revealed' : ''}`}
        >
          <svg viewBox="0 0 400 300" fill="none" className="fg-cta-card__svg">
            <defs>
              <pattern id="project-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#425725" />
              </pattern>
            </defs>
            <rect x="22" y="20" width="356" height="260" rx="24" fill="url(#project-grid)" opacity=".24" />
            <path d="M65 190 200 116 335 190 200 264 65 190Z" fill="#c2e373" stroke="#648143" />
            <path d="M65 154 200 80 335 154 200 228 65 154Z" fill="#d8fb85" fillOpacity=".8" stroke="#648143" />
            <path d="M65 118 200 44 335 118 200 192 65 118Z" fill="#e6ffa9" stroke="#648143" />
            <path d="m99 137 135-74m-101 93 135-74m-101 93 135-74M99 99l135 74M133 80l135 74M167 61l135 74" stroke="#91a969" />
            <path d="m65 190 68 37 67-37v-36l-67-37 67-37 68 37 67-37" stroke="#6d8547" strokeWidth="2" strokeLinejoin="round" />
            <path d="m65 190 68 37 67-37v-36l-67-37 67-37 68 37 67-37" stroke="#181b13" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="fg-cta-card__route" />
            <circle cx="65" cy="190" r="6" fill="#181b13" />
            <circle cx="335" cy="80" r="12" fill="#d8fb85" stroke="#181b13" />
            <circle cx="335" cy="80" r="5" fill="#181b13" />
          </svg>
        </div>
      </div>
    </section>
  );
}
