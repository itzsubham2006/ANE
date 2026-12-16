import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import styles from './HaloReel.module.css';

export interface HaloReelItem {
  id: string;
  src?: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

interface HaloReelProps {
  items: HaloReelItem[];
  cardWidth?: number;
  cardHeight?: number;
  minScale?: number;
  radiusXRatio?: number;
  centerXRatio?: number;
  radiusYRatio?: number;
  autoPlay?: boolean;
  holdDuration?: number;
  stepDuration?: number;
  pauseOnHover?: boolean;
  spread?: number;
  maxCards?: number;
  dragSensitivity?: number;
  centerLabel?: ReactNode;
  onActiveChange?: (index: number) => void;
  onSelectItem?: (item: HaloReelItem, index: number) => void;
  ariaLabel?: string;
}

const TAU = Math.PI * 2;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function HaloReel({
  items,
  cardWidth = 130,
  cardHeight = 180,
  minScale = 0.4,
  radiusXRatio = 0.45,
  centerXRatio = 0,
  radiusYRatio = 0.36,
  autoPlay = true,
  holdDuration = 1000,
  stepDuration = 700,
  pauseOnHover = true,
  spread = 1.2,
  maxCards = 48,
  dragSensitivity = 1,
  centerLabel,
  onActiveChange,
  onSelectItem,
  ariaLabel = 'Services carousel',
}: HaloReelProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const count = items.length;
  const rotRef = useRef(0);
  const animRef = useRef<{ from: number; to: number; start: number; dur: number } | null>(null);
  const hoverRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ left: 0, top: 0, angle: 0, x: 0, y: 0 });
  const lastActiveRef = useRef(-1);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const measure = () => setSize({ w: node.offsetWidth, h: node.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const radiusX = size.w * radiusXRatio;
  const radiusY = size.h * radiusYRatio;
  const slots = count
    ? clamp(
        Math.ceil(TAU * Math.max(radiusX / (cardWidth * spread), radiusY / (cardHeight * spread))),
        count,
        Math.max(count, maxCards),
      )
    : 0;
  const step = slots ? TAU / slots : 0;
  const fit = size.w
    ? clamp(Math.min(size.w / (radiusX + cardWidth), size.h / (2 * radiusY + cardHeight)), 0.45, 1)
    : 1;
  const cardW = cardWidth * fit;
  const cardH = cardHeight * fit;

  const layoutCards = useCallback(() => {
    if (!slots || !count) return;
    const rot = rotRef.current;
    let bestSlot = 0;
    let bestCos = -2;

    for (let i = 0; i < slots; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const theta = i * step + rot;
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      const x = c * radiusX;
      const y = s * radiusY;
      const scale = minScale + (1 - minScale) * ((c + 1) / 2);

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.zIndex = String(Math.round(scale * 1000));

      if (c > bestCos) {
        bestCos = c;
        bestSlot = i;
      }
    }

    const activeIdx = bestSlot % count;
    if (activeIdx !== lastActiveRef.current) {
      lastActiveRef.current = activeIdx;
      onActiveChange?.(activeIdx);
    }
  }, [count, minScale, onActiveChange, radiusX, radiusY, slots, step]);

  useEffect(() => {
    layoutCards();
  }, [layoutCards]);

  useEffect(() => {
    if (!count || !slots) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let holdTimer = 0;
    let visible = true;
    let cancelled = false;

    const scheduleNext = () => {
      if (!autoPlay || cancelled) return;
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (draggingRef.current || (pauseOnHover && hoverRef.current) || !visible || document.hidden) {
          scheduleNext();
          return;
        }
        animRef.current = {
          from: rotRef.current,
          to: rotRef.current - step,
          start: performance.now(),
          dur: stepDuration,
        };
      }, holdDuration);
    };

    const tick = (now: number) => {
      if (cancelled || !visible || document.hidden) {
        rafId = 0;
        return;
      }
      const anim = animRef.current;
      if (anim) {
        const p = Math.min(1, (now - anim.start) / anim.dur);
        rotRef.current = anim.from + (anim.to - anim.from) * easeInOut(p);
        layoutCards();
        if (p >= 1) {
          animRef.current = null;
          scheduleNext();
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
      },
      { threshold: 0.05 },
    );
    if (stageRef.current) io.observe(stageRef.current);

    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);

    start();
    scheduleNext();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [autoPlay, count, holdDuration, layoutCards, pauseOnHover, slots, step, stepDuration]);

  const pointerAngle = (clientX: number, clientY: number) => {
    const { left, top } = dragStartRef.current;
    return Math.atan2(
      (clientY - top - size.h / 2) / (radiusY || 1),
      (clientX - left - size.w * centerXRatio) / (radiusX || 1),
    );
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    dragStartRef.current = { left: rect.left, top: rect.top, angle: 0, x: e.clientX, y: e.clientY };
    dragStartRef.current.angle = pointerAngle(e.clientX, e.clientY);
    draggingRef.current = true;
    dragMovedRef.current = false;
    animRef.current = null;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    if (Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y) > 6) {
      dragMovedRef.current = true;
    }
    const angle = pointerAngle(e.clientX, e.clientY);
    const delta = ((angle - dragStartRef.current.angle + Math.PI * 3) % TAU) - Math.PI;
    dragStartRef.current.angle = angle;
    rotRef.current += delta * dragSensitivity;
    layoutCards();
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (!step) return;
    const snapped = Math.round(rotRef.current / step) * step;
    animRef.current = { from: rotRef.current, to: snapped, start: performance.now(), dur: 420 };
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir || !step) return;
    e.preventDefault();
    const target = Math.round(rotRef.current / step) * step - dir * step;
    animRef.current = { from: rotRef.current, to: target, start: performance.now(), dur: stepDuration };
  };

  if (!count) return null;

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={styles.stage}
    >
      {centerLabel && (
        <div
          className={styles.centerSlot}
          style={{ left: size.w * centerXRatio + radiusX + cardW / 2 }}
        >
          <div className={styles.centerInner}>{centerLabel}</div>
        </div>
      )}

      {Array.from({ length: slots }, (_, i) => {
        const item = items[i % count];
        const decorative = i >= count;
        return (
          <button
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            type="button"
            aria-hidden={decorative || undefined}
            tabIndex={decorative ? -1 : 0}
            aria-label={decorative ? undefined : `View ${item.title ?? 'service'}`}
            onPointerEnter={() => {
              hoverRef.current = true;
            }}
            onPointerLeave={() => {
              hoverRef.current = false;
            }}
            onClick={() => {
              if (!dragMovedRef.current) onSelectItem?.(item, i % count);
            }}
            className={styles.card}
            style={{
              width: cardW,
              height: cardH,
              left: `${centerXRatio * 100}%`,
              marginLeft: -cardW / 2,
              marginTop: -cardH / 2,
            }}
          >
            {item.src ? (
              <img
                src={item.src}
                alt={decorative ? '' : (item.alt ?? item.title ?? '')}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={styles.cardImg}
              />
            ) : (
              <div className={styles.cardFallback}>
                {item.title && <span className={styles.cardTitle}>{item.title}</span>}
                {item.subtitle && <span className={styles.cardSub}>{item.subtitle}</span>}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
