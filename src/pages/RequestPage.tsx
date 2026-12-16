import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { StateBox } from '../components/StateBox/StateBox';
import { CORE_SERVICES } from '../data/services';
import styles from './RequestPage.module.css';

export function RequestPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? CORE_SERVICES[0].id;

  const [serviceId, setServiceId] = useState(initialService);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const serviceTitle =
    CORE_SERVICES.find((s) => s.id === serviceId)?.title ?? 'Other / Multiple services';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `ANE Service Inquiry: ${serviceTitle}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${serviceTitle}\n\nDetails:\n${details}`,
  )}`;

  return (
    <div className="container">
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Request a service</h1>
          <p className={styles.lead}>
            Tell us what you need—SEO, a custom website, business automation, 3D printing, or a
            combination.
          </p>
        </div>

        {submitted ? (
          <div className={styles.notice}>
            <StateBox
              kind="empty"
              title="Inquiry ready to send"
              message={`Thanks, ${name}. Open your email client with your pre-filled brief for ${serviceTitle}, or edit your details below.`}
              action={
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a href={mailtoHref} style={{ textDecoration: 'none' }}>
                    <Button type="button">Open in email app</Button>
                  </a>
                  <Button variant="secondary" onClick={() => setSubmitted(false)}>
                    Edit details
                  </Button>
                </div>
              }
            />
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="service" className={styles.label}>
                Service
              </label>
              <select
                id="service"
                className={styles.select}
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
              >
                {CORE_SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
                <option value="custom">Other / Multiple services</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>
                Your name
              </label>
              <input
                id="name"
                type="text"
                required
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="details" className={styles.label}>
                Project details
              </label>
              <textarea
                id="details"
                required
                className={styles.textarea}
                placeholder="Describe your goals, timeline, or reference materials..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            <div>
              <Button type="submit">Prepare inquiry</Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
