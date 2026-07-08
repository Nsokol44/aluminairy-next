// Static SVG bar chart — no dependencies, renders server-side.
// Shows the power-density improvement documented in Griffith et al., ECS Advances 2026.
const bars = [
  { label: 'Baseline cell', value: 64, color: 'var(--gray)' },
  { label: 'Prior best reported*', value: 381, color: 'var(--blue)' },
  { label: 'AluminAiry (this work)', value: 710, color: 'var(--accent)' },
];

const MAX = 800;
const W = 720;
const H = 340;
const PAD_L = 60;
const PAD_B = 60;
const PAD_T = 20;
const chartW = W - PAD_L - 20;
const chartH = H - PAD_B - PAD_T;
const barW = 90;
const gap = (chartW - bars.length * barW) / (bars.length + 1);

export default function PerformanceChart() {
  const yTicks = [0, 200, 400, 600, 800];

  return (
    <figure className="perf-chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Bar chart comparing aluminum-air peak power density: baseline cell 64 mW/cm², prior best reported 381 mW/cm², and AluminAiry 710 mW/cm²."
        style={{ width: '100%', height: 'auto' }}
      >
        {/* gridlines + y labels */}
        {yTicks.map((t) => {
          const y = PAD_T + chartH - (t / MAX) * chartH;
          return (
            <g key={t}>
              <line
                x1={PAD_L}
                y1={y}
                x2={W - 20}
                y2={y}
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text x={PAD_L - 10} y={y + 4} textAnchor="end" fontSize="12" fill="var(--gray)">
                {t}
              </text>
            </g>
          );
        })}

        {/* y axis title */}
        <text
          transform={`translate(16 ${PAD_T + chartH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="12"
          fill="var(--gray)"
        >
          Peak power density (mW/cm²)
        </text>

        {/* bars */}
        {bars.map((b, i) => {
          const x = PAD_L + gap + i * (barW + gap);
          const h = (b.value / MAX) * chartH;
          const y = PAD_T + chartH - h;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width={barW} height={h} rx="4" fill={b.color} opacity="0.9" />
              <text
                x={x + barW / 2}
                y={y - 8}
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fill="var(--white)"
              >
                {b.value}
              </text>
              <text
                x={x + barW / 2}
                y={H - PAD_B + 22}
                textAnchor="middle"
                fontSize="12"
                fill="var(--gray)"
              >
                {b.label.split(' ').slice(0, 2).join(' ')}
              </text>
              <text
                x={x + barW / 2}
                y={H - PAD_B + 38}
                textAnchor="middle"
                fontSize="12"
                fill="var(--gray)"
              >
                {b.label.split(' ').slice(2).join(' ')}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="perf-caption">
        Peak power density on an aluminum-anode-area basis. *Prior best reported value per the
        study&apos;s literature survey. Source: Griffith et al., ECS Advances, 2026, 5, 010504
        (CC BY 4.0).
      </figcaption>
    </figure>
  );
}
