import type { ReactNode } from 'react';
import styles from './StateBox.module.css';

interface StateBoxProps {
  kind: 'loading' | 'empty' | 'error';
  title: string;
  message: string;
  action?: ReactNode;
}

export function StateBox({ kind, title, message, action }: StateBoxProps) {
  const classes = [styles.box, kind === 'error' ? styles.error : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {action}
    </div>
  );
}
