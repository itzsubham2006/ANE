import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/common';

interface ContactPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactPanel({ open, onClose }: ContactPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="contact-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="contact-modal__panel">
        <div className="contact-modal__head">
          <p className="eyebrow">Direct contact</p>
          <button type="button" className="contact-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <h2 id="contactModalTitle" className="contact-modal__title">
          {SITE.contact.panelTitle}
        </h2>
        <p className="body-sm contact-modal__intro">{SITE.contact.panelIntro}</p>

        <div className="contact-modal__list">
          <a href={SITE.contact.emailHref} className="contact-modal__item">
            <span className="mono-meta">Email</span>
            <span className="contact-modal__val">{SITE.contact.emailDisplay}</span>
          </a>
          <a href={SITE.contact.phoneHref} className="contact-modal__item">
            <span className="mono-meta">Phone</span>
            <span className="contact-modal__val">{SITE.contact.phoneDisplay}</span>
          </a>
          <a
            href={SITE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-modal__item"
          >
            <span className="mono-meta">WhatsApp</span>
            <span className="contact-modal__val">Chat on WhatsApp →</span>
          </a>
        </div>

        <div className="contact-modal__footer">
          <Link to="/contact" className="btn btn--primary btn--md" onClick={onClose}>
            Open Contact Form
          </Link>
        </div>
      </div>
    </div>
  );
}

