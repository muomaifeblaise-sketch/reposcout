// Ring chart: the three biggest items, then the rest
const COLORS = ['var(--sky)', 'var(--violet)', 'var(--green)', 'var(--grey)'];
const point = (angle) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  return `${120 + 100 * Math.cos(rad)} ${120 + 100 * Math.sin(rad)}`;
};

export default function Donut({ title, counts }) {
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((t, [, v]) => t + v, 0);
  if (!total) return <p className="status">No language data.</p>;
  const rest = sorted.slice(3).reduce((t, [, v]) => t + v, 0);
  const parts = [...sorted.slice(0, 3), ...(rest ? [['Other', rest]] : [])];

  let angle = 0;
  return (
    <section className="ring">
      <h2>{title}</h2>
      <svg viewBox="0 0 240 240" className="donut" aria-hidden="true">
        <g fill="none" strokeWidth="20" strokeLinecap="round">
          {parts.map(([name, value], i) => {
            const size = (value / total) * 360;
            const gap = parts.length > 1 ? 10 : 0.1;
            const from = angle + gap;
            const to = (angle += size) - gap;
            if (to <= from) return null;
            return (
              <path
                key={name}
                stroke={COLORS[i]}
                d={`M${point(from)} A100 100 0 ${to - from > 180 ? 1 : 0} 1 ${point(to)}`}
              />
            );
          })}
        </g>
        <text x="120" y="137">
          {Math.round((parts[0][1] / total) * 100)}%
        </text>
      </svg>
      <ul className="legend">
        {parts.map(([name, value], i) => (
          <li key={name}>
            <i style={{ background: COLORS[i] }} />
            {name} <b>{Math.round((value / total) * 100)}%</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
