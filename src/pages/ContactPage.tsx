import { Button } from '../components/Button/Button';
import styles from './ContactPage.module.css';

export function ContactPage() {
  return (
    <div className="container">
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Contact ANE</h1>
          <p className={styles.lead}>
            Reach out directly using the details below to discuss SEO, custom websites, business
            automation, or 3D printing.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.label}>Email</span>
            <a href="mailto:hello@ane.studio" className={styles.value}>
              hello@ane.studio
            </a>
            <p className={styles.note}>Direct project inquiries and file sharing.</p>
          </div>

          <div className={styles.card}>
            <span className={styles.label}>Services</span>
            <span className={styles.value}>Anything &amp; Everything</span>
            <p className={styles.note}>SEO, Websites, Business Automation &amp; 3D Printing.</p>
          </div>
        </div>

        <div>
          <Button to="/services" variant="secondary">
            Browse all services
          </Button>
        </div>
      </div>
    </div>
  );
}
