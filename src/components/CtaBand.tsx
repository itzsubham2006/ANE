import { SITE } from '../data/common';

interface CtaBandProps {
  onOpenContact: () => void;
}

export default function CtaBand({ onOpenContact }: CtaBandProps) {
  return (
    <section className="section-rule">
      <div className="container cta-band">
        <div className="cta-band__copy">
          <h2 className="h-section">
            {SITE.contact.ctaHeadingLead}{' '}
            <span className="text-accent">{SITE.contact.ctaHeadingAccent}</span>
          </h2>
          <p className="lead cta-band__supporting">{SITE.contact.ctaSupporting}</p>
          <p className="mono-meta cta-band__meta">{SITE.contact.ctaMeta}</p>
        </div>
        <div className="cta-band__action">
          <button type="button" className="btn btn--primary btn--lg" onClick={onOpenContact}>
            {SITE.contact.ctaButton}
          </button>
        </div>
      </div>
    </section>
  );
}

