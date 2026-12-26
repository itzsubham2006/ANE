import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/common';
import { Icon, type IconName } from '../Icons';
import RotundaBackground from '../RotundaBackground';
import CtaBand from '../CtaBand';

interface HomePageProps {
  onOpenContact: () => void;
  playing: boolean;
}

const CAPABILITIES: readonly {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  imageBase: string;
  w: number;
  h: number;
  angle: string;
}[] = [
  { id: 'branding', label: 'Branding', icon: 'design', href: '/services/social-media-digital-marketing', imageBase: '/images/studio-branding', w: 640, h: 640, angle: '4deg' },
  { id: 'logos', label: 'Logos', icon: 'spark', href: '/services/social-media-digital-marketing', imageBase: '/images/studio-logo-design', w: 1080, h: 810, angle: '4deg' },
  { id: 'webapps', label: 'Web Apps', icon: 'code', href: '/services/software-saas-development', imageBase: '/images/studio-web-app', w: 960, h: 600, angle: '-5deg' },
  { id: 'hosting', label: 'Domains & Hosting', icon: 'globe', href: '/services/it-digital-solutions', imageBase: '/images/studio-domains-hosting', w: 612, h: 405, angle: '3deg' },
  { id: 'automation', label: 'Automation', icon: 'automation', href: '/services/ai-business-automation', imageBase: '/images/studio-ai-automation', w: 960, h: 480, angle: '-5deg' },
  { id: 'webdesign', label: 'Web Design', icon: 'site', href: '/services/software-saas-development', imageBase: '/images/studio-web-design', w: 740, h: 444, angle: '-3deg' },
  { id: '3d', label: '3D Printing', icon: 'cube', href: '/services/3d-modeling-visualization', imageBase: '/images/studio-3d-printing', w: 540, h: 360, angle: '5deg' },
  { id: 'ai', label: 'AI Tools', icon: 'spark', href: '/services/ai-business-automation', imageBase: '/images/studio-ai-automation', w: 960, h: 480, angle: '-3deg' },
  { id: 'custom', label: 'Customizable Tools', icon: 'code', href: '/services/software-saas-development', imageBase: '/images/studio-web-app-collaboration', w: 960, h: 600, angle: '3deg' },
];

const HERO_TILES = [
  {
    label: 'Branding & Design',
    href: '/services/social-media-digital-marketing',
    imageBase: '/images/studio-branding',
    tileBase: '/images/studio-branding',
    w: 640,
    h: 640,
  },
  {
    label: 'Logos & Identity',
    href: '/services/social-media-digital-marketing',
    imageBase: '/images/studio-logo-symbols',
    tileBase: '/images/studio-logo-design',
    w: 1080,
    h: 810,
  },
  {
    label: 'Web Apps & SaaS',
    href: '/services/software-saas-development',
    imageBase: '/images/studio-web-app',
    tileBase: '/images/studio-web-app',
    w: 960,
    h: 600,
  },
  {
    label: 'Domains & Hosting',
    href: '/services/it-digital-solutions',
    imageBase: '/images/studio-domains-hosting',
    tileBase: '/images/studio-domains-hosting',
    w: 612,
    h: 405,
  },
  {
    label: 'AI & Automation',
    href: '/services/ai-business-automation',
    imageBase: '/images/studio-ai-automation',
    tileBase: '/images/studio-ai-automation',
    w: 960,
    h: 480,
  },
  {
    label: 'Web Design & SEO',
    href: '/services/software-saas-development',
    imageBase: '/images/studio-web-design',
    tileBase: '/images/studio-web-design',
    w: 740,
    h: 444,
  },
  {
    label: '3D Printing & Models',
    href: '/services/3d-modeling-visualization',
    imageBase: '/images/studio-3d-printing',
    tileBase: '/images/studio-3d-printing',
    w: 540,
    h: 360,
  },
  {
    label: 'AI Tools',
    href: '/services/ai-business-automation',
    imageBase: '/images/studio-ai-automation',
    tileBase: '/images/studio-ai-automation',
    w: 960,
    h: 480,
  },
  {
    label: 'Customizable Tools',
    href: '/services/software-saas-development',
    imageBase: '/images/studio-web-app-collaboration',
    tileBase: '/images/studio-web-app-collaboration',
    w: 960,
    h: 600,
  },
] as const;

