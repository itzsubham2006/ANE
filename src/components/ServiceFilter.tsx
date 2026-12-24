import { useState } from 'react';
import type { ServiceEntry } from '../content/services';
import './ServiceFilter.css';

type CategoryFilter = 'All' | ServiceEntry['category'];

const CATEGORIES: readonly CategoryFilter[] = [
  'All',
  'Web & Search',
  'Systems & AI',
  'Design & Print',
];

interface ServiceFilterProps {
  services: readonly ServiceEntry[];
}

export function ServiceFilter({ services }: ServiceFilterProps) {
  const [selected, setSelected] = useState<CategoryFilter>('All');

  const visible =
    selected === 'All'
      ? services
      : services.filter((item) => item.category === selected);

  return (
    <div>
      <div className="filter-bar" role="group" aria-label="Filter services by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className="filter-btn"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="service-grid">
        {visible.map((service) => (
          <article key={service.slug} className="service-card">
            <div className="card-top">
              <span className="card-num">{service.number}</span>
              <span className="card-cat">{service.category}</span>
            </div>
            <h2 className="card-title">{service.title}</h2>
            <p className="card-summary">{service.summary}</p>
            <a href={`/services/${service.slug}`} className="card-link">
              View scope
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
