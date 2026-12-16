import type { ServiceItem } from '../../data/services';
import { Button } from '../Button/Button';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.index}>{service.index}</span>
        <span className={styles.category}>{service.category}</span>
      </div>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.summary}>{service.summary}</p>
      <ul className={styles.list}>
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className={styles.action}>
        <Button to={`/request?service=${service.id}`} variant="secondary">
          Request this service
        </Button>
      </div>
    </article>
  );
}
