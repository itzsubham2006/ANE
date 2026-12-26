import '@fontsource-variable/schibsted-grotesk';
import { Link } from 'react-router-dom';
import {
  SOLUTIONS_HERO,
  WORKFLOW_SOLUTIONS,
  AI_DELIVERY_STEPS,
  FDE_SECTION,
  SOLUTIONS,
} from '../../data/common';

export default function SolutionsPage() {
  return (
    <>
      {/* 1. Solutions Hero */}
      <section className="container solutions-page">
        <div className="solutions-head">
          <p className="eyebrow">{SOLUTIONS_HERO.eyebrow}</p>
          <h1 className="h-hero solutions-page__title">
            {SOLUTIONS_HERO.headingLead}{' '}
            <span className="text-muted-heading">{SOLUTIONS_HERO.headingMuted}</span>
          </h1>
          <p className="lead solutions-page__lead">{SOLUTIONS_HERO.lead}</p>
          <div className="solutions-hero__actions">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Automate Your Workflow
            </Link>
            <Link to="/services/ai-business-automation" className="btn btn--secondary btn--lg">
              Explore AI Services
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Workflow Issues We Solve with AI */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="solutions-section-head">
            <p className="eyebrow">AI in Action</p>
            <h2 className="h-section solutions-section-head__title">
              Workflow issues we solve{' '}
              <span className="text-muted-heading">to save your time.</span>
            </h2>
            <p className="body-sm solutions-section-head__sub">
              Every solution below targets a real operational bottleneck—turning hours of manual work into reliable automated systems.
            </p>
          </div>

          <div className="wf-grid">
            {WORKFLOW_SOLUTIONS.map((item) => (
              <article key={item.index} className="wf-card">
                <div className="wf-card__top">
                  <span className="mono-meta">{item.index}</span>
                  <span className="wf-card__impact">{item.impact}</span>
                </div>
                <p className="wf-card__issue">Problem: {item.issue}</p>
                <h3 className="wf-card__title">{item.solution}</h3>
                <p className="body-sm wf-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Deliver Products */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="solutions-section-head">
            <p className="eyebrow">Product Delivery</p>
            <h2 className="h-section solutions-section-head__title">
              How we build &amp; deliver{' '}
              <span className="text-muted-heading">AI-powered products.</span>
            </h2>
          </div>

          <div className="delivery-grid">
            {AI_DELIVERY_STEPS.map((step) => (
              <article key={step.index} className="delivery-card">
                <span className="delivery-card__num">{step.index}</span>
                <h3 className="delivery-card__title">{step.title}</h3>
                <p className="body-sm delivery-card__body">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Forward Deployed Engineering */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="fde-split">
            <div className="fde-split__left">
              <p className="eyebrow">{FDE_SECTION.eyebrow}</p>
              <h2 className="h-section fde-split__title">
                {FDE_SECTION.headingLead}{' '}
                <span className="text-muted-heading">{FDE_SECTION.headingMuted}</span>
              </h2>
              <p className="lead fde-split__lead">{FDE_SECTION.lead}</p>
              <div className="fde-split__cta">
                <Link to="/contact" className="btn btn--primary btn--md">
                  Work With an FDE Team
                </Link>
              </div>
            </div>

            <div className="fde-grid">
              {FDE_SECTION.pillars.map((pillar) => (
                <article key={pillar.index} className="fde-card">
                  <span className="delivery-card__num">{pillar.index}</span>
                  <h3 className="fde-card__title">{pillar.title}</h3>
                  <p className="body-sm fde-card__body">{pillar.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Solutions by Business Stage */}
      <section className="section-rule">
        <div className="container section-pad">
          <div className="solutions-section-head">
            <p className="eyebrow">Packages by Stage</p>
            <h2 className="h-section solutions-section-head__title">
              Tailored stacks{' '}
              <span className="text-muted-heading">for every stage of growth.</span>
            </h2>
          </div>

          <div className="solutions-grid">
            {SOLUTIONS.map((sol) => (
              <article key={sol.index} className="solution-card">
                <div>
                  <div className="solution-card__top">
                    <span className="mono-meta">{sol.index}</span>
                    <span className="mono-meta">{sol.audience}</span>
                  </div>
                  <h3 className="solution-card__title">{sol.title}</h3>
                  <p className="body-sm solution-card__summary">{sol.summary}</p>
                  <ul className="solution-card__list">
                    {sol.included.map((item) => (
                      <li key={item} className="body-sm solution-card__item">
                        <span className="pip pip--sm" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={sol.ctaHref} className="btn btn--secondary btn--md solution-card__btn">
                  Explore Solution →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
