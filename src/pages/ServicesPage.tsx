import { useState } from 'react';
import { Button } from '../components/Button/Button';
import { ServiceCard } from '../components/ServiceCard/ServiceCard';
import { StateBox } from '../components/StateBox/StateBox';
import { CORE_SERVICES, type ServiceCategory } from '../data/services';
import styles from './ServicesPage.module.css';

type FilterValue = 'All' | ServiceCategory;

const FILTERS: FilterValue[] = ['All', 'Digital', 'Automation', '3D & Craft'];

export function ServicesPage() {
  const [selected, setSelected] = useState<FilterValue>('All');

  const filtered =
    selected === 'All'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((service) => service.category === selected);

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Services</h1>
        <p className={styles.lead}>
          Every engagement is scoped directly around your goals—whether you need higher search
          rankings, a new website, automated workflows, or custom 3D painting.
        </p>
      </div>

      <div className={styles.filters} role="group" aria-label="Filter services by category">
        {FILTERS.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(category)}
              className={[styles.filterBtn, isActive ? styles.filterBtnActive : '']
                .filter(Boolean)
                .join(' ')}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <StateBox
          kind="empty"
          title="No services match this filter"
          message="Try another category or request a custom service."
          action={<Button onClick={() => setSelected('All')}>Show all services</Button>}
        />
      ) : (
        <div className={styles.grid}>
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}
