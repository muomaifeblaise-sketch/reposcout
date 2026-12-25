export const num = (n) => Intl.NumberFormat('en', { notation: 'compact' }).format(n);
export const date = (s) => new Date(s).toLocaleDateString('en-GB', { dateStyle: 'medium' });
const HUES = ['#8ecdf2', '#6b79fb', '#65ae75', '#ffaf55', '#fe7976', '#d6ff63'];
export const hue = (s = '') => (s ? HUES[[...s].reduce((t, c) => t + c.charCodeAt(0), 0) % 6] : '#606060');

export const Tiles = ({ items }) => (
  <ul className="tiles">
    {items.map(([label, value], i) => (
      <li key={label} className="box" style={{ '--c': HUES[i] }}>
        <b>{num(value)}</b>
        <span>{label}</span>
      </li>
    ))}
  </ul>
);

export const RepoCard = ({ user, r }) => (
  <a className="box repo" href={`#/u/${encodeURIComponent(user)}/repos/${encodeURIComponent(r.name)}`}>
    <strong>{r.name}</strong>
    <p>{r.description || 'No description'}</p>
    <small>
      <span className="dot" style={{ '--c': hue(r.language) }}>{r.language || 'Other'}</span>
      <span>★ {num(r.stargazers_count)}</span>
      <span>{num(r.forks_count)} forks</span>
    </small>
  </a>
);

// Repositories grouped by the month of their last push
export function Activity({ repos }) {
  const now = new Date();
  const months = [...Array(8)].map((_, i) => new Date(now.getFullYear(), now.getMonth() - 7 + i, 1));
  const values = months.map(
    (m) => repos.filter((r) => {
      const d = new Date(r.pushed_at);
      return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear();
    }).length,
  );
  const max = Math.max(...values, 1);
  const x = (i) => 30 + i * 77;
  const y = (v) => 130 - (v / max) * 105;
  const line = values.map((v, i) => (i ? `C${x(i) - 38} ${y(values[i - 1])} ${x(i) - 38} ${y(v)} ${x(i)} ${y(v)}` : `M${x(0)} ${y(v)}`)).join('');
  return (
    <section className="box chart">
      <h2>Recent activity</h2>
      <p>Repositories by month of last push</p>
      <svg viewBox="0 0 600 170" role="img" aria-label={months.map((m, i) => `${m.toLocaleString('en', { month: 'short' })}: ${values[i]}`).join(', ')}>
        <path d={line} />
        {months.map((m, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(values[i])} r="4" />
            <text x={x(i)} y={y(values[i]) - 11}>{values[i]}</text>
            <text x={x(i)} y="163">{m.toLocaleString('en', { month: 'short' })}</text>
          </g>
        ))}
      </svg>
    </section>
  );
}