const STUDIO_FAQS = [
  [
    'What can ANE help me build?',
    'We design brands and logos, build websites and web apps, set up domains and hosting, and make automation, AI tools, and customizable tools. We also handle 3D printing for prototypes and physical parts.',
  ],
  [
    'What should I bring to the first conversation?',
    'A short description of your goal, who it’s for, and any deadline or budget you have in mind is enough to start. Existing brand files, screenshots, or examples are helpful but not required.',
  ],
  [
    'How do I get a quote?',
    'Use Get a Quote to tell us what you need. We’ll discuss the scope before pricing the work. Domain renewals, hosting, and ongoing support are scoped separately where relevant.',
  ],
  [
    'Can you work with my existing website or tools?',
    'Yes. We can review your current site, brand assets, or software before recommending what to keep or change. For integrations, we check what your tools support before confirming the scope.',
  ],
  [
    'Can we start with a small project?',
    'Yes. Start with a single workflow, a landing page, or a prototype. Once you’ve tried it, we can decide together whether it makes sense to expand.',
  ],
  [
    'What happens after launch?',
    'We’ll walk you through the handover and confirm what your team can manage. If you need hosting, maintenance, or further improvements, we can discuss those separately.',
  ],
] as const;

const WHY_REASONS = [
  {
    title: 'One studio, many services',
    description: 'Brand design, websites, apps, and hosting can all move forward with the same studio.',
    caption: 'Logo sketches and color studies help set the direction for a visual identity.',
    imageBase: '/images/studio-logo-design',
    alt: 'Hands sketching logo concepts beside a laptop and color swatches',
    w: 1080,
    h: 810,
    contain: false,
  },
  {
    title: 'Built around your business',
    description: 'We start with how you work, then design the website, app, or workflow around what you need.',
    caption: 'Notion shown as an example of how a workspace can organize a team’s tools.',
    imageBase: '/images/studio-web-app',
    alt: 'Notion website showing a team workspace',
    w: 960,
    h: 600,
    contain: true,
  },
  {
    title: 'Creative and technical expertise',
    description: 'Move from a visual concept to a working website or a physical prototype without switching studios.',
    caption: 'A 3D printer turns a digital model into a physical prototype.',
    imageBase: '/images/studio-3d-printing',
    alt: 'A 3D printer building a gear-shaped part under blue and orange lighting',
    w: 540,
    h: 360,
    contain: false,
  },
  {
    title: 'Automation where it helps',
    description: 'Connect your tools, reduce repetitive handoffs, and keep people involved where decisions matter.',
    caption: 'Example n8n workflow connecting a form, an AI agent, and team notifications.',
    imageBase: '/images/studio-ai-automation',
    alt: 'n8n workflow diagram with linked automation steps',
    w: 960,
    h: 480,
    contain: true,
  },
  {
    title: 'Set up for the next step',
    description: 'Start with what you need today, with domain setup, hosting, and maintenance considered from the beginning.',
    caption: 'NameHero shown as an example of a domain search and registration interface.',
    imageBase: '/images/studio-domains-hosting-example',
    alt: 'NameHero domain registration page with a search field and domain filters',
    w: 960,
    h: 552,
    contain: true,
  },
  {
    title: 'Direct collaboration',
    description: 'Work with one studio to agree on priorities, review progress, and plan what happens after launch.',
    caption: 'Slack shown as an example of a shared space for team conversations and updates.',
    imageBase: '/images/studio-web-app-collaboration',
    alt: 'Slack website showing team conversations and an assistant panel',
    w: 960,
    h: 600,
    contain: true,
  },
] as const;

const PROCESS_PHASES: readonly {
  name: string;
  icon: IconName;
  summary: string;
  outcome: string;
}[] = [
  {
    name: 'Discover',
    icon: 'spark',
    summary: 'Understand your goals, your audience, and how your team works today.',
    outcome: 'Agreed goals, a list of needs, and any constraints to plan around.',
  },
  {
    name: 'Strategize',
    icon: 'globe',
    summary: 'Decide what to build first, choose the right tools, and agree on the scope.',
    outcome: 'A project plan with priorities, milestones, and an agreed scope.',
  },
  {
    name: 'Design',
    icon: 'design',
    summary: 'Turn the plan into layouts, prototypes, or visual concepts you can review.',
    outcome: 'An approved design direction and key layouts or prototypes.',
  },
  {
    name: 'Build',
    icon: 'code',
    summary: 'Develop the agreed solution, connect the tools it needs, and test as we go.',
    outcome: 'A working version for you to try, with time to review and give feedback.',
  },
  {
    name: 'Launch',
    icon: 'site',
    summary: 'Run final checks, deploy or deliver the work, and walk you through what’s next.',
    outcome: 'A tested release or final files, plus handover notes.',
  },
  {
    name: 'Grow',
    icon: 'automation',
    summary: 'Review how the work performs and agree on maintenance or improvements where needed.',
    outcome: 'A prioritized list of next steps, based on feedback and the support agreed for your project.',
  },
];

