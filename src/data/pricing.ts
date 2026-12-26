export type Currency = 'INR' | 'USD';

export const USD_PER_INR_DIVISOR = 92.89;
export const FX_NOTE =
  'USD figures are estimates calculated using the fixed reference rate of ₹92.89 per US$1 (24 Dec 2026, Frankfurter), not a live exchange rate.';

export interface PricingRow {
  service: string;
  scope: string;
  minInr?: number;
  maxInr?: number;
  isPlus?: boolean;
  period?: string;
  customQuote?: boolean;
}

export interface PricingCategory {
  title: string;
  items: readonly PricingRow[];
}

export const PRICING_CATEGORIES: readonly PricingCategory[] = [
  {
    title: 'Web & Digital Growth',
    items: [
      {
        service: 'Website maintenance (static or dynamic)',
        scope: 'Ongoing updates and upkeep for static or dynamic sites',
        minInr: 500,
        maxInr: 1000,
        period: 'per month',
      },
      {
        service: 'Static website, including SEO',
        scope: 'SEO included; final quote depending on requirements',
        minInr: 5000,
        maxInr: 10000,
      },
      {
        service: 'SEO + social media handling',
        scope: '3-month package',
        minInr: 5000,
        isPlus: true,
        period: 'for a 3-month package',
      },
      {
        service: 'Web application + SEO',
        scope: 'Custom web application with SEO; depending on requirements',
        minInr: 12000,
        maxInr: 18000,
      },
    ],
  },
  {
    title: 'AI & Automation',
    items: [
      {
        service: 'AI / business automation',
        scope: 'End-to-end workflow and business process automation',
        minInr: 30000,
        maxInr: 100000,
      },
      {
        service: 'AI tools',
        scope: 'Custom AI utilities, assistants, and integrations',
        minInr: 20000,
        isPlus: true,
      },
    ],
  },
  {
    title: 'Design & Production',
    items: [
      {
        service: '3D printing',
        scope: 'Custom quote based on size and material',
        customQuote: true,
      },
      {
        service: 'Logo + branding',
        scope: 'Brand mark and core visual identity assets',
        minInr: 5000,
        maxInr: 10000,
      },
      {
        service: 'UI/UX design',
        scope: 'Interface layouts, flows, and interactive prototypes',
        minInr: 7000,
        maxInr: 10000,
      },
      {
        service: 'Posters',
        scope: 'Print-ready and digital poster designs',
        minInr: 3000,
        maxInr: 4000,
      },
    ],
  },
] as const;

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const usdFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatSingleAmount(inr: number, currency: Currency): string {
  if (currency === 'INR') {
    return `₹${inrFormatter.format(inr)}`;
  }
  return `$${usdFormatter.format(inr / USD_PER_INR_DIVISOR)}`;
}

export function formatPrice(row: PricingRow, currency: Currency): string {
  if (row.customQuote || row.minInr === undefined) {
    return 'Custom quote';
  }
  const base =
    row.maxInr !== undefined
      ? `${formatSingleAmount(row.minInr, currency)}–${formatSingleAmount(row.maxInr, currency)}`
      : `${formatSingleAmount(row.minInr, currency)}${row.isPlus ? '+' : ''}`;
  return row.period ? `${base} ${row.period}` : base;
}
