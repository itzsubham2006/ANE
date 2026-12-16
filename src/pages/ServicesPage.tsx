import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { HaloReel, type HaloReelItem } from '../components/HaloReel/HaloReel';
import { StateBox } from '../components/StateBox/StateBox';
import { CORE_SERVICES, type ServiceCategory } from '../data/services';
import styles from './ServicesPage.module.css';

type FilterValue = 'All' | ServiceCategory;
const FILTERS: FilterValue[] = ['All', 'Digital', 'Automation', '3D & Craft'];

const SERVICE_IMAGES: Record<string, string> = {
  seo: '/showcase/seo.svg',
  websites: '/showcase/websites.svg',
  automation: '/showcase/automation.svg',
  '3d-painting': '/showcase/painting-3d.svg',
};

export function ServicesPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<FilterValue>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    selected === 'All'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((service) => service.category === selected);

  const reelItems: HaloReelItem[] = filtered.map((service) => ({
    id: service.id,
    src: SERVICE_IMAGES[service.id] ?? '/showcase/seo.svg',
    alt: service.title,
    title: service.title,
    subtitle: service.category,
  }));

  const activeService = filtered[activeIndex] ?? filtered[0];

  const handleFilter = (category: FilterValue) => {
    setSelected(category);
    setActiveIndex(0);
  };

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Services</h1>
        <p className={styles.lead}>
          Drag or click any service card on the reel to inspect full deliverables and request a
          quote.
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
              onClick={() => handleFilter(category)}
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
          message="Try another category or reset to view all services."
          action={<Button onClick={() => handleFilter('All')}>Show all services</Button>}
        />
      ) : (
        <HaloReel
          key={selected}
          items={reelItems}
          ariaLabel="ANE services reel"
          onActiveChange={setActiveIndex}
          onSelectItem={(item) => navigate(`/services/${item.id}`)}
          centerLabel={
            activeService && (
              <div className={styles.centerInfo}>
                <span className={styles.centerMeta}>
                  {activeService.index} &mdash; {activeService.category}
                </span>
                <h2 className={styles.centerTitle}>{activeService.title}</h2>
                <p className={styles.centerSummary}>{activeService.summary}</p>
                <Button to={`/services/${activeService.id}`}>View details</Button>
                <span className={styles.centerHint}>Drag reel or click a card</span>
              </div>
            )
          }
        />
      )}
    </div>
  );
}
