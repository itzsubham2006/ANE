import { useState } from 'react';
import styles from './FaqSection.module.css';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'services-scope',
    question: 'What services does ANE provide?',
    answer:
      'ANE delivers search engine optimization (SEO), custom website development, business workflow automation, and 3D painting—scoped to what your project requires.',
  },
  {
    id: 'combine-services',
    question: 'Can I combine multiple services in one project?',
    answer:
      'Yes. For example, we can build your website, configure technical SEO from day one, and connect lead-capture automation in a single engagement.',
  },
  {
    id: '3d-painting',
    question: 'How does the 3D painting process work?',
    answer:
      'Share your model, concept, or reference requirements through the request page. We confirm surface prep, color planning, and finish details before starting.',
  },
  {
    id: 'start-project',
    question: 'How do I request a quote or get started?',
    answer:
      'Use the Request a Service page to select your service and describe your goals. It prepares a structured project brief you can send directly by email.',
  },
  {
    id: 'automation-tools',
    question: 'What kind of business tasks can you automate?',
    answer:
      'We automate repetitive operational work such as form-to-CRM routing, spreadsheet syncing, scheduled notifications, and internal reporting.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className={`container ${styles.section}`} aria-labelledby="faq-heading">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id="faq-heading" className={styles.heading}>
            Frequently asked questions
          </h2>
          <p className={styles.lead}>
            Clear answers on how ANE scopes, builds, and delivers each service.
          </p>
        </div>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className={styles.item}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className={styles.trigger}
                >
                  <span className={styles.questionText}>{item.question}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    className={[styles.icon, isOpen ? styles.iconOpen : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <path
                      d="M9 3.5V14.5M3.5 9H14.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <div
                  id={panelId}
                  className={[styles.panel, isOpen ? styles.panelOpen : '']
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className={styles.panelInner}>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
