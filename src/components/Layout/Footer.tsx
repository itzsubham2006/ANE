import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.brandTitle}>ANE — Anything and Everything</p>
          <p className={styles.brandCopy}>
            SEO, custom websites, business automation, and 3D painting delivered for clients.
          </p>
        </div>

        <div>
          <nav className={styles.links} aria-label="Footer navigation">
            <Link to="/services">Services</Link>
            <Link to="/request">Request a Service</Link>
            <Link to="/portal">Client Portal</Link>
          </nav>
          <p className={styles.copy}>
            &copy; {CURRENT_YEAR} ANE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
