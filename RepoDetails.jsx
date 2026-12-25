import useApi from './useApi.js';
import Status from './Status.jsx';
import Avatar from './Avatar.jsx';
import Donut from './Donut.jsx';
import { Tiles, date } from './Bits.jsx';

function Languages({ path }) {
  const api = useApi(path);
  if (!api.data) return <Status {...api} />;
  return (
    <section className="box">
      <Donut title="Languages" counts={api.data} />
    </section>
  );
}

function Commits({ path }) {
  const api = useApi(path);
  if (!api.data) return <Status {...api} />;
  return (
    <section className="box">
      <h2>Latest commits</h2>
      {!api.data.length && <p>No commits yet.</p>}
      <ul className="commits">
        {api.data.map((c) => (
          <li key={c.sha}>
            <Avatar src={c.author?.avatar_url} name={c.commit.author.name} size={32} />
            <a href={c.html_url} target="_blank" rel="noreferrer">
              {c.commit.message.split('\n')[0]}
            </a>
            <small>
              {c.commit.author.name}, {date(c.commit.author.date)}
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function RepoDetails({ user, repo }) {
  const path = `/repos/${encodeURIComponent(user)}/${encodeURIComponent(repo)}`;
  const api = useApi(path);
  const r = api.data;
  return (
    <>
      {!r ? (
        <Status {...api} />
      ) : (
        <>
          <section className="box">
            <p>{r.description || 'No description'}</p>
            <p className="chips">
              {[r.license?.name, `Branch ${r.default_branch}`, `Updated ${date(r.pushed_at)}`, ...(r.topics || [])].filter(Boolean).map((t) => <span key={t}>{t}</span>)}
            </p>
            <a className="btn" href={r.html_url} target="_blank" rel="noreferrer">Open on GitHub</a>
          </section>
          <Tiles items={[['Stars', r.stargazers_count], ['Forks', r.forks_count], ['Open issues', r.open_issues_count], ['Watchers', r.subscribers_count || 0]]} />
          <div className="grid two">
            <Languages path={`${path}/languages`} />
            <Commits path={`${path}/commits?per_page=5`} />
          </div>
        </>
      )}
    </>
  );
}
