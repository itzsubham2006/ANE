import { useEffect, useState, type FormEvent } from 'react';
import { SITE } from '../../data/common';
import { SERVICES } from '../../data/serviceData';

const BUDGET_OPTIONS = [
  'Under ₹15K / $200',
  '₹15K–₹50K / $200–$600',
  '₹50K+ / $600+',
  'Custom Scope',
] as const;

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([SERVICES[0].shortTitle]);
  const [otherService, setOtherService] = useState('');
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: boolean;
    email?: boolean;
    other?: boolean;
    message?: boolean;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!showSuccessPopup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSuccessPopup(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSuccessPopup]);

  const isOtherSelected = selectedServices.includes('Other');

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label)
        ? prev.length > 1
          ? prev.filter((item) => item !== label)
          : prev
        : [...prev, label],
    );
  };

  const validate = () => {
    const trimmedEmail = email.trim();
    const next = {
      name: name.trim().length < 2,
      email: trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail),
      other: isOtherSelected && otherService.trim().length < 2,
      message: message.trim().length < 10,
    };
    setErrors(next);
    return !next.name && !next.email && !next.other && !next.message;
  };

  const buildSummary = () => {
    const servicesList = selectedServices.map((s) =>
      s === 'Other' && otherService.trim() ? `Other (${otherService.trim()})` : s,
    );
    return [
      `Name: ${name.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Services: ${servicesList.join(', ')}`,
      `Budget Range: ${budget}`,
      '',
      'Project Details:',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const sheetUrl = (import.meta.env.VITE_GOOGLE_SHEETS_URL as string | undefined)?.trim();
    const servicesList = selectedServices.map((s) =>
      s === 'Other' && otherService.trim() ? `Other (${otherService.trim()})` : s,
    );

    if (!sheetUrl) {
      const subject = encodeURIComponent(`[ANE Inquiry] ${selectedServices[0]} — ${name.trim()}`);
      const body = encodeURIComponent(buildSummary());
      setStatus({
        type: 'success',
        text: 'Opening your email client with your inquiry (add VITE_GOOGLE_SHEETS_URL in .env to save directly to Google Sheets).',
      });
      window.location.href = `${SITE.contact.emailHref}?subject=${subject}&body=${body}`;
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await fetch(sheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          name: name.trim(),
          phone: phone.trim() || '-',
          email: email.trim() || '-',
          services: servicesList.join(', '),
          budget,
          message: message.trim(),
        }),
      });

      setName('');
      setPhone('');
      setEmail('');
      setSelectedServices([SERVICES[0].shortTitle]);
      setOtherService('');
      setBudget(BUDGET_OPTIONS[1]);
      setMessage('');
      setShowSuccessPopup(true);
      setStatus({
        type: 'success',
        text: 'Submitted! We will reach you within 24 hours.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not submit right now. Please try again or email us directly at info@ane.services.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contact.emailDisplay);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = SITE.contact.emailHref;
    }
  };

  return (
    <section className="container contact-page">
      {/* 1. Top Heading */}
      <div className="contact-hero">
        <p className="eyebrow">Reach Out to Us</p>
        <h1 className="h-hero contact-page__title">Contact Us</h1>
        <p className="lead contact-page__lead">{SITE.contact.pageIntro}</p>
      </div>

      {/* 2. Quick Connect Dark Banner */}
      <div className="contact-banner">
        <div className="contact-banner__left">
          <span className="contact-banner__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <div>
            <h2 className="contact-banner__title">Direct Studio Consultation Line</h2>
            <p className="contact-banner__sub">
              Fast scoping for 3D modeling, SaaS platforms, AI automation, and custom software.
            </p>
          </div>
        </div>
        <div className="contact-banner__actions">
          <a href={SITE.contact.phoneHref} className="btn btn--md contact-banner__btn-light">
            Call {SITE.contact.phoneDisplay}
          </a>
          <a
            href={SITE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--md contact-banner__btn-outline"
          >
            WhatsApp Chat
          </a>
        </div>
      </div>

      {/* 3. 4 Info Cards Row */}
      <div className="contact-cards-row">
        <article className="contact-info-card">
          <span className="contact-info-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <h3 className="contact-info-card__title">Our Address</h3>
          <p className="body-sm">
            {SITE.location.landmark},<br />
            {SITE.location.city}, {SITE.location.state} {SITE.location.postalCode}
          </p>
        </article>

        <article className="contact-info-card">
          <span className="contact-info-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <h3 className="contact-info-card__title">Phone</h3>
          <p className="body-sm">
            <a href={SITE.contact.phoneHref} className="inline-link">
              {SITE.contact.phoneDisplay}
            </a>
            <br />
            Direct Studio &amp; WhatsApp
          </p>
        </article>

        <article className="contact-info-card">
          <span className="contact-info-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </span>
          <h3 className="contact-info-card__title">Email</h3>
          <p className="body-sm">
            <a href={SITE.contact.emailHref} className="inline-link">
              {SITE.contact.emailDisplay}
            </a>
          </p>
          <button type="button" className="contact-copy-mini" onClick={handleCopyEmail}>
            {copiedEmail ? 'Copied!' : 'Copy email'}
          </button>
        </article>

        <article className="contact-info-card">
          <span className="contact-info-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </span>
          <h3 className="contact-info-card__title">Hours</h3>
          <p className="body-sm">
            Mon–Sat: 9:30 AM – 7:00 PM
            <br />
            Remote Delivery: Global
          </p>
        </article>
      </div>

      {/* 4. 2-Column Inquiry Form + Map & Follow Updates */}
      <div className="contact-page__grid">
        {/* Left: Send us an Inquiry */}
        <div className="contact-form-wrap">
          <div className="contact-form-head">
            <h2 className="contact-form-head__title">Send us an Inquiry</h2>
            <p className="body-sm">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="cfName" className="form-label">
                  Full Name *
                </label>
                <input
                  id="cfName"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`form-input${errors.name ? ' is-error' : ''}`}
                  placeholder="Enter your name"
                />
                {errors.name && (
                  <p className="form-error">Please enter at least 2 characters.</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="cfPhone" className="form-label">
                  Phone Number
                </label>
                <input
                  id="cfPhone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  placeholder="+91 00000 00000"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="cfEmail" className="form-label">
                Email Address (Optional)
              </label>
              <input
                id="cfEmail"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`form-input${errors.email ? ' is-error' : ''}`}
                placeholder="example@email.com"
              />
              {errors.email && <p className="form-error">Please enter a valid email address.</p>}
            </div>

            <div className="form-field">
              <span className="form-label">Services Needed (Select one or more)</span>
              <div className="form-chips" role="group" aria-label="Services needed">
                {SERVICES.map((s) => {
                  const active = selectedServices.includes(s.shortTitle);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      aria-pressed={active}
                      className={`form-chip${active ? ' is-active' : ''}`}
                      onClick={() => toggleService(s.shortTitle)}
                    >
                      {s.shortTitle}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-pressed={isOtherSelected}
                  className={`form-chip${isOtherSelected ? ' is-active' : ''}`}
                  onClick={() => toggleService('Other')}
                >
                  Other
                </button>
              </div>
            </div>

            {/* Conditional Input Box when "Other" is chosen */}
            {isOtherSelected && (
              <div className="form-field form-other-box">
                <label htmlFor="cfOtherService" className="form-label">
                  Specify Other Service / Requirement *
                </label>
                <input
                  id="cfOtherService"
                  name="otherService"
                  type="text"
                  value={otherService}
                  onChange={(e) => setOtherService(e.target.value)}
                  className={`form-input${errors.other ? ' is-error' : ''}`}
                  placeholder="Describe the custom service or solution you need..."
                  autoFocus
                />
                {errors.other && (
                  <p className="form-error">Please describe your custom requirement.</p>
                )}
              </div>
            )}

            <div className="form-field">
              <span className="form-label">Estimated Budget</span>
              <div className="form-chips" role="radiogroup" aria-label="Estimated budget">
                {BUDGET_OPTIONS.map((opt) => {
                  const active = budget === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`form-chip${active ? ' is-active' : ''}`}
                      onClick={() => setBudget(opt)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="cfMessage" className="form-label">
                  Message / Project Details *
                </label>
                <span className="form-char">{message.trim().length} chars</span>
              </div>
              <textarea
                id="cfMessage"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`form-input form-textarea${errors.message ? ' is-error' : ''}`}
                placeholder="How can we help you?"
              />
              {errors.message && (
                <p className="form-error">Please provide at least 10 characters.</p>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={submitting}
                className="btn btn--primary btn--lg form-submit-btn"
              >
                {submitting ? 'Sending...' : 'Send Inquiry →'}
              </button>
            </div>
            {status && (
              <p
                className={`form-status${status.type === 'error' ? ' is-error' : ' is-success'}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            )}
          </form>
        </div>

        {/* Right: Quick Requirement Box + Embedded Map + Follow Our Updates */}
        <div className="contact-info-col">
          <div className="contact-direct-box">
            <p className="eyebrow">Direct Requirements</p>
            <h3 className="contact-direct-box__title">Prefer Email or WhatsApp?</h3>
            <p className="body-sm contact-direct-box__sub">
              You can also send your project requirements, files, or brief directly on email or WhatsApp.
            </p>
            <div className="contact-direct-box__actions">
              <a href={SITE.contact.emailHref} className="btn btn--primary btn--md contact-direct-box__btn">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email Requirement</span>
              </a>
              <a
                href={SITE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--md contact-direct-box__btn"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    fill="#25D366"
                    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"
                  />
                </svg>
                <span>WhatsApp Requirement</span>
              </a>
            </div>
          </div>

          <div className="studio-map-card">
            <div className="studio-map-wrap studio-map-wrap--tall">
              <iframe
                title="ANE Studio Location — Kokrajhar, Assam"
                src="https://maps.google.com/maps?q=Central+Institute+of+Technology+Kokrajhar+Assam+783370&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="studio-map-iframe"
              />
            </div>
            <div className="studio-map-footer">
              <div>
                <p className="studio-map-footer__name">
                  {SITE.name} ({SITE.fullName})
                </p>
                <p className="body-sm">
                  {SITE.location.landmark}, {SITE.location.city}, {SITE.location.state}{' '}
                  {SITE.location.postalCode}
                </p>
              </div>
              <a
                href={SITE.location.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--md"
              >
                Open in Maps →
              </a>
            </div>
          </div>

          <div className="contact-follow-card">
            <h3 className="contact-follow-card__title">Follow Our Updates</h3>
            <p className="body-sm">Stay connected with ANE projects, launches, and digital insights.</p>
            <div className="contact-follow-card__socials">
              {SITE.contact.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-follow-btn"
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
                        <linearGradient id="igGradContact" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#F58529" />
                          <stop offset="50%" stopColor="#DD2A7B" />
                          <stop offset="100%" stopColor="#515BD4" />
                        </linearGradient>
                      </defs>
                      <path
                        fill="url(#igGradContact)"
                        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
                      />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Centered Submission Success Popup */}
      {showSuccessPopup && (
        <div
          className="contact-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submitSuccessTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSuccessPopup(false);
          }}
        >
          <div className="submit-popup__panel">
            <span className="submit-popup__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.4">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <h2 id="submitSuccessTitle" className="submit-popup__title">
              Submitted!
            </h2>
            <p className="body-sm submit-popup__body">
              Your inquiry has been received. Our team will reach you within 24 hours.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--md submit-popup__btn"
              onClick={() => setShowSuccessPopup(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
