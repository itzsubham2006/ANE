import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/common';
import { SERVICES } from '../data/serviceData';
import { Icon } from './Icons';

interface ContactPanelProps {
  open: boolean;
  onClose: () => void;
  initialForm?: boolean;
}

export default function ContactPanel({ open, onClose, initialForm = false }: ContactPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [showQuickForm, setShowQuickForm] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setShowQuickForm(initialForm);
      dialog.showModal();
      headingRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
      setShowQuickForm(false);
    }
  }, [open, initialForm]);

  useEffect(() => {
    if (dialogRef.current?.open) {
      headingRef.current?.focus();
    }
  }, [showQuickForm]);

  const handleQuickSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const details = new FormData(e.currentTarget);
    const text = `Hi ANE, I’d like a quote.\n\nName: ${details.get('name')}\nService: ${details.get('service')}\n\nProject details:\n${details.get('project')}`;
    window.open(`${SITE.contact.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <dialog
      ref={dialogRef}
      className="fg-dialog"
      aria-labelledby="contactModalTitle"
      aria-describedby="contactModalDesc"
      onClose={() => {
        setShowQuickForm(false);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="fg-dialog__head">
        <div>
          <p className="fg-dialog__eyebrow">{showQuickForm ? 'Quick WhatsApp inquiry' : 'Direct contact'}</p>
          <h2 ref={headingRef} tabIndex={-1} id="contactModalTitle" className="fg-dialog__title">
            {showQuickForm ? 'Message ANE' : SITE.contact.panelTitle}
          </h2>
        </div>
        <button type="button" className="fg-dialog__close" onClick={onClose} aria-label="Close contact dialog">
          <Icon name="close" size={20} />
        </button>
      </div>

      <p id="contactModalDesc" className="fg-dialog__intro">
        {showQuickForm
          ? 'Tell us what you have in mind. Your message opens in WhatsApp, where you can review and send it.'
          : SITE.contact.panelIntro}
      </p>

      {!showQuickForm ? (
        <>
          <ul aria-label="Contact methods" className="fg-dialog__list">
            <li>
              <a href={SITE.contact.emailHref} className="fg-dialog__item">
                <span className="fg-dialog__label">Email</span>
                <span className="fg-dialog__val">{SITE.contact.emailDisplay}</span>
              </a>
            </li>
            <li>
              <a href={SITE.contact.phoneHref} className="fg-dialog__item">
                <span className="fg-dialog__label">Phone</span>
                <span className="fg-dialog__val">{SITE.contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="fg-dialog__item"
              >
                <span className="fg-dialog__label">WhatsApp</span>
                <span className="fg-dialog__val fg-dialog__val--ext">
                  Chat on WhatsApp <Icon name="diagonal" size={16} />
                </span>
              </a>
            </li>
          </ul>

          <div className="fg-dialog__actions">
            <Link to="/contact" className="fg-btn fg-btn--primary fg-btn--lg" onClick={onClose}>
              Open Contact Form
            </Link>
            <button
              type="button"
              className="fg-btn fg-btn--secondary fg-btn--lg"
              onClick={() => setShowQuickForm(true)}
            >
              Quick WhatsApp Form
            </button>
          </div>
        </>
      ) : (
        <form className="fg-dialog__form" onSubmit={handleQuickSubmit}>
          <label className="fg-field">
            <span className="fg-field__label">Name</span>
            <input name="name" autoComplete="name" required maxLength={100} className="fg-input" />
          </label>
          <label className="fg-field">
            <span className="fg-field__label">Service</span>
            <select name="service" className="fg-input">
              <option>Not sure yet</option>
              {SERVICES.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
            </select>
          </label>
          <label className="fg-field">
            <span className="fg-field__label">Project details</span>
            <textarea
              name="project"
              required
              rows={3}
              maxLength={1500}
              placeholder="What would you like to build? Include your timing or budget if you know it."
              className="fg-input fg-input--area"
            />
          </label>
          <div className="fg-dialog__actions">
            <button type="submit" className="fg-btn fg-btn--primary">
              <span>Continue to WhatsApp</span>
              <Icon name="diagonal" size={16} />
            </button>
            <button type="button" className="fg-btn fg-btn--secondary" onClick={() => setShowQuickForm(false)}>
              Back to options
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