const BUSINESS_RAILS = [
  {
    label: 'Disciplines',
    items: [
      ['Digital Marketing & Branding', '/services/social-media-digital-marketing'],
      ['IT & Digital Solutions', '/services/it-digital-solutions'],
      ['3D Modeling & Visualization', '/services/3d-modeling-visualization'],
      ['Websites & Web Apps', '/services/software-saas-development'],
      ['Domains & Hosting', '/services/it-digital-solutions'],
      ['Automation', '/services/ai-business-automation'],
      ['AI & Custom Tools', '/services/ai-business-automation'],
    ],
  },
  {
    label: 'In practice',
    items: [
      ['ERP & CRM', '/services/software-saas-development'],
      ['n8n & AI Agents', '/solutions'],
      ['WhatsApp Automation', '/services/ai-business-automation'],
      ['Technical SEO', '/services/social-media-digital-marketing'],
      ['Brand Identity', '/services/social-media-digital-marketing'],
      ['3D Prototyping', '/services/3d-modeling-visualization'],
    ],
  },
] as const;

function ArtTile({ kind, slide }: { kind: 'site' | 'cube'; slide: (typeof HERO_TILES)[number] }) {
  return (
    <Link
      to={slide.href}
      aria-label={`Explore ${slide.label}`}
      title={slide.label}
      className={`fg-art-tile fg-art-tile--${kind}`}
    >
      <Icon name={kind} size={32} className="fg-art-tile__fallback" />
      <picture className="fg-contents">
        <source srcSet={`${slide.tileBase}.avif`} type="image/avif" />
        <img
          src={`${slide.tileBase}.webp`}
          alt=""
          width={slide.w}
          height={slide.h}
          loading="eager"
          decoding="async"
          className="fg-art-tile__img"
        />
      </picture>
      <span className="fg-art-tile__badge" aria-hidden="true">
        <Icon name="diagonal" size={14} />
      </span>
    </Link>
  );
}

