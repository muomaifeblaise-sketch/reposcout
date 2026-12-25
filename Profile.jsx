import { useEffect } from 'react';
import useApi from './useApi.js';
import Status from './Status.jsx';
import Avatar from './Avatar.jsx';
import Donut from './Donut.jsx';
import { Tiles, RepoCard, Activity, date, num } from './Bits.jsx';

export default function Profile({ user }) {
  const api = useApi(`/users/${encodeURIComponent(user)}`);
  const repos = useApi(`/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`);
  const p = api.data;

  useEffect(() => {
    if (!p) return;
    try {
      const old = JSON.parse(localStorage.getItem('rs-recent')) || [];
      localStorage.setItem('rs-recent', JSON.stringify([p.login, ...old.filter((u) => u !== p.login)].slice(0, 5)));
    } catch { /* storage is optional */ }
  }, [p]);

  if (!p) return <Status {...api} />;
  const list = repos.data || [];
  const counts = {};
  list.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1));
  const sum = (key) => list.reduce((t, r) => t + r[key], 0);
  const top = [...list].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3);

  return (
    <>
      <section className="box who">
        <Avatar src={p.avatar_url} name={p.login} size={104} />
        <div>
          <h2>{p.name || p.login}</h2>
          <a href={p.html_url} target="_blank" rel="noreferrer">@{p.login}</a>
          {p.bio && <p>{p.bio}</p>}
          <p className="chips">
            {[p.company, p.location, `Joined ${date(p.created_at)}`, `Following ${num(p.following)}`].filter(Boolean).map((t) => <span key={t}>{t}</span>)}
          </p>
        </div>
        <p className="total">{num(p.followers)}<small>followers</small></p>
      </section>
      {!repos.data ? <Status {...repos} /> : (
        <>
          <Tiles items={[['Public repos', p.public_repos], ['Stars earned', sum('stargazers_count')], ['Forks', sum('forks_count')], ['Open issues', sum('open_issues_count')]]} />
          {p.public_repos > 100 && <p className="note">Totals and charts cover the 100 most recently pushed repositories.</p>}
          <div className="grid two">
            <div className="box"><Donut title="Main languages" counts={counts} /></div>
            <Activity repos={list} />
          </div>
          {top.length > 0 && <h2>Top projects</h2>}
          <div className="grid three">{top.map((r) => <RepoCard key={r.id} user={user} r={r} />)}</div>
        </>
      )}
    </>
  );
}
