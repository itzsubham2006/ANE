import { Button } from '../components/Button/Button';
import { StateBox } from '../components/StateBox/StateBox';
import { isSupabaseConfigured } from '../lib/supabase';
import styles from './PortalPage.module.css';

export function PortalPage() {
  return (
    <div className="container">
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Client Portal</h1>
        <p className={styles.lead}>
          Sign in to track your service requests, upload reference files, and check project status.
        </p>

        {!isSupabaseConfigured ? (
          <StateBox
            kind="empty"
            title="Authentication not configured yet"
            message="Connect Supabase Auth and Storage in Phase 2 to enable client sign-in, request tracking, and file uploads."
            action={<Button to="/request">Submit a service request</Button>}
          />
        ) : (
          <StateBox
            kind="empty"
            title="Sign in coming in Phase 2"
            message="Supabase is detected. Client authentication and request history will be wired up in the next phase."
            action={<Button to="/request">Submit a service request</Button>}
          />
        )}
      </div>
    </div>
  );
}
