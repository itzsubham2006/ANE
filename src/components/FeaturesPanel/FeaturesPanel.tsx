import { useEffect, useRef, useState } from 'react';
import { CORE_SERVICES } from '../../data/services';
import { Button } from '../Button/Button';
import styles from './FeaturesPanel.module.css';

const SERVICE_IMAGES: Record<string, string> = {
  seo: '/showcase/seo.svg',
  websites: '/showcase/websites.svg',
  automation: '/showcase/automation.svg',
  '3d-painting': '/showcase/painting-3d.svg',
};

const SHORT_LABELS: Record<string, string> = {
  seo: 'SEO',
  websites: 'Websites',
  automation: 'Automation',
  '3d-painting': '3D Painting',
};

const RING_SLOTS = Array.from({ length: 12 }, (_, i) => i % CORE_SERVICES.length);

export function FeaturesPanel() {
  const [mode, setMode] = useState<'ring' | 'detail'>('ring');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pausedRef = useRef(false);

  const displayIndex = hoveredIndex ?? activeIndex;
  const activeService = CORE_SERVICES[displayIndex] ?? CORE_SERVICES[0];
  const total = CORE_SERVICES.length;

  useEffect(() => {
    pausedRef.current = hoveredIndex !== null;
  }, [hoveredIndex]);

  useEffect(() => {
    if (mode !== 'ring') return;
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angleOffset = 0;
    let speed = 0.0045;
    let rafId = 0;
    let isVisible = true;
    let cancelled = false;

    const positionLabels = () => {
      const w = stage.clientWidth;
      const isSmall = w < 640;
      const lx = isSmall ? Math.min(138, w * 0.42) : Math.min(320, w * 0.44);
      const ly = isSmall ? 148 : 195;

      for (let i = 0; i < total; i++) {
        const el = labelRefs.current[i];
        if (!el) continue;
        const a = (i / total) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(a) * lx;
        const y = Math.sin(a) * ly;
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    };

    const positionCards = () => {
      const w = stage.clientWidth;
      const isSmall = w < 640;
      const rx = isSmall ? Math.min(132, w * 0.39) : Math.min(265, w * 0.36);
      const rz = isSmall ? 84 : 150;

      for (let i = 0; i < RING_SLOTS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = angleOffset + (i / RING_SLOTS.length) * Math.PI * 2;
        const x = Math.cos(a) * rx;
        const z = Math.sin(a) * rz;
        const y = z * 0.78;
        const depth = (z + rz) / (2 * rz);
        const scale = 0.78 + depth * 0.34;
        const rotY = -Math.cos(a) * 28;
        const rotZ = Math.sin(a) * 12;

        el.style.zIndex = String(Math.round(depth * 100));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    };

    const tick = () => {
      if (cancelled || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const targetSpeed = pausedRef.current ? 0 : 0.0045;
      speed += (targetSpeed - speed) * 0.08;
      angleOffset += speed;
      positionCards();
      rafId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      positionLabels();
      positionCards();
    };

    const start = () => {
      positionLabels();
      if (reducedMotion) {
        positionCards();
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (items) => {
        isVisible = items[0]?.isIntersecting ?? true;
        if (isVisible) start();
      },
      { threshold: 0.05 },
    );
    observer.observe(stage);

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', handleResize, { passive: true });

    start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, total]);

  const openDetail = (serviceIdx: number) => {
    setActiveIndex(serviceIdx);
    setHoveredIndex(null);
    setMode('detail');
  };

  const stepService = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <div className={styles.topBar}>
          <div>
            <p className={styles.eyebrow}>Services</p>
            <h2 id="services-heading" className="sr-only">
              Services
            </h2>
          </div>
          {mode === 'detail' && (
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => setMode('ring')}
            >
              &larr; Back to ring
            </button>
          )}
        </div>

        <div className={styles.stageWrap}>
          {mode === 'ring' ? (
            <div ref={stageRef} className={styles.ringScene}>
              {RING_SLOTS.map((serviceIdx, slotIdx) => {
                const service = CORE_SERVICES[serviceIdx];
                const isSelected = displayIndex === serviceIdx;

                return (
                  <button
                    key={`${service.id}-${slotIdx}`}
                    ref={(el) => {
                      cardRefs.current[slotIdx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredIndex(serviceIdx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(serviceIdx)}
                    onBlur={() => setHoveredIndex(null)}
                    onClick={() => openDetail(serviceIdx)}
                    aria-label={`Inspect ${service.title}`}
                    className={[styles.ringCard, isSelected ? styles.ringCardActive : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <img
                      src={SERVICE_IMAGES[service.id] ?? '/showcase/seo.svg'}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={styles.ringCardImg}
                    />
                  </button>
                );
              })}

              {CORE_SERVICES.map((service, index) => {
                const isSelected = displayIndex === index;
                return (
                  <button
                    key={`label-${service.id}`}
                    ref={(el) => {
                      labelRefs.current[index] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => openDetail(index)}
                    className={[styles.ringLabel, isSelected ? styles.ringLabelActive : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {SHORT_LABELS[service.id] ?? service.title}
                  </button>
                );
              })}

              <div className={styles.ringCenter}>
                <h3 className={styles.ringCenterTitle}>{activeService.title}</h3>
                <div className={styles.ringCenterImgWrap}>
                  <img
                    src={SERVICE_IMAGES[activeService.id] ?? '/showcase/seo.svg'}
                    alt={`${activeService.title} preview`}
                    className={styles.ringCardImg}
                  />
                </div>
                <p className={styles.ringCenterMeta}>
                  {activeService.category} &middot; Tap to explore
                </p>
              </div>
            </div>
          ) : (
            <div className={styles.detailSplit}>
              <div className={styles.detailInfo}>
                <p className={styles.eyebrow}>
                  {activeService.index} &mdash; {activeService.category}
                </p>
                <h3 className={styles.detailTitle}>{activeService.title}</h3>
                <div className={styles.detailMedia}>
                  <img
                    src={SERVICE_IMAGES[activeService.id] ?? '/showcase/seo.svg'}
                    alt={`${activeService.title} preview`}
                    className={styles.ringCardImg}
                  />
                </div>
                <p className={styles.detailSummary}>{activeService.summary}</p>
                <ul className={styles.deliverables}>
                  {activeService.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className={styles.detailActions}>
                  <Button to={`/request?service=${activeService.id}`}>
                    Request this service
                  </Button>
                  <div className={styles.arrowControls}>
                    <button
                      type="button"
                      className={styles.arrowBtn}
                      aria-label="Previous service"
                      onClick={() => stepService(-1)}
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      className={styles.arrowBtn}
                      aria-label="Next service"
                      onClick={() => stepService(1)}
                    >
                      &rarr;
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.stackStage}>
                {CORE_SERVICES.map((service, index) => {
                  const offset = (index - activeIndex + total) % total;
                  const x = offset * 34 - 28;
                  const y = offset * -10;
                  const z = -offset * 75;
                  const scale = 1 - offset * 0.08;
                  const opacity = offset === 0 ? 1 : Math.max(0.35, 1 - offset * 0.22);

                  return (
                    <button
                      key={`stack-${service.id}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Select ${service.title}`}
                      className={styles.stackCard}
                      style={{
                        zIndex: total - offset,
                        opacity,
                        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(-18deg) scale(${scale})`,
                      }}
                    >
                      <img
                        src={SERVICE_IMAGES[service.id] ?? '/showcase/seo.svg'}
                        alt=""
                        className={styles.ringCardImg}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
