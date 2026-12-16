import { useEffect, useState, type PointerEvent } from 'react';
import styles from './AutomationShowcase.module.css';

const CHART_VALUES = [22, 26, 24, 31, 29, 36, 34, 41, 39, 47, 52, 58];
const TOOLS = ['Sheets', 'Drive', 'Docs', 'CRM'];
const TILES = [
  { x: 66, y: 34 },
  { x: 66, y: 116 },
  { x: 234, y: 34 },
  { x: 234, y: 116 },
];

function Brackets() {
  return (
    <>
      <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
    </>
  );
}

function buildChart(values: number[], w: number, h: number, pad: number) {
  const lo = Math.min(...values);
  const span = Math.max(...values) - lo || 1;
  const pts = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (w - pad * 2),
    h - pad - ((v - lo) / span) * (h - pad * 2),
  ] as const);

  let line = '';
  pts.forEach(([x, y], i) => {
    if (i === 0) line = `M${x.toFixed(1)},${y.toFixed(1)}`;
    else {
      const [px, py] = pts[i - 1];
      const cx = (px + x) / 2;
      line += ` C${cx.toFixed(1)},${py.toFixed(1)} ${cx.toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;
    }
  });
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${h - pad} L${pts[0][0].toFixed(1)},${h - pad} Z`;
  return { line, area, pts };
}

export function AutomationShowcase() {
  const [reduced, setReduced] = useState(false);
  const [reports, setReports] = useState(128);
  const [side, setSide] = useState<'' | 'left' | 'right'>('');
  const [toolHover, setToolHover] = useState(-1);
  const [toolAuto, setToolAuto] = useState(0);
  const [chartHover, setChartHover] = useState(-1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setReports((n) => n + 1), 2800);
    return () => window.clearInterval(t);
  }, [reduced]);

  useEffect(() => {
    if (reduced || toolHover >= 0) return;
    const t = window.setInterval(() => setToolAuto((a) => (a + 1) % TOOLS.length), 1700);
    return () => window.clearInterval(t);
  }, [reduced, toolHover]);

  const activeTool = toolHover >= 0 ? toolHover : reduced ? -1 : toolAuto;
  const L1 = 'M117,67 C196,67 210,100 262,100';
  const L2 = 'M117,73 C186,73 206,120 262,120';
  const R1 = 'M378,100 C412,100 418,86 450,86';
  const R2 = 'M378,120 C412,120 418,134 450,134';

  const { line, area, pts } = buildChart(CHART_VALUES, 300, 130, 14);
  const activePtIdx = chartHover >= 0 ? chartHover : pts.length - 1;
  const activePt = pts[activePtIdx];
  const pct = Math.round(((CHART_VALUES[activePtIdx] - CHART_VALUES[0]) / CHART_VALUES[0]) * 100);

  const onChartMove = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 300;
    let best = 0;
    for (let i = 1; i < pts.length; i++) {
      if (Math.abs(pts[i][0] - x) < Math.abs(pts[best][0] - x)) best = i;
    }
    setChartHover(best);
  };

  return (
    <section className={styles.wrap} aria-labelledby="automation-live-heading">
      <div className={styles.head}>
        <span className={styles.tag}>Live Architecture</span>
        <h2 id="automation-live-heading" className={styles.title}>
          Smart <span className={styles.muted}>Workflow</span> Automation
        </h2>
      </div>

      <div className={styles.bento}>
        <div className={`${styles.frame} ${styles.wide}`}>
          <Brackets />
          <div className={styles.card}>
            <svg className={styles.diagram} viewBox="0 0 640 176" role="img" aria-label="Automated team workflow into reports">
              <g onMouseEnter={() => setSide('left')} onMouseLeave={() => setSide('')}>
                {[[58, 38], [104, 22], [150, 40], [46, 92], [146, 114]].map(([x, y], i) => (
                  <g key={i}>
                    <line x1={x} y1={y} x2="104" y2="70" stroke="var(--color-border)" strokeDasharray="2 3" />
                    <circle cx={x} cy={y} r="9" fill="var(--color-surface-muted)" stroke="var(--color-ink)" strokeWidth="1.2" />
                    <circle cx={x + 6} cy={y + 6} r="2.5" fill={i === 4 ? 'var(--color-ink-muted)' : '#15803d'} />
                  </g>
                ))}
                <rect x="91" y="57" width="26" height="26" rx="5" className={styles.node} />
                <text x="104" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-ink)">A</text>
              </g>

              {[L1, L2].map((d, i) => (
                <path key={d} d={d} className={`${styles.flow} ${side === 'left' ? styles.flowOn : ''} ${i ? styles.dash : ''}`} />
              ))}
              {[R1, R2].map((d, i) => (
                <path key={d} d={d} className={`${styles.flow} ${side === 'right' ? styles.flowOn : ''} ${i ? styles.dash : ''}`} />
              ))}
              {!reduced &&
                [L1, L2, R1, R2].map((d, i) => (
                  <circle key={d} r="2.5" fill="var(--color-accent)">
                    <animateMotion dur={`${2 + (i % 2) * 0.6}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} />
                  </circle>
                ))}

              <g transform="translate(262,88)">
                <rect width="116" height="44" rx="6" className={styles.node} />
                <text x="58" y="26" textAnchor="middle" fontSize="10" letterSpacing="1.6" fontWeight="700" fill="var(--color-ink)">
                  ANE HUB
                </text>
              </g>

              <g onMouseEnter={() => setSide('right')} onMouseLeave={() => setSide('')}>
                {[2, 1, 0].map((k) => (
                  <g key={reports - k} transform={`translate(${450 + k * 12},${40 - k * 10})`} opacity={1 - k * 0.25}>
                    <g className={k === 0 ? styles.sheetNew : undefined}>
                      <rect width="138" height="102" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" />
                      {k === 0 && (
                        <>
                          <text x="10" y="16" fontSize="7" fill="var(--color-ink-muted)">{`REPORT #${reports}`}</text>
                          <rect x="10" y="24" width="64" height="5" rx="1" fill="var(--color-ink)" />
                          {[18, 26, 14, 30, 22, 34].map((h, j) => (
                            <rect key={j} x={12 + j * 13} y={92 - h} width="8" height={h} fill="var(--color-accent)" opacity={0.35 + j * 0.11} />
                          ))}
                        </>
                      )}
                    </g>
                  </g>
                ))}
              </g>
            </svg>
            <div className={styles.wideCopy}>
              <div>
                <h3>Automated Routing</h3>
                <p>Team inputs and triggers route through one central hub without manual handoffs.</p>
              </div>
              <div>
                <h3>Auto-Generated Reports</h3>
                <p>Structured summaries and logs compile automatically from your live workflow data.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.frame}>
          <Brackets />
          <div className={styles.card}>
            <svg className={styles.diagram} viewBox="0 0 300 150" role="group" aria-label="Integrations hub">
              {TILES.map((t, i) => {
                const dir = t.x < 150 ? -1 : 1;
                const d = `M${150 + dir * 17},75 H${150 + dir * 42} V${t.y} H${t.x - dir * 15}`;
                return (
                  <path key={TOOLS[i]} d={d} className={`${styles.flow} ${activeTool === i ? styles.flowOn : ''}`} />
                );
              })}
              {!reduced && activeTool >= 0 && (
                <circle key={activeTool} r="2.5" fill="var(--color-accent)">
                  <animateMotion
                    dur="1.1s"
                    repeatCount="indefinite"
                    path={`M${150 + (TILES[activeTool].x < 150 ? -17 : 17)},75 H${150 + (TILES[activeTool].x < 150 ? -42 : 42)} V${TILES[activeTool].y} H${TILES[activeTool].x - (TILES[activeTool].x < 150 ? -15 : 15)}`}
                  />
                </circle>
              )}
              <rect x="133" y="58" width="34" height="34" rx="7" className={styles.node} />
              <text x="150" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-ink)">ANE</text>
              {TILES.map((t, i) => (
                <g
                  key={TOOLS[i]}
                  className={`${styles.toolGroup} ${activeTool === i ? styles.toolActive : ''}`}
                  tabIndex={0}
                  onMouseEnter={() => setToolHover(i)}
                  onMouseLeave={() => setToolHover(-1)}
                  onFocus={() => setToolHover(i)}
                  onBlur={() => setToolHover(-1)}
                >
                  <rect x={t.x - 18} y={t.y - 14} width="36" height="28" rx="6" className={styles.node} />
                  <text x={t.x} y={t.y + 3} textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--color-ink)">
                    {TOOLS[i]}
                  </text>
                </g>
              ))}
            </svg>
            <div>
              <h3>Integrations Hub</h3>
              <p>Connect spreadsheets, docs, CRMs, and webhooks into one synchronized pipeline.</p>
            </div>
          </div>
        </div>

        <div className={styles.frame}>
          <Brackets />
          <div className={styles.card}>
            <svg
              className={`${styles.diagram} ${styles.chart}`}
              viewBox="0 0 300 136"
              onPointerMove={onChartMove}
              onPointerLeave={() => setChartHover(-1)}
              role="img"
              aria-label="Workflow efficiency trend"
            >
              {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1="14" x2="286" y1={130 * g} y2={130 * g} stroke="var(--color-border)" />
              ))}
              <path d={area} fill="var(--color-accent)" opacity="0.12" />
              <path d={line} fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
              <line x1={pts[8][0]} x2={pts[8][0]} y1="10" y2="116" stroke="var(--color-border)" strokeDasharray="2 3" />
              <circle cx={activePt[0]} cy={activePt[1]} r="3.5" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.8" />
              <rect x={Math.min(226, Math.max(14, activePt[0] - 28))} y={Math.max(4, activePt[1] - 22)} width="56" height="15" rx="2" fill="var(--color-ink)" />
              <text x={Math.min(254, Math.max(42, activePt[0]))} y={Math.max(14, activePt[1] - 12)} textAnchor="middle" fontSize="7.5" fill="var(--color-surface)">
                {`${activePtIdx >= 8 ? 'pred ' : `wk ${activePtIdx + 1} `}+${pct}%`}
              </text>
            </svg>
            <div>
              <h3>Operational Visibility</h3>
              <p>Scrub across historical throughput and projected time savings at any step.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