export default function HomePage({ onOpenContact, playing }: HomePageProps) {
  const [slideIndex, setSlideIndex] = useState(5);
  const [pointerInTiles, setPointerInTiles] = useState(false);
  const [focusInTiles, setFocusInTiles] = useState(false);
  const [browsing, setBrowsing] = useState(false);

  const [desktopActive, setDesktopActive] = useState(0);
  const [wide, setWide] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  const [activePhase, setActivePhase] = useState(0);
  const [timelineInView, setTimelineInView] = useState(false);
  const [timelineFocused, setTimelineFocused] = useState(false);
  const [manualSelection, setManualSelection] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [capInView, setCapInView] = useState(false);
  const [galleryPlaying, setGalleryPlaying] = useState(true);
  const [galleryView, setGalleryView] = useState<'carousel' | 'grid'>('carousel');
  const [cardOrder, setCardOrder] = useState<string[]>(() => CAPABILITIES.map((c) => c.id));
  const [dragId, setDragId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const focusAfterMove = useRef<string | null>(null);
  const capSectionRef = useRef<HTMLElement>(null);

  const nextSlide = HERO_TILES[(slideIndex + 1) % HERO_TILES.length];
  const lastPhase = PROCESS_PHASES.length - 1;
  const progressRatio = activePhase / lastPhase;
  const activeReason = WHY_REASONS[desktopActive];
  const phase = PROCESS_PHASES[activePhase];

  useEffect(() => {
    if (!playing || pointerInTiles || focusInTiles || browsing) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setSlideIndex((c) => (c + 1) % HERO_TILES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, pointerInTiles, focusInTiles, browsing]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setTimelineInView(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !timelineInView || timelineFocused || manualSelection) return;
    const delay = activePhase === lastPhase ? 1600 : 820;
    const id = window.setTimeout(() => setActivePhase((c) => (c + 1) % PROCESS_PHASES.length), delay);
    return () => window.clearTimeout(id);
  }, [activePhase, timelineInView, lastPhase, manualSelection, playing, timelineFocused]);

  useEffect(() => {
    const el = capSectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCapInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!focusAfterMove.current) return;
    document.getElementById(`cap-handle-${focusAfterMove.current}`)?.focus({ preventScroll: true });
    focusAfterMove.current = null;
  }, [cardOrder]);

  const swapCards = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    setCardOrder((curr) => {
      const next = [...curr];
      const a = next.indexOf(fromId);
      const b = next.indexOf(toId);
      if (a < 0 || b < 0) return curr;
      [next[a], next[b]] = [next[b], next[a]];
      const moved = CAPABILITIES.find((c) => c.id === fromId);
      if (moved) setAnnouncement(`${moved.label} moved to position ${b + 1}.`);
      return next;
    });
  };

  const moveCard = (index: number, offset: number) => {
    const target = index + offset;
    if (target < 0 || target >= cardOrder.length) return;
    const fromId = cardOrder[index];
    focusAfterMove.current = fromId;
    swapCards(fromId, cardOrder[target]);
  };

  const changeSlide = (dir: number) => {
    setBrowsing(true);
    setSlideIndex((c) => (c + dir + HERO_TILES.length) % HERO_TILES.length);
  };

  const selectPhase = (idx: number) => {
    setManualSelection(true);
    setActivePhase(idx);
  };

  const ReasonTag = wide ? 'button' : 'div';

  return (
    <>
      {/* 1. Figma Hero with WebGL Rotunda + Tilted Interactive Tiles + Ticker */}
      <section id="top" aria-labelledby="hero-title" className="fg-hero">
        <div className="fg-hero__bg" aria-hidden="true" />
        <RotundaBackground slides={HERO_TILES} playing={playing} />

        <div className="fg-hero__inner">
          <p className="fg-hero__pill">
            <span className="fg-hero__pill-dot" aria-hidden="true" />
            Independent IT studio
          </p>

          <h1 id="hero-title" className="sr-only">
            Anything and Everything
          </h1>

          <div
            id="hero-service-tiles"
            className="fg-hero__display"
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setPointerInTiles(true);
            }}
            onPointerLeave={() => setPointerInTiles(false)}
            onFocus={() => setFocusInTiles(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocusInTiles(false);
            }}
          >
            <span className="fg-hero__row fg-hero__row--top">
              <span aria-hidden="true" className="fg-hero__word">
                Anything
              </span>
              <ArtTile kind="site" slide={HERO_TILES[slideIndex]} />
            </span>
            <span className="fg-hero__row fg-hero__row--bottom">
              <span aria-hidden="true" className="fg-hero__word fg-hero__word--amp">
                &amp;
              </span>
              <ArtTile kind="cube" slide={nextSlide} />
              <span aria-hidden="true" className="fg-hero__word fg-hero__word--muted">
                Everything.
              </span>
            </span>
          </div>

          <p className="fg-hero__lead">
            Websites, web apps, design, automation, 3D printing, and AI. Built under one roof in Kokrajhar, Assam.
          </p>

          <div className="fg-hero__actions">
            <a href="#services" className="fg-btn fg-btn--primary fg-hero__cta">
              <span>Explore services</span>
              <Icon name="down" size={18} />
            </a>
            <a href="#studio" className="fg-hero__studio-link">
              <Icon name="pin" size={19} className="fg-hero__pin" />
              <span>Find our studio</span>
            </a>
            <div role="group" aria-label="Browse hero service images" className="fg-hero__pager">
              <button
                type="button"
                aria-label="Previous services"
                aria-controls="hero-service-tiles"
                className="fg-hero__pager-btn"
                onClick={() => changeSlide(-1)}
              >
                <Icon name="chevLeft" size={18} />
              </button>
              <button
                type="button"
                aria-label="Next services"
                aria-controls="hero-service-tiles"
                className="fg-hero__pager-btn"
                onClick={() => changeSlide(1)}
              >
                <Icon name="chevRight" size={18} />
              </button>
              <span className="sr-only" role="status">
                {browsing ? `${HERO_TILES[slideIndex].label} and ${nextSlide.label}` : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Capabilities Ticker */}
        <div className="fg-ticker" aria-label="Studio capabilities">
          <ul role="list" className="fg-ticker__static">
            {SITE.stripItems.map((item) => (
              <li key={item.label}>{item.label}</li>
            ))}
          </ul>
          <div aria-hidden="true" className="fg-ticker__viewport">
            <div className={`fg-ticker__track${playing ? '' : ' is-paused'}`}>
              {[0, 1].map((copy) => (
                <div key={copy} className="fg-ticker__half">
                  {[...SITE.stripItems, ...SITE.stripItems].map((item, idx) => (
                    <span key={`${copy}-${idx}`} className="fg-ticker__item">
                      <span className="fg-ticker__dot" />
                      {item.label}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Studio Capabilities (Figma #services section) */}
      <section ref={capSectionRef} id="services" tabIndex={-1} aria-labelledby="services-title" className="fg-cap">
        <div className="fg-cap__bg" aria-hidden="true" />
        <div className="fg-cap__top">
          <div className="fg-cap__copy">
            <p className="fg-cap__hello">Hello!</p>
            <h2 id="services-title" className="fg-cap__title">
              From brand&nbsp;&nbsp;to launch, ANE turns your ideas into digital reality, design, development, and everything,{' '}
              <span className="fg-heading-muted">all in one place.</span>
            </h2>
            <p id="studio" tabIndex={-1} className="fg-cap__loc">
              <Icon name="pin" size={16} />
              <span>Kokrajhar, Assam 783370</span>
            </p>
          </div>

          <ul aria-label="Studio services" className="fg-cap-pills">
            {CAPABILITIES.map(({ id, icon, label, href, angle }, idx) => (
              <li key={id} style={{ '--fg-pill-angle': angle } as CSSProperties} className="fg-cap-pills__item">
                <Link
                  to={href}
                  className={`fg-cap-pill${capInView ? ' is-float' : ''}`}
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  <span className={`fg-cap-pill__icon fg-cap-pill__icon--${id}`}>
                    <Icon name={icon} size={18} />
                  </span>
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div role="region" aria-labelledby="studio-gallery-title" className="fg-gallery">
          <div className="fg-gallery__head">
            <div>
              <p className="fg-gallery__eyebrow">Studio capabilities</p>
              <h3 id="studio-gallery-title" tabIndex={-1} className="fg-gallery__title">
                What we make.
              </h3>
            </div>
            <div className="fg-gallery__controls">
              <div role="group" aria-label="Service gallery view" className="fg-gallery__tabs">
                {(['carousel', 'grid'] as const).map((view) => (
                  <button
                    key={view}
                    type="button"
                    aria-pressed={galleryView === view}
                    onClick={() => setGalleryView(view)}
                    className={`fg-gallery__tab${galleryView === view ? ' is-active' : ''}`}
                  >
                    {view}
                  </button>
                ))}
              </div>
              {galleryView === 'carousel' && (
                <button
                  type="button"
                  onClick={() => setGalleryPlaying((curr) => !curr)}
                  className="fg-gallery__pause"
                >
                  <Icon name={galleryPlaying ? 'pause' : 'play'} size={16} />
                  <span>{galleryPlaying ? 'Pause gallery' : 'Play gallery'}</span>
                </button>
              )}
            </div>
          </div>

          {galleryView === 'grid' ? (
            <div className="fg-cap-grid-wrap">
              <div className="fg-cap-grid-bar">
                <p id="service-grid-help" className="fg-cap-grid-bar__help">
                  Drag the handles to swap cards, or focus a handle and use the arrow keys.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCardOrder(CAPABILITIES.map((c) => c.id));
                    setAnnouncement('Service cards reset to their original order.');
                  }}
                  className="fg-cap-reset"
                >
                  <Icon name="reset" size={15} />
                  <span>Reset order</span>
                </button>
              </div>
              <p role="status" className="sr-only">
                {announcement}
              </p>
              <div className="fg-cap-grid">
                {cardOrder.map((cid, idx) => {
                  const cap = CAPABILITIES.find((c) => c.id === cid)!;
                  return (
                    <div
                      key={cap.id}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragId) swapCards(dragId, cap.id);
                        setDragId(null);
                      }}
                      className={`fg-cap-grid-card${dragId === cap.id ? ' is-dragging' : ''}`}
                    >
                      <Link to={cap.href} className="fg-cap-grid-card__link">
                        <div className={`fg-cap-grid-card__media fg-cap-tone--${cap.id}`}>
                          <picture className="fg-contents">
                            <source srcSet={`${cap.imageBase}.avif`} type="image/avif" />
                            <img
                              src={`${cap.imageBase}.webp`}
                              alt=""
                              width={cap.w}
                              height={cap.h}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="fg-cap-grid-card__img"
                            />
                          </picture>
                        </div>
                        <span className="fg-cap-grid-card__label">
                          <span>{cap.label}</span>
                          <Icon name="diagonal" size={15} className="fg-cap-card__arrow" />
                        </span>
                      </Link>
                      <button
                        type="button"
                        id={`cap-handle-${cap.id}`}
                        draggable
                        aria-label={`Reorder ${cap.label}`}
                        aria-describedby="service-grid-help"
                        onDragStart={() => setDragId(cap.id)}
                        onDragEnd={() => setDragId(null)}
                        onKeyDown={(e) => {
                          const offset =
                            e.key === 'ArrowUp' || e.key === 'ArrowLeft'
                              ? -1
                              : e.key === 'ArrowDown' || e.key === 'ArrowRight'
                                ? 1
                                : 0;
                          if (!offset) return;
                          e.preventDefault();
                          moveCard(idx, offset);
                        }}
                        className="fg-cap-handle"
                      >
                        <Icon name="grip" size={19} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className={`fg-gallery__viewport${galleryPlaying && playing ? ' is-masked' : ' is-scroll'}`}>
              <div className={`fg-gallery__track${galleryPlaying && playing ? ' is-running' : ''}`}>
                {(galleryPlaying && playing ? [0, 1] : [0]).map((copy) => (
                  <ul
                    key={copy}
                    role="list"
                    aria-hidden={copy === 1 || undefined}
                    className={`fg-gallery__list${copy === 1 ? ' is-dup' : ''}`}
                  >
                    {CAPABILITIES.map((cap) => (
                      <li key={cap.id} className="fg-cap-card">
                        <Link
                          to={cap.href}
                          tabIndex={copy === 1 ? -1 : undefined}
                          className="fg-cap-card__link"
                          onFocus={(e) => {
                            if (!galleryPlaying || !e.currentTarget.matches(':focus-visible')) return;
                            const card = e.currentTarget;
                            setGalleryPlaying(false);
                            requestAnimationFrame(() =>
                              card.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }),
                            );
                          }}
                        >
                          <figure className="fg-cap-card__fig">
                            <div className="fg-cap-card__stack">
                              <div aria-hidden="true" className={`fg-cap-card__back fg-cap-tone--${cap.id}`} />
                              <div className={`fg-cap-card__frame fg-cap-tone--${cap.id}`}>
                                <Icon name={cap.icon} size={32} className="fg-cap-card__fallback" />
                                <picture className="fg-contents">
                                  <source srcSet={`${cap.imageBase}.avif`} type="image/avif" />
                                  <img
                                    src={`${cap.imageBase}.webp`}
                                    alt=""
                                    width={cap.w}
                                    height={cap.h}
                                    loading="lazy"
                                    decoding="async"
                                    className="fg-cap-card__img"
                                  />
                                </picture>
                              </div>
                            </div>
                            <figcaption className="fg-cap-card__caption">
                              <span>{cap.label}</span>
                              <Icon name="diagonal" size={16} className="fg-cap-card__arrow" />
                            </figcaption>
                          </figure>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Why Choose ANE */}
      <section id="why-ane" tabIndex={-1} aria-labelledby="why-ane-title" className="fg-why">
        <div className="fg-container fg-section-pad">
          <div className="fg-section-head">
            <p className="fg-eyebrow-pill">
              <span className="fg-eyebrow-dot" aria-hidden="true" />
              Why choose ANE?
            </p>
            <h2 id="why-ane-title" className="fg-h2">
              Technology meets <span className="fg-heading-muted">creativity.</span>
            </h2>
            <p className="fg-lead">
              We bring design, software, and automation together, so you can build what you need with one studio.
            </p>
          </div>

          <div className="fg-why__split">
            <div role="group" aria-label="Reasons to choose ANE" className="fg-why__cards">
              {WHY_REASONS.map((reason, idx) => {
                const selected = wide && idx === desktopActive;
                return (
                  <ReasonTag
                    key={reason.title}
                    type={wide ? 'button' : undefined}
                    aria-pressed={wide ? selected : undefined}
                    aria-labelledby={wide ? `reason-title-${idx}` : undefined}
                    aria-describedby={wide ? `reason-desc-${idx}` : undefined}
                    onPointerEnter={
                      wide
                        ? (e) => {
                            if (e.pointerType !== 'touch') setDesktopActive(idx);
                          }
                        : undefined
                    }
                    onFocus={wide ? () => setDesktopActive(idx) : undefined}
                    onClick={wide ? () => setDesktopActive(idx) : undefined}
                    className={`fg-why-card${selected ? ' is-active' : ''}`}
                  >
                    <span aria-hidden="true" className="fg-why-card__meta">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span className="fg-why-card__dot" />
                    </span>
                    <span id={`reason-title-${idx}`} className="fg-why-card__title">
                      {reason.title}
                    </span>
                    <span id={`reason-desc-${idx}`} className="fg-why-card__desc">
                      {reason.description}
                    </span>
                  </ReasonTag>
                );
              })}
            </div>

            {wide && (
              <figure className="fg-why-preview">
                <div className="fg-why-preview__stage">
                  <span aria-hidden="true" className="fg-why-preview__placeholder">
                    <Icon name="site" size={24} />
                  </span>
                  {WHY_REASONS.map((entry) => (
                    <picture key={entry.title} className="fg-contents">
                      <source srcSet={`${entry.imageBase}.avif`} type="image/avif" />
                      <img
                        src={`${entry.imageBase}.webp`}
                        alt={entry === activeReason ? entry.alt : ''}
                        aria-hidden={entry !== activeReason || undefined}
                        width={entry.w}
                        height={entry.h}
                        loading="lazy"
                        decoding="async"
                        className={`fg-why-preview__img${entry.contain ? ' is-contain' : ''}${
                          entry === activeReason ? ' is-active' : ''
                        }`}
                      />
                    </picture>
                  ))}
                </div>
                <figcaption className={`fg-why-preview__caption${desktopActive === 3 ? ' is-sheen' : ''}`}>
                  {desktopActive === 3 ? (
                    <p className="fg-why-preview__note fg-why-preview__note--flat">{activeReason.caption}</p>
                  ) : (
                    <>
                      <span aria-hidden="true" className="fg-why-preview__num">
                        {String(desktopActive + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="fg-why-preview__title">{activeReason.title}</p>
                        <p className="fg-why-preview__note">{activeReason.caption}</p>
                      </div>
                    </>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* 4. Our Process */}
      <section id="process" tabIndex={-1} aria-labelledby="process-title" className="fg-process">
        <div className="fg-container fg-section-pad fg-section-pad--tall">
          <div className="fg-section-head">
            <p className="fg-eyebrow-pill">
              <span className="fg-eyebrow-dot" aria-hidden="true" />
              Our process
            </p>
            <h2 id="process-title" className="fg-h2">
              From first conversation <span className="fg-heading-muted">to launch and beyond.</span>
            </h2>
            <p className="fg-lead">
              Six phases show what we’ll work on together, when you’ll give feedback, and what you’ll get at each step.
            </p>
          </div>

          <div ref={timelineRef} className="fg-timeline">
            <div aria-hidden="true" className="fg-timeline__rail">
              <div
                className="fg-timeline__fill fg-timeline__fill--y"
                style={{ transform: `scaleY(${progressRatio})` }}
              />
              <div
                className="fg-timeline__fill fg-timeline__fill--x"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>

            <ol
              aria-label="Process timeline"
              className="fg-timeline__nodes"
              onFocus={() => setTimelineFocused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setTimelineFocused(false);
              }}
            >
              {PROCESS_PHASES.map(({ name }, idx) => {
                const selected = idx === activePhase;
                const done = idx < activePhase;
                return (
                  <li key={name} className="fg-timeline__item">
                    <button
                      type="button"
                      aria-pressed={selected}
                      aria-controls="process-outcome"
                      onClick={() => selectPhase(idx)}
                      className={`fg-timeline__btn${selected ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                    >
                      <span aria-hidden="true" className="fg-timeline__dot">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{name}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div id="process-outcome" aria-live="polite" aria-atomic="true">
            {manualSelection && (
              <div className="fg-outcome">
                <div className="fg-outcome__head">
                  <span className="fg-outcome__icon">
                    <Icon name={phase.icon} size={20} />
                  </span>
                  <div>
                    <p className="fg-outcome__phase">Phase {String(activePhase + 1).padStart(2, '0')}</p>
                    <h3 className="fg-outcome__title">{phase.name}</h3>
                  </div>
                </div>
                <div className="fg-outcome__body">
                  <p>{phase.summary}</p>
                  <p>
                    <strong>What you get:</strong> {phase.outcome}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Core Business Areas (Dark Lime Opposing Marquee) */}
      <section aria-labelledby="business-areas-title" className="fg-areas">
        <div className="fg-container fg-areas__inner">
          <div className="fg-areas__head">
            <p className="fg-areas__eyebrow">
              <span className="fg-eyebrow-diamond" aria-hidden="true" />
              ANE capabilities
            </p>
            <h2 id="business-areas-title" className="fg-areas__title">
              Core business areas.
            </h2>
            <p className="fg-areas__sub">
              {BUSINESS_RAILS[0].items.length} integrated disciplines, from brand identity to the tools behind your business.
            </p>
          </div>

          <div className="fg-rails">
            {BUSINESS_RAILS.map(({ label, items }, row) => (
              <div key={label} className="fg-rail">
                <p className="fg-rail__label">
                  <span aria-hidden="true" className="fg-rail__num">
                    0{row + 1}
                  </span>
                  <span>{label}</span>
                </p>
                <div className="fg-rail__viewport">
                  <div
                    className={`fg-rail__track${row === 1 ? ' is-reverse' : ''}${
                      playing ? '' : ' is-paused'
                    }`}
                  >
                    {[0, 1].map((copy) => (
                      <ul
                        key={copy}
                        aria-label={copy === 0 ? label : undefined}
                        aria-hidden={copy === 1 || undefined}
                        className={`fg-rail__list${copy === 1 ? ' is-dup' : ''}`}
                      >
                        {items.map(([item, href]) => (
                          <li key={item} className={`fg-rail__item${row === 1 ? ' is-lime' : ''}`}>
                            <Link
                              to={href}
                              tabIndex={copy === 1 ? -1 : undefined}
                              className="fg-rail__link"
                            >
                              <span
                                aria-hidden="true"
                                className={`fg-rail__diamond${row === 1 ? ' is-outline' : ''}`}
                              />
                              <span>{item}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Studio FAQ */}
      <section id="faq" aria-labelledby="studio-faq-title" className="fg-faq">
        <div className="fg-container fg-faq__grid">
          <div className="fg-faq__head">
            <p className="fg-eyebrow-pill">
              <span className="fg-eyebrow-diamond" aria-hidden="true" />
              Studio FAQ
            </p>
            <h2 id="studio-faq-title" className="fg-h2">
              Before we start.
            </h2>
            <p className="fg-lead fg-lead--left">
              Answers to common questions about working with ANE, from the first conversation to handover.
            </p>
          </div>

          <ul className="fg-faq__list">
            {STUDIO_FAQS.map(([question, answer], idx) => {
              const open = openFaq === idx;
              return (
                <li key={question} className="fg-faq__item">
                  <h3>
                    <button
                      type="button"
                      id={`studio-faq-q-${idx}`}
                      aria-expanded={open}
                      aria-controls={`studio-faq-a-${idx}`}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="fg-faq__trigger"
                    >
                      <span aria-hidden="true" className="fg-faq__num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{question}</span>
                      <span aria-hidden="true" className={`fg-faq__toggle${open ? ' is-open' : ''}`}>
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  <div id={`studio-faq-a-${idx}`} hidden={!open} className="fg-faq__answer">
                    <p>{answer}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="fg-faq__aside">
            <div className="fg-faq__aside-top">
              <span className="fg-faq__aside-icon">
                <Icon name="chat" size={19} />
              </span>
              <div>
                <h3 className="fg-faq__aside-title">Have a different question?</h3>
                <p className="fg-faq__aside-text">Talk to us directly by email, phone, or WhatsApp.</p>
              </div>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              className="fg-btn fg-btn--primary fg-faq__aside-btn"
              onClick={onOpenContact}
            >
              <span>Ask anything</span>
              <Icon name="diagonal" size={16} />
            </button>
          </aside>
        </div>
      </section>

      {/* 7. Start a Project CTA (Home page only) */}
      <CtaBand onOpenContact={onOpenContact} playing={playing} />
    </>
  );
}
