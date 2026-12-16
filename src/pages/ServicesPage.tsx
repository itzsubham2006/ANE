import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { HaloReel, type HaloReelItem } from '../components/HaloReel/HaloReel';
import { CORE_SERVICES, type ServiceCategory } from '../data/services';
import styles from './ServicesPage.module.css';

type FilterValue = 'All' | ServiceCategory;
const FILTERS: FilterValue[] = ['All', 'Digital', 'Automation', '3D & Craft'];

const ALL_REEL_ENTRIES = CORE_SERVICES.flatMap((service) =>
  service.gallery.map((src) => ({ service, src })),
);

const REEL_ITEMS: HaloReelItem[] = ALL_REEL_ENTRIES.map(({ service, src }) => ({
  id: service.id,
  src,
  alt: service.title,
  title: service.title,
  subtitle: service.category,
}));

export function ServicesPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<FilterValue>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const targetIndex =
    selected === 'All'
      ? null
      : ALL_REEL_ENTRIES.findIndex(({ service }) => service.category === selected);

  const activeService = ALL_REEL_ENTRIES[activeIndex]?.service ?? CORE_SERVICES[0];

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Services</h1>
        <p className={styles.lead}>
          Drag or click any service card on the reel to inspect full deliverables and details.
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

      <HaloReel
        items={REEL_ITEMS}
        autoPlay={selected === 'All'}
        targetIndex={targetIndex}
        highlightedCategory={selected === 'All' ? null : selected}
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
              <span className={styles.centerHint}>
                {selected === 'All' ? 'Drag reel or click a card' : 'Click a highlighted card'}
              </span>
            </div>
          )
        }
      />
    </div>
  );
}
