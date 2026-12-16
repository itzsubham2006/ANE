import { Button } from '../Button/Button';
import { ParticleText } from '../ParticleText/ParticleText';
import styles from './MarqueeHero.module.css';

export interface ShowcaseImage {
  src: string;
  alt: string;
}

interface MarqueeHeroProps {
  tagline: string;
  description: string;
  ctaText: string;
  ctaTo: string;
  secondaryText?: string;
  secondaryTo?: string;
  images: ShowcaseImage[];
}

export function MarqueeHero({
  tagline,
  description,
  ctaText,
  ctaTo,
  secondaryText,
  secondaryTo,
  images,
}: MarqueeHeroProps) {
  const renderGroup = (isDuplicate: boolean) => (
    <div className={styles.marqueeGroup} aria-hidden={isDuplicate || undefined}>
      {images.map((item, index) => (
        <div
          key={`${isDuplicate ? 'dup' : 'main'}-${item.src}-${index}`}
          className={[styles.card, index % 2 === 0 ? styles.cardEven : styles.cardOdd].join(' ')}
        >
          <img
            src={item.src}
            alt={isDuplicate ? '' : item.alt}
            loading="lazy"
            decoding="async"
            className={styles.cardImg}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <ParticleText text="ANE" />
      <h1 id="hero-heading" className="sr-only">
        ANE
      </h1>

      <div className={styles.topBar}>
        <p className={styles.tagline}>{tagline}</p>
      </div>

      <div className={styles.spacer} aria-hidden="true" />

      <div className={styles.bottomContent}>
        <p className={styles.description}>{description}</p>
        <div className={styles.ctaWrap}>
          <Button to={ctaTo}>{ctaText}</Button>
          {secondaryText && secondaryTo && (
            <Button to={secondaryTo} variant="secondary">
              {secondaryText}
            </Button>
          )}
        </div>
      </div>

      <div className={styles.marqueeViewport}>
        <div className={styles.marqueeTrack}>
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}
