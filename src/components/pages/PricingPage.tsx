import { Fragment, useRef, useState, type KeyboardEvent } from 'react';
import { FX_NOTE, PRICING_CATEGORIES, formatPrice, type Currency } from '../../data/pricing';
import { Icon } from '../Icons';

interface PricingPageProps {
  onRequestQuote: () => void;
}

const CURRENCIES: readonly { value: Currency; label: string }[] = [
  { value: 'INR', label: 'INR (₹)' },
  { value: 'USD', label: 'USD ($)' },
];

export default function PricingPage({ onRequestQuote }: PricingPageProps) {
  const [currency, setCurrency] = useState<Currency>('INR');
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleToggleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % CURRENCIES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + CURRENCIES.length) % CURRENCIES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = CURRENCIES.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    setCurrency(CURRENCIES[nextIdx].value);
    buttonRefs.current[nextIdx]?.focus();
  };

  return (
    <section className="fg-container fg-pricing" aria-labelledby="pricing-title">
      <div className="fg-pricing__head">
        <div>
          <p className="fg-eyebrow-pill">
            <span className="fg-eyebrow-dot" aria-hidden="true" />
            Transparent Rates
          </p>
          <h1 id="pricing-title" className="fg-pricing__title">
            Pricing
          </h1>
          <p className="fg-lead fg-pricing__lead">
            Indicative rates across web, AI automation, design, and 3D production. Final quotes depend on confirmed project scope.
          </p>
        </div>

        <div className="fg-pricing__controls">
          <div className="fg-currency-toggle" role="radiogroup" aria-label="Display currency">
            {CURRENCIES.map((opt, idx) => {
              const selected = currency === opt.value;
              return (
                <button
                  key={opt.value}
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  className={`fg-currency-toggle__btn${selected ? ' is-active' : ''}`}
                  onClick={() => setCurrency(opt.value)}
                  onKeyDown={(e) => handleToggleKeyDown(e, idx)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <p className="fg-pricing__fx" aria-live="polite">
            {currency === 'USD'
              ? FX_NOTE
              : 'Showing INR rates (source of truth). Switch to USD for estimates at ₹92.89 per US$1 (24 Dec 2026, Frankfurter).'}
          </p>
        </div>
      </div>

      <div className="fg-pricing-card">
        <table className="fg-pricing-table">
          <caption className="sr-only">
            ANE service pricing in {currency === 'INR' ? 'Indian Rupees (INR)' : 'estimated US Dollars (USD)'}
          </caption>
          <colgroup>
            <col className="fg-pricing-col--service" />
            <col className="fg-pricing-col--scope" />
            <col className="fg-pricing-col--price" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col" className="fg-pricing-cell--scope">
                Scope
              </th>
              <th scope="col" className="fg-pricing-cell--price">
                {currency === 'INR' ? 'Price (INR)' : 'Price (USD est.)'}
              </th>
            </tr>
          </thead>
          <tbody>
            {PRICING_CATEGORIES.map((category) => (
              <Fragment key={category.title}>
                <tr className="fg-pricing-cat-row">
                  <th scope="colgroup" colSpan={3}>
                    {category.title}
                  </th>
                </tr>
                {category.items.map((item) => (
                  <tr key={item.service} className="fg-pricing-row">
                    <td className="fg-pricing-cell--service">
                      <span className="fg-pricing-service-name">{item.service}</span>
                      <span className="fg-pricing-scope-inline">{item.scope}</span>
                    </td>
                    <td className="fg-pricing-cell--scope">{item.scope}</td>
                    <td className="fg-pricing-cell--price">
                      <span className="fg-pricing-amount">{formatPrice(item, currency)}</span>
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="fg-pricing__foot">
        <div className="fg-pricing__notes">
          <p className="fg-pricing__billed">APIs, domains, and hosting are billed separately.</p>
          <p className="fg-pricing__estimate-note">{FX_NOTE}</p>
        </div>

        <button
          type="button"
          className="fg-btn fg-btn--primary fg-btn--lg"
          aria-haspopup="dialog"
          onClick={onRequestQuote}
        >
          <span>Request a quote</span>
          <Icon name="diagonal" size={16} />
        </button>
      </div>
    </section>
  );
}
