import { useState } from 'react';
import useApi from './useApi.js';
import Status from './Status.jsx';
import { RepoCard } from './Bits.jsx';

const SORTS = {
  updated: ['Recently updated', (a, b) => b.pushed_at?.localeCompare(a.pushed_at)],
  stars: ['Most stars', (a, b) => b.stargazers_count - a.stargazers_count],
  name: ['Name', (a, b) => a.name.localeCompare(b.name)],
};

export default function RepoList({ user }) {
  const path = `/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`;
  const api = useApi(path);
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('All');
  const [sort, setSort] = useState('updated');
  if (!api.data) return <Status {...api} />;

  const repos = api.data
    .filter((r) => lang === 'All' || r.language === lang)
    .filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))
    .sort(SORTS[sort][1]);

  return (
    <section>
      <div className="tools">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter repositories"
          aria-label="Filter repositories"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          {Object.entries(SORTS).map(([key, [label]]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="chips">
        {['All', ...new Set(api.data.map((r) => r.language).filter(Boolean))].map((l) => (
          <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</button>
        ))}
      </div>
      {api.data.length === 100 && <p className="note">Showing the 100 most recently updated.</p>}
      {!repos.length && <p className="status">No repositories to show.</p>}
      <div className="grid three">
        {repos.map((r) => <RepoCard key={r.id} user={user} r={r} />)}
      </div>
    </section>
  );
}
