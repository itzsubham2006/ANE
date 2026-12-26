import { SITE } from '../../data/common';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export default function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <section className="fg-container fg-legal">
      <p className="fg-eyebrow-pill">
        <span className="fg-eyebrow-dot" aria-hidden="true" />
        Legal
      </p>
      <h1 className="fg-legal__title">
        {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      </h1>
      <p className="fg-legal__meta">
        Last updated: 2026 · {SITE.name} ({SITE.fullName})
      </p>

      <div className="fg-legal__card">
        {isPrivacy ? (
          <>
            <h2>1. Information We Collect</h2>
            <p>
              When you contact ANE via email, phone, WhatsApp, or our contact form, we collect only the details you voluntarily provide (such as your name, email address, phone number, and project requirements) to respond to your inquiry and scope your project.
            </p>
            <h2>2. How We Use Information</h2>
            <p>
              Your information is used strictly for project communication, technical scoping, service delivery, and client support. We do not sell, rent, or trade your personal information to third parties.
            </p>
            <h2>3. Data Security &amp; Retention</h2>
            <p>
              We maintain reasonable administrative and technical safeguards to protect project correspondence and client files. You may request deletion or updates to your contact records at any time by emailing{' '}
              <a href={SITE.contact.emailHref} className="fg-inline-link">
                {SITE.contact.emailDisplay}
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <h2>1. Scope &amp; Deliverables</h2>
            <p>
              All 3D modeling, software &amp; SaaS development, AI automation, digital marketing, and IT solutions projects are governed by mutually agreed project scopes, timelines, and milestone deliverables confirmed before work begins.
            </p>
            <h2>2. Third-Party Infrastructure</h2>
            <p>
              Domain registration, cloud hosting, third-party APIs, and external software subscriptions are billed separately or managed under agreed client accounts unless explicitly included in a written proposal.
            </p>
            <h2>3. Intellectual Property</h2>
            <p>
              Upon full settlement of agreed milestones, custom deliverables created specifically for the client transfer as specified in the project agreement. For questions, reach us at{' '}
              <a href={SITE.contact.emailHref} className="fg-inline-link">
                {SITE.contact.emailDisplay}
              </a>
              .
            </p>
          </>
        )}
      </div>
    </section>
  );
}
