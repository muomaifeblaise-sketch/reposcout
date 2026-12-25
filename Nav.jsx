// Bottom bar on phones, side rail on desktop
const ITEMS = [
  ['search', 'Search', 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4'],
  ['profile', 'Profile', 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c1-4 4-6 8-6s7 2 8 6'],
  ['repos', 'Projects', 'M3 6h6l2 3h10v10H3z'],
  ['api', 'API', 'M8 7l-5 5 5 5M16 7l5 5-5 5'],
];

export default function Nav({ page, user }) {
  const base = `#/u/${encodeURIComponent(user)}`;
  // Without a username, Profile and Projects open a page that asks for one
  const links = { search: '#/', profile: user ? base : '#/profile', repos: user ? `${base}/repos` : '#/projects', api: '#/api' };
  return (
    <nav aria-label="Main">
      {ITEMS.map(([id, label, icon]) => (
          <a
            key={id}
            href={links[id]}
            aria-current={page === id ? 'page' : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={icon} />
            </svg>
            <span>{label}</span>
          </a>
      ))}
    </nav>
  );
}
